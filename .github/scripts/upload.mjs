// Uploads ./out to Hostinger over FTPS: only new and changed files, several at a time.
//
// A list of what is on the server (.ftp-deploy-sync-state.json) is kept there, in the same format as
// SamKirkland/FTP-Deploy-Action, which this replaces. That action sent files one by one.
//
// Order: images and scripts first, then pages, then old files are deleted. Visitors never get a page before its files.
// Needs FTP_SERVER, FTP_USERNAME, FTP_PASSWORD. Optional: FTP_SERVER_DIR, DRY_RUN=true.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lookup } from 'node:dns/promises';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CONNECTIONS = 6;
const STATE = '.ftp-deploy-sync-state.json';
const { FTP_SERVER, FTP_USERNAME, FTP_PASSWORD, FTP_SERVER_DIR = '', DRY_RUN } = process.env;
if (!FTP_SERVER || !FTP_USERNAME || !FTP_PASSWORD) throw new Error('FTP_SERVER, FTP_USERNAME and FTP_PASSWORD are needed.');

const dir = FTP_SERVER_DIR.replace(/^(\.?\/)+/, '').replace(/([^/])$/, '$1/');
// Hostinger's certificate is for *.hstgr.io, so connect under that name to have it checked properly
const host = 'ftp.hstgr.io';
const { address } = await lookup(FTP_SERVER, 4);
const url = (name) => `ftp://${host}/${(dir + name).split('/').map(encodeURIComponent).join('/')}`;
const work = mkdtempSync(join(tmpdir(), 'upload-')).replaceAll('\\', '/');
process.on('exit', () => rmSync(work, { recursive: true, force: true }));

/** Puts text in a line of curl's settings. A line break could start a new setting, so it is refused. */
const quote = (text) => {
    if (/[\r\n\0]/.test(text)) throw new Error('A name or setting contains a line break.');
    return `"${String(text).replace(/[\\"]/g, '\\$&')}"`;
};
/** Runs curl. Settings go in through stdin, so the password never shows in the process list. */
function curl(blocks, args = []) {
    // Each transfer needs its own copy of the settings
    const common = [
        `user = ${quote(`${FTP_USERNAME}:${FTP_PASSWORD}`)}`,
        `resolve = "${host}:21:${address}"`,
        'ssl-reqd', 'globoff', 'silent', 'show-error',
        'ftp-method = "nocwd"', 'connect-timeout = 20', 'max-time = 120',
    ];
    const config = blocks.map((lines) => [...common, ...lines].join('\n')).join('\nnext\n');
    return new Promise((resolve, reject) => {
        const child = spawn('curl', [...args, '--config', '-'], { stdio: ['pipe', 'pipe', 'inherit'] });
        let output = '';
        child.stdout.on('data', (data) => (output += data));
        child.on('error', reject);
        child.on('close', (code) => resolve({ code, output }));
        child.stdin.end(config);
    });
}

/** Uploads files and tries failed ones again, up to three times */
async function upload(files) {
    let left = files;
    for (let attempt = 1; left.length && attempt <= 3; attempt++) {
        if (attempt > 1) console.log(`Trying ${left.length} files again`);
        const { output } = await curl(
            left.map(({ name, path }, index) => [`upload-file = ${quote(path)}`, `url = ${quote(url(name))}`, `write-out = "done ${index} %{exitcode}\\n"`]),
            ['--parallel', '--parallel-immediate', '--parallel-max', String(CONNECTIONS)],
        );
        const sent = new Set([...output.matchAll(/^done (\d+) 0\r?$/gm)].map((match) => Number(match[1])));
        left = left.filter((_, index) => !sent.has(index));
    }
    if (left.length) throw new Error(`${left.length} files could not be uploaded, for example ${left[0].name}`);
}

/** Runs FTP commands on one connection. A leading * means: carry on if this one fails. */
async function commands(list) {
    if (!list.length) return;
    const { code } = await curl([[...list.map((command) => `quote = ${quote(command)}`), 'list-only', `output = ${quote(`${work}/list`)}`, `url = "ftp://${host}/"`]]);
    if (code) throw new Error(`The FTP commands failed (curl error ${code}).`);
}

