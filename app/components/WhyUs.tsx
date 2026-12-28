import Reveal from './Reveal';
import { CareIcon } from './icons/CareIcon';
import { ExpertIcon } from './icons/ExpertIcon';
import { SafeIcon } from './icons/SafeIcon';

const reasons = [
    { title: 'Expert Professionals', text: 'Our team of certified aestheticians brings years of experience and expertise to every treatment.', Icon: ExpertIcon },
    { title: 'Safe & Hygienic', text: 'We maintain the highest standards of hygiene and use only premium, clinically-tested products.', Icon: SafeIcon },
    { title: 'Personalized Care', text: 'Every treatment is customized to your unique skin type, concerns, and beauty goals.', Icon: CareIcon },
];

export default function WhyUs() {
    return (
        <section className="py-20 lg:py-24 bg-white">
            <div className="container mx-auto px-5 sm:px-6">
                <Reveal>
                    <h2 className="text-4xl md:text-5xl text-charcoal">Experience Excellence</h2>
                </Reveal>
                <div className="mt-10 lg:mt-14 grid md:grid-cols-3 gap-10 lg:gap-14">
                    {reasons.map(({ title, text, Icon }, index) => (
                        <Reveal key={title} delay={index * 0.12} className="flex md:block gap-5">
                            <span className="w-16 h-16 shrink-0 bg-gold-gradient rounded-full flex items-center justify-center text-charcoal shadow-lg shadow-gold-primary/20">
                                <Icon size={28} />
                            </span>
                            <div className="md:mt-6">
                                <h3 className="text-2xl text-charcoal">{title}</h3>
                                <p className="mt-2 text-gray-600 leading-relaxed">{text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
