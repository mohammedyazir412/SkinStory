#!/usr/bin/env bash
# Adds the settings in public/.htaccess (security headers, caching, 404 page) to the .htaccess on the server.
# Everything already in the server's file is kept: our part sits between the two marker lines and only that part is replaced.
# If the site stops answering afterwards, the old file is put back.
# The file's contents are never printed, because this repository's logs are public.
set -euo pipefail

site="https://skinstoryaesthetics.com"
begin="# BEGIN Skin Story website settings"
end="# END Skin Story website settings"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

fail() { echo "::error::$1"; exit 1; }

# Hostinger's certificate is for *.hstgr.io, so connect under that name to have it checked properly
ip=$(getent ahostsv4 "$FTP_SERVER" | awk 'NR==1 {print $1}')
[ -n "$ip" ] || fail "Could not find the FTP server's address."
dir="${FTP_SERVER_DIR:-}"
dir="${dir#./}"
url="ftp://ftp.hstgr.io/${dir#/}"

ftp() { curl -sS --ssl-reqd --connect-timeout 20 --max-time 60 --resolve "ftp.hstgr.io:21:$ip" --user "$FTP_USERNAME:$FTP_PASSWORD" "$@"; }

# Read the server's current file
existed=true
code=0
ftp -o "$work/old" "${url}.htaccess" || code=$?
if [ "$code" -eq 78 ]; then
  # Could not be read. Only go on if the folder listing proves there is no such file.
  ftp -X "LIST -a" "$url" > "$work/list" || fail "Could not list the website folder. The .htaccess was not changed."
  grep -q "index\.html" "$work/list" || fail "The website folder looks wrong. The .htaccess was not changed."
  if grep -qE '[[:space:]]\.htaccess[[:space:]]*$' "$work/list"; then
    fail "The server has a .htaccess that could not be read, so it was not changed."
  fi
  existed=false
  : > "$work/old"
elif [ "$code" -ne 0 ]; then
  fail "Could not read the server's .htaccess (curl error $code), so it was not changed."
fi
[ -f "$work/old" ] || : > "$work/old"

# Keep everything except our own earlier part, then add the current one
if grep -qF "$begin" "$work/old" && ! grep -qF "$end" "$work/old"; then
  fail "The server's .htaccess has our start marker but no end marker, so it was not changed."
fi
tr -d '\r' < "$work/old" | awk -v b="$begin" -v e="$end" '$0 == b {skip = 1} !skip {print} $0 == e {skip = 0}' > "$work/new"
{ echo "$begin"; tr -d '\r' < public/.htaccess; echo; echo "$end"; } >> "$work/new"

echo "Server already has a .htaccess: $existed ($(grep -c '' "$work/old" || true) lines, new file has $(grep -c '' "$work/new") lines)"

if [ "${DRY_RUN:-true}" != "false" ]; then
  echo "Test only: nothing was changed."
  exit 0
fi

# Without an old file, "undo" leaves an empty one, which has no effect
undo() { ftp -T "$work/old" "${url}.htaccess"; }

if cmp -s "$work/old" "$work/new"; then
  echo "Already up to date."
else
  ftp -T "$work/new" "${url}.htaccess" || { undo || true; fail "Could not upload the .htaccess."; }
fi

# The site must still answer normally
ok=false
for _ in 1 2 3 4 5; do
  sleep "${WAIT:-5}"
  status=$(curl -s -o /dev/null -D "$work/headers" -w '%{http_code}' --max-time 20 "$site/?check=$RANDOM" || true)
  if [ "$status" = 200 ]; then ok=true; break; fi
done
if [ "$ok" != true ]; then
  undo || fail "The site answered $status after the change, and the old .htaccess could not be put back. Restore it in Hostinger's File Manager."
  fail "The site answered $status after the change, so the old .htaccess was put back."
fi

missing=""
for header in Strict-Transport-Security X-Frame-Options X-Content-Type-Options Referrer-Policy Permissions-Policy; do
  grep -qi "^$header:" "$work/headers" || missing="$missing $header"
done
[ -z "$missing" ] || fail "The site works, but these security headers are not being sent:$missing"
echo "The site answers normally and all five security headers are on."
curl -s --max-time 20 "$site/no-such-page-$RANDOM" | grep -q "find that page" || fail "The site works, but wrong addresses do not show our 404 page."
echo "Wrong addresses show our own 404 page."