async function saveState(data) {
    const path = `${work}/state`;
    writeFileSync(path, JSON.stringify({
        description: 'DO NOT DELETE THIS FILE. It lists what the last deployment uploaded. Without it, the next one uploads everything again.',
        version: '1.0.0',
        generatedTime: Date.now(),
        data,
    }, null, 4));
    await upload([{ name: STATE, path }]);
}

// What we have
const local = [];
(function walk(folder) {
    for (const entry of readdirSync(join('out', folder), { withFileTypes: true })) {
        const name = folder + entry.name;
        // The server's own .htaccess is never overwritten. htaccess.sh adds our settings to it.
        if (entry.name.startsWith('.git') || entry.name === 'node_modules' || entry.name === '.htaccess' || name === STATE) continue;
        if (entry.isDirectory()) {
            local.push({ type: 'folder', name });
            walk(`${name}/`);
        } else {
            const content = readFileSync(join('out', name));
            local.push({ type: 'file', name, size: content.length, hash: createHash('sha256').update(content).digest('hex') });
        }
    }
})('');

// What the server has
let remote = [];
const { code } = await curl([[`url = ${quote(url(STATE))}`, `output = ${quote(`${work}/remote`)}`]]);
if (code === 0) remote = JSON.parse(readFileSync(`${work}/remote`, 'utf8')).data;
else if (code === 78) console.log('No list of earlier uploads on the server, so everything is uploaded this time.');
else throw new Error(`Could not read the list of earlier uploads (curl error ${code}). Nothing was changed.`);

// The list comes from the server, so check it before using its names in FTP commands
const isSafe = (name) => typeof name === 'string' && name !== '' && !name.startsWith('/') && !/[\u0000-\u001f\u007f]/.test(name) && !name.split('/').includes('..');
if (!Array.isArray(remote) || !remote.every((item) => isSafe(item?.name))) throw new Error('The list of earlier uploads on the server looks wrong. Nothing was changed.');

const onServer = new Map(remote.map((item) => [item.name, item]));
const here = new Set(local.map(({ name }) => name));
const folders = local.filter(({ type, name }) => type === 'folder' && !onServer.has(name));
const changed = local.filter(({ type, name, hash }) => type === 'file' && onServer.get(name)?.hash !== hash);
const old = remote.filter(({ name }) => !here.has(name));

const megabytes = changed.reduce((sum, { size }) => sum + size, 0) / 1024 / 1024;
console.log(`${changed.length} files to upload (${megabytes.toFixed(1)} MB), ${old.filter(({ type }) => type === 'file').length} to delete, ${local.filter(({ type }) => type === 'file').length - changed.length} unchanged.`);

if (DRY_RUN === 'true') {
    changed.forEach(({ name }) => console.log(`  upload ${name}`));
    old.forEach(({ name }) => console.log(`  delete ${name}`));
    console.log('Test only: nothing was changed.');
} else if (!changed.length && !old.length) {
    console.log('Already up to date.');
} else {
    // Until this finishes, the list leaves out every file being replaced. If it stops halfway, the next run sends those again.
    const replacing = new Set(changed.map(({ name }) => name));
    if (remote.length) await saveState(remote.filter(({ name }) => !replacing.has(name)));

    await commands(folders.map(({ name }) => `*MKD ${dir}${name}`));
    const files = changed.map(({ name }) => ({ name, path: `out/${name}` }));
    const isPage = ({ name }) => /\.(html|txt|xml)$/.test(name);
    await upload(files.filter((file) => !isPage(file)));
    await upload(files.filter(isPage));

    // Deepest first, so folders are empty by the time they are removed
    const depth = ({ name, type }) => name.split('/').length + (type === 'file' ? 0.5 : 0);
    await commands(old.sort((a, b) => depth(b) - depth(a)).map(({ name, type }) => `*${type === 'file' ? 'DELE' : 'RMD'} ${dir}${name}`));
    await saveState(local);
    console.log('Uploaded.');
}
