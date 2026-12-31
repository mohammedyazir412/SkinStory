import type { FaqItem } from '../components/Faq';

export interface BlogSection {
    heading: string;
    /** Write a link as [words](/page) */
    paragraphs?: string[];
    points?: string[];
}

export interface BlogPost {
    slug: string;
    /** Shown on the page */
    title: string;
    /** Shown in the browser tab and in search results */
    metaTitle: string;
    description: string;
    category: string;
    image: string;
    /** Year-month-day */
    date: string;
    /** Year-month-day of the last real change to the text */
    updated?: string;
    /** The person who wrote or checked the article. Without it, the clinic is shown as the author. */
    author?: { name: string; role: string };
    /** The short answer, shown first */
    summary: string;
    sections: BlogSection[];
    faqs: FaqItem[];
    service: { title: string; href: string };
}

/** The first post is the large one at the top of the blog page. To add a post, copy a block and change its text. */
export const posts: BlogPost[] = [
    {
        slug: 'sun-tan-removal-madurai',
        title: 'How to Remove Sun Tan in Madurai Weather',
        metaTitle: 'How to Remove Sun Tan | Skin Story, Madurai',
        description: 'Why skin tans so quickly in Madurai, what fades a tan safely at home, what to avoid, and when a detan treatment helps.',
        category: 'Skin Care',
        image: '/images/opt/detan-treatment.webp',
        date: '2026-12-28',
        updated: '2026-12-31',
        summary: 'A tan fades by itself over several weeks if you stop adding to it. Daily sunscreen and gentle care do most of the work. A detan treatment can help lift dull, tanned surface skin sooner.',
        sections: [
            {
                heading: 'Why skin tans so fast here',
                paragraphs: [
                    'A tan is your skin protecting itself. When sunlight reaches it, the skin makes more melanin, the pigment that gives skin its colour.',
                    'Madurai has strong sun for most of the year. A short two-wheeler ride at noon, every day, adds up. That is why hands, feet, neck and face are often darker than the skin under your clothes.',
                ],
            },
            {
                heading: 'What helps at home',
                points: [
                    'Use a broad-spectrum sunscreen of SPF 30 or more every morning, on your face, neck, ears, hands and feet.',
                    'Put it on again every two hours if you stay outdoors, and after heavy sweating.',
                    'Carry an umbrella, or wear full sleeves and a cap, between 10 AM and 4 PM.',
                    'Wash with a mild cleanser and use a light moisturiser. Dry skin makes a tan look duller.',
                ],
            },
            {
                heading: 'What to avoid',
                paragraphs: ['Many popular home remedies irritate the skin, and irritated skin can become darker than the tan was.'],
                points: [
                    'Lemon juice on the face. It can burn, and it reacts badly with sunlight.',
                    'Baking soda or toothpaste. Both are too harsh for skin.',
                    'Hard scrubbing. It does not remove pigment and can leave marks.',
                    'Steroid or "instant fairness" creams used without a doctor\'s advice.',
                ],
            },
            {
                heading: 'How to use sunscreen properly',
                paragraphs: [
                    'Most people use too little, and that is why a tan keeps coming back. For the face and neck, squeeze out two finger-lengths of sunscreen. Put it on about 15 minutes before you go out.',
                ],
                points: [
                    'Choose broad-spectrum, which covers both UVA and UVB.',
                    'A gel or fluid suits oily skin. A cream suits dry skin.',
                    'Do not forget the ears, the back of the neck and the tops of the feet.',
                    'Use it on two-wheeler rides too. A helmet does not protect your neck and hands.',
                ],
            },
            {
                heading: 'Tan or pigmentation?',
                paragraphs: [
                    'A tan is usually even and stops where your sleeves or sandals begin. Pigmentation looks more like patches or spots, often on the cheeks, forehead or upper lip, and it does not follow the line of your clothes.',
                    'The difference matters because the care is different. Patches on both cheeks may be melasma, which needs a careful plan. You can read more on our [laser pigmentation page](/laser-treatment/pigmentation-madurai).',
                ],
            },
            {
                heading: 'When a treatment makes sense',
                paragraphs: [
                    'A detan treatment clears dead, tanned surface skin, so you look fresher sooner. We offer it as part of our [skin care treatments](/skin-care), along with an [Anti Tan Manicure and Instant Detan Pedicure](/body-care) for hands and feet.',
                    'The result lasts only if the sunscreen continues. If a dark patch does not fade after a couple of months, or appears on both cheeks, it may be pigmentation and not a tan. Get it checked before you treat it.',
                ],
            },
        ],
        faqs: [
            { question: 'How long does a sun tan take to fade?', answer: 'Often a few weeks to a few months, depending on your skin and how much sun you still get. It fades faster with daily sunscreen.' },
            { question: 'Do I need sunscreen on cloudy days?', answer: 'Yes. UV light passes through cloud, so skin can still tan.' },
        ],
        service: { title: 'Skin Care', href: '/skin-care' },
    },
    {
        slug: 'pimples-and-pimple-marks',
        title: 'Pimples and Pimple Marks: What Helps',
        metaTitle: 'Pimples & Pimple Marks: What Helps | Skin Story',
        description: 'Simple daily care for pimples, habits that make them worse, and how the dark marks they leave behind can be treated.',
        category: 'Skin Care',
        image: '/images/opt/pimple-treatment.webp',
        date: '2026-12-28',
        updated: '2026-12-31',
        summary: 'Treat the pimples first and the marks second. A short, gentle routine works better than many products, and most care needs six to eight weeks before you can judge it.',
        sections: [
            {
                heading: 'Why pimples happen',
                paragraphs: [
                    'Pimples start when oil and dead skin block a pore, and the area then becomes inflamed. Hormones, family history, some medicines and heavy hair oil or make-up can all play a part.',
                    'They are not caused by dirty skin, so washing your face again and again will not cure them.',
                ],
            },
            {
                heading: 'A simple daily routine',
                points: [
                    'Wash your face twice a day with a mild cleanser, and after heavy sweating.',
                    'Use a light, oil-free moisturiser. Oily skin needs it too.',
                    'Wear a gel or oil-free sunscreen every morning. Sun makes pimple marks darker.',
                    'Keep hair oil away from your forehead, and wash pillow covers often.',
                    'Start one new product at a time, so you know what suits you.',
                ],
            },
            {
                heading: 'Ingredients worth knowing',
                paragraphs: [
                    'You do not need a shelf full of products. These are the names you will see most often, and one or two are enough to begin with.',
                ],
                points: [
                    'Salicylic acid helps to clear blocked pores and blackheads.',
                    'Benzoyl peroxide acts on the bacteria linked to pimples. It can dry the skin and bleach towels, so start with a low strength.',
                    'Niacinamide is gentle and can help with oil and redness.',
                    'Adapalene and other retinoids help to keep pores clear, but do not use them in pregnancy. Ask a doctor before you start.',
                ],
            },
            {
                heading: 'Do not squeeze',
                paragraphs: ['Squeezing pushes the inflammation deeper. It is one of the most common reasons a small pimple becomes a dark mark or a scar.'],
            },
            {
                heading: 'Habits that keep pimples coming back',
                points: [
                    'Using a steroid cream, or a mix sold for fairness, on your face. It may calm pimples at first and then make them much worse.',
                    'Changing products every week, before any of them has had time to work.',
                    'Leaving a sweaty helmet strap, mask or dupatta against the skin for hours.',
                    'Sleeping in make-up.',
                    'Stopping your routine as soon as the skin clears.',
                ],
            },
            {
                heading: 'Marks and scars are different',
                paragraphs: [
                    'A flat brown or red mark is colour left behind after a pimple. It usually fades with time and sunscreen, and a peel can help it along. A dent or raised area is a scar, and it needs a different plan.',
                    'At our clinic, a [Pimple Treatment](/skin-care/pimple-treatment-madurai) or [Salicylic Acid Peel](/peeling) is often considered for active pimples. For the marks, a Pigment Peel or [laser](/laser-treatment) may suit better. We check your skin before suggesting any of them.',
                ],
            },
            {
                heading: 'When to see a doctor',
                paragraphs: ['See a dermatologist if your pimples are painful and deep, are leaving scars, or began suddenly along with irregular periods or new facial hair. These may need medicine, not only a facial.'],
            },
        ],
        faqs: [
            { question: 'Can I get a facial when I have active pimples?', answer: 'Some facials and massages can make active pimples worse. Tell us about them when you book, so we can suggest something suitable.' },
            { question: 'Does oily food cause pimples?', answer: 'The link with oily food is weak. For some people, very sugary food and some dairy products seem to make pimples worse.' },
        ],
        service: { title: 'Skin Care', href: '/skin-care' },
    },
    {
        slug: 'hair-fall-causes-and-care',
        title: 'Hair Fall: Common Causes and When to Get Help',
        metaTitle: 'Hair Fall Causes & Care | Skin Story, Madurai',
        description: 'How much hair fall is normal, the common reasons it increases, simple care at home, and signs that need a doctor.',
        category: 'Hair Care',
        image: '/images/opt/hair-fall-treatment.webp',
        date: '2026-12-28',
        updated: '2026-12-31',
        summary: 'Losing around 50 to 100 hairs a day is normal. If you are losing much more, or your parting is getting wider, find the cause before you buy another oil or shampoo.',
        sections: [
            {
                heading: 'Common causes',
                points: [
                    'Fever, surgery, childbirth or a stressful time. The hair fall often starts two to three months later.',
                    'Low iron, too little protein or a very strict diet.',
                    'Thyroid problems and hormone changes, including PCOS.',
                    'Family history, which usually causes slow thinning at the crown or hairline.',
                    'Tight hairstyles, and frequent heat or chemical treatments.',
                ],
            },
            {
                heading: 'Is hard water to blame?',
                paragraphs: ['Hard water can leave hair rough and easy to break, so you see more hair in the comb. That is breakage, not loss from the root. A good conditioner and a final rinse with filtered water can help.'],
            },
            {
                heading: 'A simple check at home',
                paragraphs: [
                    'Count is hard to judge, so look for changes instead. Take a photo of your parting in the same light once a month. If the line is getting wider, the hair is thinning.',
                    'Then look at the fallen hair. A strand with a tiny white bulb at one end came out from the root. Short pieces without a bulb are breakage, and that points to dryness, heat or tight styles.',
                ],
            },
            {
                heading: 'Care that helps',
                points: [
                    'Wash your scalp as often as it needs. Leaving sweat and flakes on it does not save hair.',
                    'Untangle with a wide-tooth comb, starting from the ends.',
                    'Do not tie wet hair tightly.',
                    'Eat enough protein: dal, eggs, fish, curd, sundal and nuts are all good choices.',
                    'Take iron or other supplements only if a test shows that you need them.',
                ],
            },
            {
                heading: 'How long before you see a change?',
                paragraphs: [
                    'Hair grows about one centimetre a month, and a hair that has fallen out rests for some weeks before a new one appears. Even when the cause is corrected, it usually takes three to six months to notice a difference.',
                    'Hair fall after fever, childbirth or stress often settles by itself in that time. Be careful with anyone who promises new hair in a few days.',
                ],
            },
            {
                heading: 'What we do at the clinic',
                paragraphs: ['We look at your scalp and ask about your health, diet and routine first. A [Hair Fall Treatment](/hair-care/hair-fall-treatment-madurai) supports the hair you have, and a [Dandruff Treatment](/hair-care) helps if flakes and itching are part of the problem. Results differ from person to person.'],
            },
            {
                heading: 'Signs that need a doctor',
                paragraphs: ['See a doctor if you notice round bald patches, a painful or scaly scalp, sudden heavy hair fall, or hair fall together with tiredness or weight change. If we see these signs, we will tell you to see one too.'],
            },
        ],
        faqs: [
            { question: 'Will shaving my head make hair grow thicker?', answer: 'No. Shaving cuts hair above the skin and does not change the root. New hair only feels thicker because its tip is blunt.' },
            { question: 'Does oiling stop hair fall?', answer: 'Oil can reduce dryness and breakage. It does not treat hair fall caused by hormones, low iron or illness.' },
        ],
        service: { title: 'Hair Solutions', href: '/hair-care' },
    },
    {
        slug: 'keratin-smoothening-or-rebonding',
        title: 'Keratin, Smoothening or Rebonding?',
        metaTitle: 'Keratin vs Smoothening vs Rebonding | Skin Story',
        description: 'The difference between keratin, smoothening and rebonding, who each one suits, and how to look after your hair afterwards.',
        category: 'Hair Care',
        image: '/images/opt/keratin-treatment.webp',
        date: '2026-12-28',
        updated: '2026-12-31',
        summary: 'Choose keratin for less frizz while keeping your natural shape, smoothening for softer and straighter hair, and rebonding for a fully straight look.',
        sections: [
            {
                heading: 'Keratin: less frizz, same shape',
                paragraphs: ['[Keratin](/hair-care/keratin-treatment-madurai) coats the hair and makes it smoother and shinier. Your waves stay, but they are easier to manage. It wears off slowly over a few months as you wash.'],
            },
            {
                heading: 'Smoothening: softer and straighter',
                paragraphs: ['Smoothening relaxes the hair for a straighter, natural-looking finish. It suits wavy or frizzy hair when you want less styling every morning.'],
            },
            {
                heading: 'Rebonding: fully straight',
                paragraphs: ['Rebonding changes the inner structure of the hair to make it straight. The treated length stays straight, but new hair grows in with its natural texture, so you may need touch-ups. It is the strongest of the three and is not a good choice for weak or heavily bleached hair.'],
            },
            {
                heading: 'Which one suits your hair?',
                points: [
                    'Wavy and frizzy, and you like your waves: keratin.',
                    'Wavy, thick and slow to style: smoothening.',
                    'Very curly, and you want it fully straight: rebonding.',
                    'Coloured, but healthy: keratin is usually the gentler choice.',
                    'Dry, weak or breaking: none of these yet. Start with repair.',
                ],
            },
            {
                heading: 'Time and upkeep',
                paragraphs: [
                    'Keep a few hours free for any of the three, and longer if your hair is thick or below the shoulder. The price usually depends on length and thickness too.',
                    'Think about upkeep as well. Keratin fades evenly, so there is no clear line as it grows out. Rebonding leaves a visible change between the straight length and the new growth at the roots.',
                ],
            },
            {
                heading: 'Before you decide',
                points: [
                    'Tell us about any colour, henna, bleach or straightening from the last year.',
                    'Ask which product will be used. Some smoothing products release formaldehyde when heated, which can irritate the eyes and throat.',
                    'If you are pregnant or breastfeeding, or have asthma or a sore scalp, it is better to wait or ask your doctor first.',
                    'If your hair is breaking, repair it first. A [hair spa](/hair-care) may be a better start.',
                ],
            },
            {
                heading: 'Aftercare',
                points: [
                    'Ask us when you can wash or tie your hair. It depends on the product.',
                    'Use a mild, sulphate-free shampoo and a conditioner.',
                    'Go easy on hot tools, and use heat protection.',
                    'Rinse well after swimming.',
                ],
            },
        ],
        faqs: [
            { question: 'Which treatment lasts the longest?', answer: 'Rebonding, because the treated hair stays straight until it grows out. Keratin and most smoothening treatments fade over a few months.' },
            { question: 'Can I colour my hair on the same day?', answer: 'It is usually better to leave a gap. Tell us your plan, and we will suggest the right order.' },
        ],
        service: { title: 'Hair Solutions', href: '/hair-care' },
    },
    {
        slug: 'first-chemical-peel-guide',
        title: 'Your First Chemical Peel: What to Expect',
        metaTitle: 'First Chemical Peel: What to Expect | Skin Story',
        description: 'How a chemical peel works, how to prepare for it, what it feels like, and how to care for your skin in the days after.',
        category: 'Peels',
        image: '/images/opt/salicylic-acid-peel.webp',
        date: '2026-12-28',
        updated: '2026-12-31',
        summary: 'A light peel takes only a short visit and may cause mild flaking for a few days. The care you take before and after matters as much as the peel.',
        sections: [
            {
                heading: 'What a peel does',
                paragraphs: ['A peel is a mild acid used for a set time. It loosens dead cells on the surface so that fresher skin can show. [Peels](/peeling) are used for pimples, dull skin, rough texture and dark marks.'],
            },
            {
                heading: 'Which peel suits which skin',
                points: [
                    'Salicylic acid: oily skin, blackheads and pimples.',
                    'Mandelic acid: a milder choice, often used for sensitive or darker skin.',
                    'Glycolic acid: dullness, rough texture and the look of fine lines.',
                    'Pigment peel: dark spots and uneven patches.',
                ],
            },
            {
                heading: 'Who should not have a peel yet',
                points: [
                    'Anyone with sunburn, broken skin, cold sores or an infection on the area.',
                    'Anyone taking isotretinoin, or who stopped it recently. Ask your doctor how long to wait.',
                    'Anyone who forms keloid scars.',
                    'Anyone who is pregnant or breastfeeding, unless their doctor agrees.',
                    'Anyone who cannot avoid strong sun in the following week.',
                ],
            },
            {
                heading: 'In the week before',
                points: [
                    'Stop scrubs, waxing, threading and bleaching on the area.',
                    'Ask us when to pause retinol or acid serums.',
                    'Tell us about medicines, especially isotretinoin, and about pregnancy, allergies or cold sores.',
                    'Avoid getting a fresh tan. Tanned skin is more likely to mark.',
                ],
            },
            {
                heading: 'During the peel',
                paragraphs: ['We clean your skin, apply the peel and watch the time closely. Light tingling or warmth is common. If it burns, say so at once. Some peels are then neutralised, and we finish with something calming and sunscreen.'],
            },
            {
                heading: 'A day-by-day idea of healing',
                paragraphs: [
                    'This is typical for a light peel. A stronger peel takes longer.',
                ],
                points: [
                    'Day 1: slight redness or a tight feeling.',
                    'Days 2 to 4: dryness, and perhaps light flaking around the mouth and nose.',
                    'Days 5 to 7: flaking ends and the skin feels smoother.',
                    'After a week: most people go back to their usual routine, with sunscreen every day.',
                ],
            },
            {
                heading: 'In the days after',
                points: [
                    'Wash gently and moisturise well.',
                    'Do not pick, pull or scrub flaking skin.',
                    'Wear sunscreen every day and stay out of strong sun.',
                    'Wait until your skin is calm before you use active serums or make-up.',
                    'Call us if you have blisters, strong pain or skin that is turning darker.',
                ],
            },
        ],
        faqs: [
            { question: 'Can I go to work after a peel?', answer: 'After a light peel, most people can. You may have slight redness or flaking, so do not book your first one just before a big event.' },
            { question: 'How many peels will I need?', answer: 'Many concerns need a few sessions with gaps of some weeks between them. We suggest a number after seeing how your skin responds.' },
        ],
        service: { title: 'Peeling Treatment', href: '/peeling' },
    },
    {
        slug: 'wedding-skin-care-plan',
        title: 'Wedding Skin Care: A Three-Month Plan',
        metaTitle: 'Wedding Skin Care: 3-Month Plan | Skin Story',
        description: 'A calm three-month skin and hair plan for brides and grooms: what to start early, what to book, and what to avoid in the last week.',
        category: 'Bridal',
        image: '/images/opt/gold-glow-treatment.webp',
        date: '2026-12-28',
        updated: '2026-12-31',
        summary: 'Start early, try nothing new in the last two weeks, and keep the final days for gentle care and sleep. This plan works for brides and grooms.',
        sections: [
            {
                heading: 'Three months before',
                points: [
                    'Book a consultation and talk about your main concern: pimples, tan, pigmentation or hair fall.',
                    'Start any [peel](/peeling) or [laser](/laser-treatment) plan now, as these need several sessions and time to settle.',
                    'Begin a simple routine at home: cleanser, moisturiser and sunscreen.',
                ],
            },
            {
                heading: 'Two months before',
                points: [
                    'Continue your sessions and keep out of strong sun.',
                    'Try the facial you want for the wedding once, such as a [HydraFacial](/skin-care/hydrafacial-madurai), to see how your skin reacts.',
                    'If you want [keratin](/hair-care/keratin-treatment-madurai) or smoothening, plan it now so your hair has time to settle.',
                ],
            },
            {
                heading: 'One month before',
                points: [
                    'Do your make-up trial.',
                    'Start regular hand and foot care, as mehndi looks best on smooth skin.',
                    'Finish stronger peels and laser sessions, with your last date agreed with us.',
                ],
            },
            {
                heading: 'The last week',
                points: [
                    'Have a gentle facial you have already tried, three to five days before the function.',
                    'Get your manicure and pedicure done before the mehndi, not after.',
                    'Do any waxing or threading a few days early, so redness can settle.',
                    'Drink water, eat simply and sleep well.',
                ],
            },
            {
                heading: 'For grooms',
                points: [
                    'Start the same cleanser, moisturiser and sunscreen routine three months before.',
                    'If you get bumps after shaving, tell us early, as they need time to settle.',
                    'Do not shave just before a facial. Leave about a day between them.',
                    'Have your haircut and beard trim two or three days before the function.',
                ],
            },
            {
                heading: 'On the day',
                points: [
                    'Wash with your usual mild cleanser, then moisturiser and sunscreen before make-up.',
                    'Eat something and keep water near you. Long functions are tiring.',
                    'Carry blotting paper for sweat and oil, and press instead of rubbing.',
                    'Take off all make-up before you sleep, however late it is.',
                ],
            },
            {
                heading: 'Please avoid',
                paragraphs: ['Do not try a new cream, a strong peel or a home remedy just before the day. If a pimple appears, do not squeeze it. Call us, and we will tell you what can be done safely.'],
            },
        ],
        faqs: [
            { question: 'My wedding is only two weeks away. What can I still do?', answer: 'Keep it gentle: a hydrating facial, a manicure and pedicure, and a hair spa. It is too late to begin strong peels or laser.' },
            { question: 'Is this plan suitable for grooms?', answer: 'Yes. The same steps work for grooms. Tell us about your beard and shaving routine, as freshly shaved skin is more sensitive.' },
        ],
        service: { title: 'Skin Care', href: '/skin-care' },
    },
    {
        slug: 'cracked-heels-care',
        title: 'Cracked Heels: Simple Care That Works',
        metaTitle: 'Cracked Heels Care at Home | Skin Story, Madurai',
        description: 'Why heels crack, an easy night routine to soften them, when a heel peel pedicure helps, and when to see a doctor.',
        category: 'Hands & Feet',
        image: '/images/opt/pedicure-treatment.webp',
        date: '2026-12-28',
        updated: '2026-12-31',
        summary: 'Heels crack when dry, thick skin splits under your weight. Moisturiser every night, covered with socks, helps most people within a few weeks.',
        sections: [
            {
                heading: 'Why heels crack',
                paragraphs: ['Skin on the heels has no oil glands, so it dries easily. Open sandals, walking barefoot, long hours of standing and hot, dry weather all make it worse. Thick, dry skin cannot stretch, so it splits.'],
            },
            {
                heading: 'A night routine for soft heels',
                points: [
                    'Soak your feet in lukewarm water for about ten minutes.',
                    'Rub gently with a pumice stone. Stop before it feels sore.',
                    'Pat dry, including between the toes.',
                    'Apply a thick cream or petroleum jelly. Creams with urea work well on hard skin.',
                    'Wear cotton socks overnight.',
                ],
            },
            {
                heading: 'Choosing a cream',
                paragraphs: [
                    'A normal body lotion is often too light for heels. Read the label and look for one of these.',
                ],
                points: [
                    'Urea, at about 10 to 25 percent, softens thick skin and holds water in it.',
                    'Lactic or salicylic acid loosens hard skin. Avoid it on open cracks, as it will sting.',
                    'Petroleum jelly or shea butter seals the moisture in, so put it on last.',
                ],
            },
            {
                heading: 'What to avoid',
                points: [
                    'Cutting hard skin with a blade. It can cause a deep wound.',
                    'Very hot water, which dries the skin more.',
                    'Walking barefoot on rough or hot ground.',
                ],
            },
            {
                heading: 'Footwear makes a difference',
                paragraphs: [
                    'Open-backed sandals let the heel spread and dry out with each step. When your heels are cracked, choose footwear with a cushioned sole and a closed or strapped back for a few weeks.',
                    'At home, wear soft slippers instead of walking barefoot on hard tiles, above all if you stand for long hours in the kitchen or at work.',
                ],
            },
            {
                heading: 'When a pedicure helps',
                paragraphs: ['If the hard skin is thick, our [Heel Peel Pedicure Spa](/body-care) softens and clears it so that your cream can work better. For general dryness, a Paraffin Pedicure is a relaxing choice.'],
            },
            {
                heading: 'If you have diabetes',
                paragraphs: ['Look at your feet every day and do not treat cracks yourself. Even a small cut can become serious. See your doctor for cracks that are deep, bleeding, painful or infected, and tell us before booking any foot treatment.'],
            },
        ],
        faqs: [
            { question: 'How long do cracked heels take to heal?', answer: 'Mild cracks often improve in two to four weeks with daily care. Deep cracks take longer and may need a doctor.' },
            { question: 'Can cracked heels come back?', answer: 'Yes, if the skin becomes dry again. Moisturiser a few nights a week and closed or well-cushioned footwear help prevent it.' },
        ],
        service: { title: 'Body Treatment', href: '/body-care' },
    },
];

/** Minutes to read, at about 200 words a minute */
export function readingTime(post: BlogPost) {
    const text = [post.summary, ...post.sections.flatMap(({ heading, paragraphs = [], points = [] }) => [heading, ...paragraphs, ...points]), ...post.faqs.flatMap(({ question, answer }) => [question, answer])].join(' ');
    return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export function formatDate(date: string) {
    return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
