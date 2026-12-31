import Image from 'next/image';
import Link from 'next/link';
import Reveal from '../components/Reveal';
import ServicePage, { type Treatment } from '../components/ServicePage';
import { pageMeta } from '../lib/seo';

export const metadata = pageMeta(
    "/laser-treatment/",
    "Laser Skin Treatment in Madurai | Skin Story, Anna Nagar",
    "Laser treatment for pigmentation, dark spots, uneven tone and fine lines at Skin Story Aesthetic Clinic, Anna Nagar, Madurai. Consultation first.",
    "laser-whitening-treatment",
);

const treatments: Treatment[] = [
    {
        id: 1,
        title: "Laser Whitening Treatment",
        description: "Laser sessions that target extra pigment, helping your skin look brighter and more even.",
        image: "/images/opt/laser-whitening-treatment.webp",
        isAdvanced: false
    },
    {
        id: 2,
        title: "Advance Laser Whitening",
        description: "Laser combined with a peel for skin that needs a stronger brightening plan.",
        image: "/images/opt/advance-laser-whitening.webp",
        isAdvanced: true
    },
    {
        id: 3,
        title: "Laser Pigmentation Treatment",
        description: "For sun spots, freckles and uneven patches.",
        image: "/images/opt/laser-pigmentation-treatment.webp",
        isAdvanced: false
    },
    {
        id: 4,
        title: "Advance Laser Pigmentation",
        description: "A more intensive plan for deeper pigmentation and melasma. Melasma can return, so sun protection is part of the plan.",
        image: "/images/opt/advance-laser-pigmentation.webp",
        isAdvanced: true
    },
    {
        id: 5,
        title: "Laser Anti Ageing Treatment",
        description: "Laser sessions that support collagen and soften the look of fine lines.",
        image: "/images/opt/laser-anti-ageing-treatment.webp",
        isAdvanced: false
    },
    {
        id: 6,
        title: "Advance Anti Ageing Treatment",
        description: "Laser resurfacing combined with skin-tightening care, for more visible lines and loose skin.",
        image: "/images/opt/advance-anti-ageing.webp",
        isAdvanced: true
    }
];

const guide = {
    title: "Laser care for Indian skin",
    paragraphs: [
        "Indian skin has more natural pigment, so laser settings and aftercare need extra attention. Going too strong can leave dark marks.",
        "That is why we begin with a consultation. Tell us if you are pregnant, tanned, taking medicine or have had cold sores or keloids.",
    ],
};

const faqs = [
    {
        question: "Is laser treatment suitable for Indian skin?",
        answer: "It can be, when the laser and settings are chosen for your skin tone. We check your skin first and tell you if laser is not the right choice.",
    },
    {
        question: "How many laser sessions are needed?",
        answer: "Pigmentation usually needs several sessions with gaps in between. The number depends on how deep the pigment is and on your skin.",
    },
    {
        question: "What should I do after a laser session?",
        answer: "Keep out of strong sun, use sunscreen every day and do not scrub or pick at the skin. We give you the full aftercare steps at the clinic.",
    },
    {
        question: "What does laser treatment cost?",
        answer: "The cost depends on the area and the number of sessions. Call or WhatsApp 74186 23366 for the current price.",
    },
];

export default function LaserCarePage() {
    return (
        <ServicePage
            path="/laser-treatment"
            title={<>Laser Skin Treatment <br />in Madurai</>}
            intro="Laser care for pigmentation, dark spots, uneven tone and fine lines, always after a consultation."
            banner="/images/opt/laser-care-banner.webp"
            treatments={treatments}
            guide={guide}
            faqs={faqs}
        >
            <section className="py-16 lg:py-20 bg-white">
                <Reveal className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-[1fr_1.6fr] gap-4 lg:gap-16 items-baseline">
                    <h2 className="text-3xl lg:text-4xl text-charcoal">Safety First, Always</h2>
                    <div>
                        <p className="text-gray-600 text-lg leading-relaxed">Your safety is our priority. All laser and peeling treatments are performed by certified dermatologists and experienced technicians under strict medical protocols, ensuring effective results with maximum comfort.</p>
                        <p className="mt-4 font-semibold text-charcoal">All laser treatments need a consultation first.</p>
                    </div>
                </Reveal>
            </section>

            <section className="relative overflow-hidden bg-charcoal py-16 lg:py-20">
                <Image src="/images/opt/clinic-interior.webp" alt="" fill className="object-cover opacity-15" />
                <Reveal className="container mx-auto px-5 sm:px-6 relative flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl italic text-gold-gradient">Master the Art of Aesthetics</h2>
                        <p className="mt-4 text-gray-200 text-lg leading-relaxed">
                            Fascinated by these advanced techniques? Join <strong>K² Academy</strong> and train with industry experts to become a certified aesthetic professional.
                        </p>
                    </div>
                    <Link href="/k2-academy" className="shrink-0 text-center px-8 py-4 rounded-full border border-gold-primary text-gold-light font-semibold hover:bg-gold-primary hover:text-charcoal transition-colors">
                        Visit Academy
                    </Link>
                </Reveal>
            </section>
        </ServicePage>
    );
}
