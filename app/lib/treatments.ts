import type { FaqItem } from '../components/Faq';

export interface TreatmentPageData {
    /** The service page it belongs to, for example "/skin-care" */
    service: string;
    slug: string;
    /** Must match the treatment's card on the service page, so the card can link here */
    card: string;
    name: string;
    heading: string;
    metaTitle: string;
    description: string;
    /** A photo in public/images */
    image: string;
    /** File name in public/images/share, without ".jpg" */
    sharePhoto?: string;
    intro: string;
    about: string[];
    suits: string[];
    steps: string[];
    sessions: string[];
    aftercare: string[];
    avoid: string[];
    faqs: FaqItem[];
}

/** Each entry becomes a page at service/slug, for example /skin-care/hydrafacial-madurai/. The sitemap and service cards update by themselves. */
export const treatmentPages: TreatmentPageData[] = [
    {
        service: '/skin-care',
        slug: 'hydrafacial-madurai',
        card: 'HydraFacial',
        name: 'HydraFacial',
        heading: 'HydraFacial in Madurai',
        metaTitle: 'HydraFacial in Madurai: Skin Story, Anna Nagar',
        description: 'HydraFacial at Skin Story, Anna Nagar, Madurai: who it suits, the steps, how often to have one, aftercare and who should wait. Call 74186 23366.',
        image: '/images/clinic-consultation-room.webp',
        intro: 'A facial that cleans, exfoliates and hydrates in one sitting, for skin that looks dull, oily or tired.',
        about: [
            'A HydraFacial uses a handpiece that loosens dead skin and draws out oil and debris with gentle suction, while a hydrating serum is applied to the skin. There is no hard scrubbing and very little squeezing.',
            'It refreshes the surface of the skin. It does not remove deep scars, melasma or heavy pigmentation, and we will tell you if another treatment would suit your concern better.',
        ],
        suits: ['Dull or dry skin', 'Oily skin with blackheads and clogged pores', 'Skin that looks tired after sun, dust and travel', 'Anyone who wants fresher skin before a function'],
        steps: ['We look at your skin and ask about allergies, medicines and recent treatments.', 'Your face is cleansed and dead surface skin is loosened.', 'Gentle suction clears oil and blackheads from the pores.', 'A hydrating serum is applied to the skin.', 'We finish with moisturiser and sunscreen.'],
        sessions: ['Skin often looks fresher after one visit. The effect is temporary, so some people repeat it every four to six weeks.', 'For a wedding, have your first one a few weeks before, so you know how your skin reacts.'],
        aftercare: ['Wear sunscreen every morning.', 'Skip scrubs, retinol and acid serums for a day or two, or as we advise.', 'Avoid steam, sauna and heavy sweating on the same day.', 'Drink water and use a light moisturiser.'],
        avoid: ['Active infection, cold sores or open wounds on the face', 'Sunburn, or a rash that has not settled', 'Very inflamed or painful pimples', 'Recent strong peels, laser or isotretinoin use, until we have checked with you', 'Pregnancy: tell us first, as some serums may not be suitable'],
        faqs: [
            { question: 'Does a HydraFacial hurt?', answer: 'Most people feel only light suction and coolness. Tell us at once if anything stings.' },
            { question: 'Can I go to work afterwards?', answer: 'Usually, yes. You may have slight redness for a few hours.' },
            { question: 'What does a HydraFacial cost in Madurai?', answer: 'Call or WhatsApp 74186 23366 for our current price.' },
        ],
    },
    {
        service: '/skin-care',
        slug: 'pimple-treatment-madurai',
        card: 'Pimple Treatment',
        name: 'Pimple Treatment',
        heading: 'Pimple Treatment in Madurai',
        metaTitle: 'Pimple Treatment in Madurai: Skin Story Clinic',
        description: 'Pimple treatment at Skin Story, Anna Nagar, Madurai: who it suits, what happens, how many sessions, aftercare and when to see a dermatologist.',
        image: '/images/opt/pimple-treatment.webp',
        sharePhoto: 'pimple-treatment',
        intro: 'Care for active pimples and oily skin, with simple advice to prevent new breakouts and marks.',
        about: [
            'Pimples form when oil and dead skin block a pore and the area becomes inflamed. Hormones, family history, some medicines and heavy hair oil or make-up can all add to it.',
            'We calm the active pimples first and look at the marks later. Treating marks while new pimples keep coming rarely works well.',
        ],
        suits: ['Blackheads, whiteheads and small pimples', 'Oily skin that breaks out often', 'Pimples that keep returning on the forehead, cheeks or chin', 'People who are unsure which products to use'],
        steps: ['We look at your skin and ask about your routine, medicines and health.', 'Your skin is cleansed gently, without scrubbing over the pimples.', 'We treat the clogged and inflamed areas. For some skin we may suggest a salicylic acid peel.', 'A calming product and an oil-free sunscreen are applied.', 'You leave with a short, simple routine for home.'],
        sessions: ['Most people need more than one session. Pimples take time, so allow six to eight weeks of steady care before you judge the result.', 'The number depends on your skin, and we explain the plan before you start.'],
        aftercare: ['Wash twice a day with a mild cleanser.', 'Use an oil-free moisturiser and sunscreen.', 'Do not squeeze or pick.', 'Keep hair oil away from your forehead and change pillow covers often.'],
        avoid: ['Painful, deep lumps or pimples that are leaving scars: see a dermatologist first', 'Sudden pimples with irregular periods or new facial hair: see a doctor, as hormones may need checking', 'Isotretinoin or other acne medicine: tell us before any treatment', 'Pregnancy or breastfeeding: tell us, as some products are not suitable'],
        faqs: [
            { question: 'Will my pimples come back?', answer: 'They can, because oil and hormones do not stop. A simple daily routine lowers the chance and keeps breakouts smaller.' },
            { question: 'Do you treat pimple marks too?', answer: 'Yes, once active pimples have settled. A pigment peel or laser may be suggested, depending on the type of mark.' },
            { question: 'What does pimple treatment cost?', answer: 'It depends on your skin and the number of sessions. Call or WhatsApp 74186 23366 for current prices.' },
        ],
    },
    {
        service: '/skin-care',
        slug: 'carbon-laser-madurai',
        card: 'Carbon Laser Treatment',
        name: 'Carbon Laser Facial',
        heading: 'Carbon Laser Facial in Madurai',
        metaTitle: 'Carbon Laser Facial in Madurai: Skin Story',
        description: 'Carbon laser facial (Hollywood Peel) at Skin Story, Anna Nagar, Madurai: who it suits, the steps, sessions, aftercare and who should avoid it.',
        image: '/images/opt/carbon-laser-treatment.webp',
        sharePhoto: 'carbon-laser-treatment',
        intro: 'Also called the Hollywood Peel. A carbon layer and laser are used together for oily skin, open pores and dullness.',
        about: [
            'A thin layer of liquid carbon is spread on the face, where it clings to oil and dead skin. The laser is then passed over it. The carbon takes up the laser light and lifts away, taking surface oil and dead cells with it.',
            'The result is cleaner, brighter-looking skin. It is a light treatment and does not replace care for deep scars or melasma.',
        ],
        suits: ['Oily skin and visible pores', 'Blackheads and dull skin', 'Mild unevenness in tone', 'People who want little or no time off afterwards'],
        steps: ['We hold a consultation and check whether laser suits your skin.', 'Your face is cleansed and your eyes are covered with shields.', 'The carbon layer is applied and left to dry.', 'The laser is passed over the skin. You may hear a snapping sound and feel light warmth.', 'We clean off what is left, then apply a calming product and sunscreen.'],
        sessions: ['Skin can look fresher after one session. For oil and pores, a few sessions with gaps of some weeks are usual.', 'We suggest a number after seeing how your skin responds.'],
        aftercare: ['Stay out of strong sun and use sunscreen every day.', 'Do not scrub, wax or bleach the area for about a week.', 'Pause retinol and acid serums until we say you can restart.', 'Call us if you notice blisters, lasting redness or skin turning darker.'],
        avoid: ['Pregnancy', 'Fresh tan or sunburn', 'Active infection, cold sores or open wounds', 'A history of keloid scars', 'Medicines that make skin sensitive to light, or recent isotretinoin: tell us first'],
        faqs: [
            { question: 'Is carbon laser safe for Indian skin?', answer: 'It can be, when the settings are chosen for your skin tone. Too strong a setting can leave dark marks, so we always begin with a consultation.' },
            { question: 'Is it painful?', answer: 'Most people describe light warmth or a prickling feeling. Tell us if it feels hot.' },
            { question: 'What does a carbon laser facial cost?', answer: 'Call or WhatsApp 74186 23366 for the current price.' },
        ],
    },
    {
        service: '/laser-treatment',
        slug: 'pigmentation-madurai',
        card: 'Laser Pigmentation Treatment',
        name: 'Laser Pigmentation Treatment',
        heading: 'Laser Pigmentation Treatment in Madurai',
        metaTitle: 'Laser Pigmentation Treatment in Madurai: Skin Story',
        description: 'Laser treatment for sun spots, freckles and uneven patches at Skin Story, Anna Nagar, Madurai. Who it suits, sessions, aftercare and risks.',
        image: '/images/opt/laser-pigmentation-treatment.webp',
        sharePhoto: 'laser-pigmentation-treatment',
        intro: 'For sun spots, freckles and uneven patches, always after a consultation.',
        about: [
            'Pigmentation laser sends short pulses of light that are taken up by extra pigment in the skin. The pigment breaks into smaller pieces, which the body clears slowly over the following weeks.',
            'Not every dark patch should be lasered. Melasma can return or even get darker with the wrong treatment, so we check what kind of pigmentation you have before suggesting anything.',
        ],
        suits: ['Sun spots and freckles', 'Uneven patches from sun exposure', 'Some dark marks left after pimples', 'People who can keep up daily sun protection'],
        steps: ['We look at your skin and ask about your health, medicines and past treatments.', 'We explain what laser can and cannot do for your type of pigmentation.', 'The skin is cleansed and your eyes are covered with shields.', 'The laser is passed over the marked areas. It can feel like quick, warm pinpricks.', 'The skin is cooled, and sunscreen is applied.'],
        sessions: ['Pigmentation usually needs several sessions with gaps of some weeks in between. Deeper pigment takes longer.', 'Pigment can come back with sun exposure, so sunscreen is part of the treatment.'],
        aftercare: ['Use a broad-spectrum sunscreen of SPF 30 or more every day, and put it on again outdoors.', 'Spots may look darker for some days before they fade. Do not pick at them.', 'Avoid scrubs, waxing, bleaching and active serums until the skin is calm.', 'Call us if you see blisters, strong pain or spreading darkness.'],
        avoid: ['Pregnancy', 'Fresh tan or sunburn', 'A history of keloid scars', 'Active infection or cold sores in the area', 'Medicines that make skin sensitive to light, or recent isotretinoin: tell us first', 'A mole or spot that is changing, bleeding or growing: see a dermatologist before any laser'],
        faqs: [
            { question: 'Can laser remove melasma for good?', answer: 'No treatment can promise that. Melasma can be controlled, but it often returns with sun, heat or hormone changes. We plan for it carefully and may suggest something other than laser.' },
            { question: 'Can laser make pigmentation worse?', answer: 'Yes, if the setting is too strong or the skin gets sun soon after. This is why we check your skin first and give you clear aftercare steps.' },
            { question: 'What does laser pigmentation treatment cost?', answer: 'It depends on the area and the number of sessions. Call or WhatsApp 74186 23366 for the current price.' },
        ],
    },
    {
        service: '/hair-care',
        slug: 'hair-fall-treatment-madurai',
        card: 'Hair Fall Treatment',
        name: 'Hair Fall Treatment',
        heading: 'Hair Fall Treatment in Madurai',
        metaTitle: 'Hair Fall Treatment in Madurai: Skin Story Clinic',
        description: 'Hair fall treatment at Skin Story, Anna Nagar, Madurai. We check your scalp first. Who it suits, sessions, home care and when to see a doctor.',
        image: '/images/opt/hair-fall-treatment.webp',
        sharePhoto: 'hair-fall-treatment',
        intro: 'For thinning hair and daily hair fall. We check your scalp first, then plan care to support the hair you have.',
        about: [
            'Losing around 50 to 100 hairs a day is normal. More than that can follow a fever, childbirth, stress, low iron, thyroid problems, a strict diet or family history.',
            'Because the causes are so different, the first step is finding yours. A treatment supports the scalp and hair, but it cannot replace medical care when the cause is medical.',
        ],
        suits: ['More hair than usual in the comb, on the pillow or in the bathroom', 'Hair that feels thinner or weaker than before', 'Hair fall along with dandruff or an oily scalp', 'Hair that breaks after heat or chemical treatments'],
        steps: ['We look at your scalp, parting and hair.', 'We ask about your health, diet, medicines and hair routine.', 'If the signs point to a medical cause, we ask you to see a doctor first.', 'Your scalp is cleansed and the treatment that suits you is applied.', 'We explain how to wash, oil and comb your hair at home.'],
        sessions: ['Hair grows slowly, about one centimetre a month, so any change takes a few months to see. Most plans need repeated visits.', 'Results differ from person to person and depend on the cause.'],
        aftercare: ['Wash your scalp as often as it needs with a mild shampoo.', 'Do not tie wet hair tightly.', 'Use a wide-tooth comb and start from the ends.', 'Eat enough protein, such as dal, eggs, fish, curd and nuts.', 'Take iron or other supplements only if a test shows that you need them.'],
        avoid: ['Round bald patches, or a painful or scaly scalp: see a doctor first', 'Sudden heavy hair fall, or hair fall with tiredness or weight change: see a doctor first', 'Open wounds or infection on the scalp', 'Pregnancy, breastfeeding or any known allergy: tell us before you book'],
        faqs: [
            { question: 'Can hair fall be stopped completely?', answer: 'No, because some hair fall every day is normal. The aim is to bring extra hair fall down and look after the hair you have.' },
            { question: 'Will lost hair grow back?', answer: 'After fever, childbirth or stress it often does, over several months. Hair lost through family history is harder to bring back, and a dermatologist can explain the medical options.' },
            { question: 'What does hair fall treatment cost?', answer: 'It depends on the plan and the number of visits. Call or WhatsApp 74186 23366 for current prices.' },
        ],
    },
    {
        service: '/hair-care',
        slug: 'keratin-treatment-madurai',
        card: 'Keratin Treatment',
        name: 'Keratin Treatment',
        heading: 'Keratin Treatment in Madurai',
        metaTitle: 'Keratin Treatment in Madurai: Skin Story Clinic',
        description: 'Keratin treatment for frizzy hair at Skin Story, Anna Nagar, Madurai: who it suits, the steps, how long it lasts, aftercare and who should avoid it.',
        image: '/images/opt/keratin-treatment.webp',
        sharePhoto: 'keratin-treatment',
        intro: 'A treatment that cuts frizz and makes hair smoother, shinier and easier to manage.',
        about: [
            'Keratin is the protein that hair is made of. In this treatment, a smoothing product is spread through the hair and sealed with heat. It coats each strand, so hair feels smoother and frizz drops.',
            'Your natural waves stay, only softer. If you want fully straight hair, smoothening or rebonding may suit you better.',
        ],
        suits: ['Frizzy, rough or dull hair', 'Wavy hair that takes long to style', 'Hair that puffs up in humid weather', 'People who want to keep their natural shape'],
        steps: ['We check your hair and ask about colour, henna, bleach and past straightening.', 'Your hair is washed and dried.', 'The product is applied in sections and left for the time it needs.', 'The hair is blow-dried and sealed with a flat iron.', 'We tell you when to wash and tie your hair, as this depends on the product.'],
        sessions: ['It is done in one visit, which can take a few hours for long or thick hair.', 'It wears off slowly over a few months as you wash. You can repeat it once it has faded.'],
        aftercare: ['Follow the waiting time we give you before washing or tying your hair.', 'Use a mild, sulphate-free shampoo and a conditioner.', 'Go easy on hot tools.', 'Rinse your hair well after swimming.'],
        avoid: ['Pregnancy or breastfeeding: wait, or ask your doctor first', 'Asthma, or a reaction to hair products in the past', 'A sore, cut or infected scalp', 'Hair that is breaking or heavily bleached: repair it first, perhaps with a hair spa'],
        faqs: [
            { question: 'Does keratin make hair straight?', answer: 'Not fully. It reduces frizz and relaxes the hair a little. Rebonding gives the straightest result.' },
            { question: 'Do keratin products contain formaldehyde?', answer: 'Some smoothing products release it when heated, which can irritate the eyes and throat. Ask us which product will be used before you decide.' },
            { question: 'What does keratin treatment cost?', answer: 'It depends on the length and thickness of your hair. Call or WhatsApp 74186 23366 for the current price.' },
        ],
    },
];

/** The page address for a treatment card, if that treatment has its own page */
export const treatmentPath = (service: string, card: string) => {
    const page = treatmentPages.find((item) => item.service === service && item.card === card);
    return page && `${page.service}/${page.slug}`;
};
