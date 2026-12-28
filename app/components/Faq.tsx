import { Plus } from 'lucide-react';
import JsonLd from './JsonLd';
import Reveal from './Reveal';

export interface FaqItem {
    question: string;
    answer: string;
}

export default function Faq({ items, title = 'Common questions', className = 'bg-cream' }: { items: FaqItem[]; title?: string; className?: string }) {
    return (
        <section className={`py-16 lg:py-24 ${className}`}>
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: items.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
                }}
            />
            <div className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-[1fr_1.7fr] gap-8 lg:gap-20 items-start">
                <Reveal>
                    <h2 className="text-4xl lg:text-5xl text-charcoal leading-tight">{title}</h2>
                </Reveal>
                <Reveal delay={0.1} className="border-t border-gold-primary/40">
                    {items.map(({ question, answer }) => (
                        <details key={question} name="faq" className="group border-b border-gold-primary/40">
                            <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg lg:text-xl font-medium text-charcoal hover:text-gold-dark transition-colors">
                                {question}
                                <Plus size={22} className="shrink-0 text-gold-dark group-open:rotate-45 transition-transform duration-300" aria-hidden="true" />
                            </summary>
                            <p className="pb-6 pr-10 text-gray-600 text-lg leading-relaxed">{answer}</p>
                        </details>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
