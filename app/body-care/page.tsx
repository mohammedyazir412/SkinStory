import ServicePage, { type Treatment } from '../components/ServicePage';
import { pageMeta } from '../lib/seo';

export const metadata = pageMeta(
    "/body-care/",
    "Manicure & Pedicure in Madurai | Skin Story, Anna Nagar",
    "Spa pedicure, manicure, tan removal, paraffin and cracked heel care for hands and feet at Skin Story Aesthetic Clinic, Anna Nagar, Madurai.",
    "spa-manicure-treatment",
);

const treatments: Treatment[] = [
    {
        id: 1,
        title: "Pedicure Treatment",
        description: "A soak, nail shaping, cuticle care and massage for tired feet.",
        image: "/images/opt/pedicure-treatment.webp"
    },
    {
        id: 2,
        title: "Paraffin Pedicure Treatment",
        description: "Warm wax that softens very dry feet and rough heels.",
        image: "/images/opt/paraffin-pedicure-treatment.webp"
    },
    {
        id: 3,
        title: "Instant Detan Pedicure",
        description: "Removes sun tan and dead skin from the feet. Helpful if you wear sandals every day.",
        image: "/images/opt/instant-detan-pedicure.webp"
    },
    {
        id: 4,
        title: "Heel Peel Pedicure Spa",
        description: "Focused care for cracked heels and hard skin, leaving heels smoother and softer.",
        image: "/images/opt/heel-and-peel.webp"
    },
    {
        id: 5,
        title: "Spa Manicure Treatment",
        description: "Nail shaping, a hand massage and polish for neat, well-kept hands.",
        image: "/images/opt/spa-manicure-treatment.webp"
    },
    {
        id: 6,
        title: "Paraffin Manicure Treatment",
        description: "Warm wax that softens dry, rough hands.",
        image: "/images/opt/paraffin-manicure-treatment.webp"
    },
    {
        id: 7,
        title: "Anti Tan Manicure Treatment",
        description: "For hands tanned by driving or outdoor work. Helps bring back an even tone.",
        image: "/images/opt/anti-tan-manicure-treatment.webp"
    },
    {
        id: 8,
        title: "Advance Manicure Treatment",
        description: "A complete treatment for nails and the skin of your hands, for a neat and fresh look.",
        image: "/images/opt/advance-manicure-treatment.webp"
    }
];

const guide = {
    title: "Hands and feet work hard",
    paragraphs: [
        "Two-wheeler rides, open sandals and dry heat are tough on hands and feet. Tan lines, rough skin and cracked heels are common concerns.",
        "Deep or bleeding cracks need extra care. If you have diabetes, please tell us before any foot treatment.",
    ],
};

const faqs = [
    {
        question: "Which pedicure is best for cracked heels?",
        answer: "The Heel Peel Pedicure Spa is made for cracked heels and hard skin. For general dryness, the Paraffin Pedicure is a good choice.",
    },
    {
        question: "Can tan be removed from hands and feet?",
        answer: "Yes. We offer an Anti Tan Manicure for hands and an Instant Detan Pedicure for feet. Sunscreen on your hands and feet helps stop the tan returning.",
    },
    {
        question: "Do men also come for manicure and pedicure?",
        answer: "These treatments suit everyone. They are about clean, healthy hands and feet.",
    },
];

export default function BodyCarePage() {
    return (
        <ServicePage
            path="/body-care"
            title={<>Manicure &amp; Pedicure <br />in Madurai</>}
            intro="Care for tanned hands, tired feet and cracked heels at our clinic in Anna Nagar."
            banner="/images/opt/body-care-banner.webp"
            treatments={treatments}
            guide={guide}
            faqs={faqs}
        />
    );
}
