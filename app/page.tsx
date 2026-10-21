import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceGrid from './components/ServiceGrid';
import About from './components/About';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import { MessageCircle } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <ServiceGrid />
      <About />
      <CTA />
      <Contact />
      <Footer />

      {/* Floating WhatsApp Button */}
      <FloatingContact />
    </main>
  );
}
