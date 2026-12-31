import ServicePage, { type Treatment } from '../components/ServicePage';
import { pageMeta } from '../lib/seo';

export const metadata = pageMeta(
    "/peeling/",
    "Chemical Peel Treatment in Madurai | Skin Story",
    "Mandelic, salicylic, glycolic, pigment and lip peels for pimples, dark spots and dull skin at Skin Story Aesthetic Clinic, Anna Nagar, Madurai.",
    "peel-off-mask-treatment",
);

const treatments: Treatment[] = [
    {
        id: 1,
        title: "Mandelic Peel",
        description: "A mild peel that works slowly on the skin's surface. Helps soften dullness and uneven tone.",
        image: "/images/opt/mandelic-peel.webp"
    },
    {
        id: 2,
        title: "Salicylic Acid Peel",
        description: "Works inside the pores. Well suited to oily, pimple-prone skin and blackheads.",
        image: "/images/opt/salicylic-acid-peel.webp"
    },
    {
        id: 3,
        title: "Glycolic Peel",
        description: "Loosens dead surface cells to improve rough texture, dullness and the look of fine lines.",
        image: "/images/opt/anti-aging-treatment.webp"
    },
    {
        id: 4,
        title: "Pigment Peel",
        description: "Focused on dark spots and patchy areas, helping skin look clearer and more even.",
        image: "/images/opt/advance-laser-pigmentation.webp"
    },
    {
        id: 5,
        title: "Post Peel Neutraliser",
        description: "The finishing step after an acid peel. It stops the peel's action and helps leave the skin calm.",
        image: "/images/opt/advance-clean-up.webp"
    },
    {
        id: 6,
        title: "Lip Peeling Treatment",
        description: "Gentle exfoliation that lifts away dry, flaky skin and leaves lips feeling softer.",
        image: "/images/opt/lip-lightening-treatment.webp"
    },
    {
        id: 7,
        title: "Peel Off Mask Treatment",
        description: "A mask that lifts away dead surface skin for a smoother feel.",
        image: "/images/opt/peel-off-mask-treatment.webp"
    },
    {
        id: 8,
        title: "Laser & Peel Whitening",
        description: "Laser combined with a peel for skin that needs a stronger brightening plan.",
        image: "/images/opt/advance-laser-whitening.webp"
    },
    {
        id: 9,
        title: "Heel Peel Pedicure Spa",
        description: "Focused care for cracked heels and hard skin, leaving heels smoother and softer.",
        image: "/images/opt/heel-and-peel.webp"
    }
];

const guide = {
    title: "Choosing the right peel",
    paragraphs: [
        "Salicylic peels suit oily and pimple-prone skin. Mandelic peels are milder and often chosen for sensitive or darker skin. Glycolic peels help with dullness and rough texture.",
        "Peeled skin burns easily in our strong sun. Sunscreen and shade for the days after a peel are essential.",
    ],
};

const faqs = [
    {
        question: "Does a chemical peel hurt?",
        answer: "Most people feel light tingling or warmth for a few minutes. Tell us straight away if it feels stronger than that.",
    },
    {
        question: "Will my skin peel off after the treatment?",
        answer: "You may see light flaking for a few days, depending on the peel. Do not pull or scrub it. Moisturiser and sunscreen are enough.",
    },
    {
        question: "Which peel is good for pimples?",
        answer: "A salicylic acid peel is often chosen for oily, pimple-prone skin. We check your skin before deciding.",
    },
    {
        question: "Who should avoid a peel?",
        answer: "Tell us if you are pregnant or breastfeeding, have a skin infection or open wounds, or use acne medicines such as isotretinoin. You may need to wait.",
    },
];

export default function PeelingPage() {
    return (
        <ServicePage
            path="/peeling"
            title={<>Chemical Peel Treatment <br />in Madurai</>}
            intro="Peels for pimples, dark spots, dullness and rough skin, matched to your skin type."
            banner="/images/opt/skin-care-banner.webp"
            treatments={treatments}
            guide={guide}
            faqs={faqs}
        />
    );
}
