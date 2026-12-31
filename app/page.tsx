import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TreatmentTicker from './components/TreatmentTicker';
import ServiceGrid from './components/ServiceGrid';
import About from './components/About';
import Faq from './components/Faq';
import { pageMeta } from './lib/seo';
import CTA from './components/CTA';
import InstagramMap from './components/InstagramMap';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';

export const metadata = pageMeta(
  '/',
  'Skin, Hair & Laser Clinic in Madurai | Skin Story, Anna Nagar',
  'Pimples, pigmentation, hair fall, laser, peels and facials at Skin Story Aesthetic Clinic, 80 Feet Road, Anna Nagar, Madurai. Call 74186 23366.',
);

const faqs = [
  {
    question: 'Where is Skin Story Aesthetic Clinic?',
    answer: 'We are on 80 Feet Road, Anna Nagar, Madurai, Tamil Nadu 625020. The map on this page opens directions on your phone.',
  },
  {
    question: 'What are the clinic timings?',
    answer: 'We are open Monday to Saturday, 10 AM to 7 PM. Sunday visits are by appointment only.',
  },
  {
    question: 'How do I book an appointment?',
    answer: 'Call or WhatsApp +91 74186 23366, or send the form on our contact page.',
  },
  {
    question: 'Is the clinic clean and hygienic?',
    answer: 'Yes. Hygiene comes first at Skin Story. We keep our treatment rooms clean and comfortable, and we take care over cleanliness at every step of your treatment.',
  },
  {
    question: 'What kind of equipment do you use?',
    answer: 'We use modern, professional equipment for our laser, facial, skin and hair treatments. Before you start, we show you what will be used and explain how it works.',
  },
  {
    question: 'I am not sure which treatment I need. What should I do?',
    answer: 'Come for a consultation. We look at your skin or hair, ask about your routine and any health conditions, and then suggest what suits you.',
  },
  {
    question: 'How much do treatments cost?',
    answer: 'The cost depends on the treatment, the area and the number of sessions. Call or WhatsApp us for current prices.',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <TreatmentTicker />
      <ServiceGrid />
      <About />
      <Faq items={faqs} />
      <InstagramMap />
      <CTA />
      <Contact />
      <Footer />

      {/* Floating WhatsApp Button */}
      <FloatingContact />
    </main>
  );
}
