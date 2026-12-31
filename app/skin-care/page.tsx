import ServicePage, { type Treatment } from '../components/ServicePage';
import { pageMeta } from '../lib/seo';

export const metadata = pageMeta(
    "/skin-care/",
    "Skin Care Treatment in Madurai | Skin Story, Anna Nagar",
    "Pimple, tan removal, dark neck, anti-ageing, HydraFacial and facial treatments at Skin Story Aesthetic Clinic, Anna Nagar, Madurai. Call 74186 23366.",
    "advance-clean-up",
);

const treatments: Treatment[] = [
    {
        id: 1,
        title: "HydraFacial",
        description: "A deep-cleansing facial that exfoliates, clears the pores and hydrates in one sitting. A popular choice before a wedding or function.",
        image: "/images/clinic-consultation-room.webp"
    },
    {
        id: 2,
        title: "Whitening Treatment",
        description: "A brightening treatment for dull skin, dark spots and uneven tone, chosen to suit your own skin.",
        image: "/images/opt/whitening-treatment.webp"
    },
    {
        id: 3,
        title: "Neck Black Treatment",
        description: "Care for a dark neck, helping the skin there look closer in tone to your face.",
        image: "/images/opt/neck-black-treatment.webp"
    },
    {
        id: 4,
        title: "Anti-Ageing Treatment",
        description: "For fine lines and skin that has lost its firmness. Helps skin look smoother and fresher.",
        image: "/images/opt/anti-aging-treatment.webp"
    },
    {
        id: 5,
        title: "Detan Treatment",
        description: "Tan removal for skin darkened by the sun. Useful after long days of travel or outdoor work in the Madurai heat.",
        image: "/images/opt/detan-treatment.webp"
    },
    {
        id: 6,
        title: "Pimple Treatment",
        description: "Care for active pimples and oily skin, with advice on preventing new breakouts and marks.",
        image: "/images/opt/pimple-treatment.webp"
    },
    {
        id: 7,
        title: "Advance Clean Up",
        description: "A thorough clean-up that lifts out dirt, oil and blackheads and leaves the skin feeling fresh.",
        image: "/images/opt/advance-clean-up.webp"
    },
    {
        id: 8,
        title: "Peel Off Mask Treatment",
        description: "A mask that lifts away dead surface skin, so your face feels smooth straight away.",
        image: "/images/opt/peel-off-mask-treatment.webp"
    },
    {
        id: 9,
        title: "Gold Glow Treatment",
        description: "A gold facial that leaves the skin with a soft glow. Often chosen before a wedding or festival.",
        image: "/images/opt/gold-glow-treatment.webp"
    },
    {
        id: 10,
        title: "Carbon Laser Treatment",
        description: "Also called the Hollywood Peel. A carbon layer and laser are used together for oily skin, open pores and dullness.",
        image: "/images/opt/carbon-laser-treatment.webp"
    }
];

const guide = {
    title: "Skin care for the Madurai climate",
    paragraphs: [
        "Strong sun, heat and dust are part of daily life in Madurai. They can leave skin tanned, oily or patchy, and pimple marks can darken when they are not protected from the sun.",
        "We look at your skin first, then suggest a treatment that suits it. For most people, daily sunscreen matters as much as the treatment itself.",
    ],
};

const faqs = [
    {
        question: "Which treatment is good for sun tan?",
        answer: "Our Detan Treatment is made for sun tan on the face. For hands and feet we have the Anti Tan Manicure and Instant Detan Pedicure. Sunscreen every morning helps the result last.",
    },
    {
        question: "Can a dark neck be treated?",
        answer: "Yes, we offer a Neck Black Treatment. A dark neck can sometimes be linked to weight, hormones or blood sugar, so please tell us about any health conditions during your consultation.",
    },
    {
        question: "How many sessions will I need?",
        answer: "It depends on your skin and your concern. Some facials are a single visit, while pimples and pigmentation usually need more than one. We explain this before you start.",
    },
    {
        question: "Which facial should I book before a wedding?",
        answer: "HydraFacial and Gold Glow are both popular. Try any new treatment a few weeks before the function, not in the last few days.",
    },
];

export default function SkinCarePage() {
    return (
        <ServicePage
            path="/skin-care"
            title={<>Skin Care Treatment <br />in Madurai</>}
            intro="Care for pimples, sun tan, dark neck, dull skin and fine lines at our clinic in Anna Nagar."
            banner="/images/opt/skin-care-banner.webp"
            treatments={treatments}
            guide={guide}
            faqs={faqs}
        />
    );
}
