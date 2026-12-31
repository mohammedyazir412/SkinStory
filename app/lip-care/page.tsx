import ServicePage, { type Treatment } from '../components/ServicePage';
import { pageMeta } from '../lib/seo';

export const metadata = pageMeta(
    "/lip-care/",
    "Lip Pigmentation Treatment in Madurai | Skin Story",
    "Dark lips, lip pigmentation, dryness and peeling treated at Skin Story Aesthetic Clinic, 80 Feet Road, Anna Nagar, Madurai. Call 74186 23366.",
    "lip-lightening-treatment",
);

const treatments: Treatment[] = [
    {
        id: 1,
        title: "Lip Pigmentation Treatment",
        description: "For dark spots and uneven patches on the lips, helping them look more even in colour.",
        image: "/images/opt/lip-pigmentation-treatment.webp"
    },
    {
        id: 2,
        title: "Lip Lightening Treatment",
        description: "For dark lips. Works gently towards your own natural lip colour.",
        image: "/images/opt/lip-lightening-treatment.webp"
    },
    {
        id: 3,
        title: "Lip Hydration Treatment",
        description: "Deep moisture for dry, chapped lips, leaving them soft and smooth.",
        image: "/images/opt/lip-hydration-treatment.webp"
    },
    {
        id: 4,
        title: "Lip Peeling Treatment",
        description: "Gentle exfoliation that lifts away dry, flaky skin and leaves lips feeling softer.",
        image: "/images/opt/lip-lightening-treatment.webp"
    }
];

const guide = {
    title: "Why lips turn dark",
    paragraphs: [
        "Sun, smoking, dehydration, lip licking and some lipsticks can all darken lips over time. For many people a deeper lip colour is simply natural.",
        "We ask about these first, because the result lasts longer when the cause is dealt with too.",
    ],
};

const faqs = [
    {
        question: "Can dark lips become pink?",
        answer: "Treatment can help lips look lighter and more even, but the result depends on your natural lip colour and the cause. We will tell you honestly what to expect.",
    },
    {
        question: "How do I look after my lips after treatment?",
        answer: "Use a lip balm with sun protection, drink enough water, and avoid smoking and picking at dry skin.",
    },
    {
        question: "Is lip treatment painful?",
        answer: "Lip hydration and lip peeling are gentle. For lip pigmentation and lightening, we explain how it will feel before you decide.",
    },
];

export default function LipCarePage() {
    return (
        <ServicePage
            path="/lip-care"
            title={<>Lip Treatment <br />in Madurai</>}
            intro="Care for dark lips, uneven colour and dryness at our clinic in Anna Nagar."
            banner="/images/opt/lip-care-banner.webp"
            treatments={treatments}
            guide={guide}
            faqs={faqs}
        />
    );
}
