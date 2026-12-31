import ServicePage, { type Treatment } from '../components/ServicePage';
import { pageMeta } from '../lib/seo';

export const metadata = pageMeta(
    "/hair-care/",
    "Hair Fall & Keratin Treatment in Madurai | Skin Story",
    "Hair fall, dandruff, hair spa, keratin, smoothening and rebonding treatments at Skin Story Aesthetic Clinic, Anna Nagar, Madurai. Call 74186 23366.",
    "hair-spa-treatment",
);

const treatments: Treatment[] = [
    {
        id: 1,
        title: "Hair Spa Treatment",
        description: "Deep conditioning and a scalp massage for dry, tired hair. Brings back softness and shine.",
        image: "/images/opt/hair-spa-treatment.webp"
    },
    {
        id: 2,
        title: "Dandruff Treatment",
        description: "Care that clears flakes and calms an itchy scalp.",
        image: "/images/opt/dandruff-treatment.webp"
    },
    {
        id: 3,
        title: "Hair Fall Treatment",
        description: "For thinning hair and daily hair fall. We check your scalp first, then plan care to strengthen the hair you have.",
        image: "/images/opt/hair-fall-treatment.webp"
    },
    {
        id: 4,
        title: "Keratin Treatment",
        description: "A protein treatment that cuts frizz and makes hair smoother, shinier and easier to manage.",
        image: "/images/opt/keratin-treatment.webp"
    },
    {
        id: 5,
        title: "Smoothening & Straightening",
        description: "For sleek, manageable hair, from a soft natural finish to fully straight.",
        image: "/images/opt/smoothening-straightening.webp"
    },
    {
        id: 6,
        title: "Rebonding Treatment",
        description: "Straightens very curly or frizzy hair for a long-lasting smooth look. New growth keeps its natural texture.",
        image: "/images/opt/rebonding-treatment.webp"
    },
    {
        id: 7,
        title: "Lice Treatment",
        description: "Careful removal of lice and eggs, with advice to stop them coming back at home.",
        image: "/images/opt/lice-treatment.webp"
    },
    {
        id: 8,
        title: "Botox Treatment for Hair",
        description: "A deep-conditioning treatment for dull, damaged hair. It fills out the hair fibre and reduces frizz. No injections.",
        image: "/images/opt/botox-treatment-for-hair.webp"
    },
    {
        id: 9,
        title: "Nano Plastia Treatment",
        description: "A smoothing treatment that leaves hair soft, glossy and straighter.",
        image: "/images/opt/nano-plastia-treatment.webp"
    }
];

const guide = {
    title: "Why hair needs extra care here",
    paragraphs: [
        "Hard water, sweat, dust and strong sun can leave hair rough and the scalp itchy. Stress, diet and some health conditions can also cause hair fall.",
        "That is why we look at your scalp and ask about your routine before suggesting anything. If your hair fall looks like it has a medical cause, we will tell you to see a doctor.",
    ],
};

const faqs = [
    {
        question: "Keratin, smoothening or rebonding: which is right for me?",
        answer: "Keratin is for frizz and shine while keeping your natural shape. Smoothening makes hair straighter and easier to manage. Rebonding gives the straightest result and changes the hair the most. We suggest one after checking your hair.",
    },
    {
        question: "Is hair botox an injection?",
        answer: "No. It is a deep-conditioning treatment applied to the hair. There are no needles.",
    },
    {
        question: "Can hair fall be stopped completely?",
        answer: "Some hair fall every day is normal. Treatment can help reduce extra hair fall, but results differ from person to person and depend on the cause.",
    },
    {
        question: "How do I care for my hair after keratin or smoothening?",
        answer: "Ask us before you wash or tie your hair, as the waiting time depends on the product used. After that, a mild sulphate-free shampoo helps the result last.",
    },
];

export default function HairCarePage() {
    return (
        <ServicePage
            path="/hair-care"
            title={<>Hair Treatment <br />in Madurai</>}
            intro="Hair fall, dandruff, frizz and dryness, plus keratin, smoothening and rebonding, in Anna Nagar."
            banner="/images/opt/hair-care-banner.webp"
            treatments={treatments}
            guide={guide}
            faqs={faqs}
        />
    );
}
