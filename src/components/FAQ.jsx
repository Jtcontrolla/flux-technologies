import { useRef, useState } from 'react';
import { Plus } from './ui/Icons';
import { useScrollReveals } from '../lib/gsap';
import FaqVisual from '../assets/optimized/photos/web-security.webp';

const faqs = [
    {
        id: 1,
        question: 'What service does Flux Creative Technologies provide?',
        answer: 'Flux Creative Technologies offers a range of services including design, engineering, and project management. We specialize in user experience design, web development, mobile app development, custom software development, branding and identity, and more.'
    },
    {
        id: 2,
        question: 'How can Flux Creative Technologies help my business?',
        answer: 'We help businesses by providing tailored digital solutions that enhance user engagement, streamline operations, and drive growth. Our team works closely with clients to understand their unique needs and deliver solutions that align with their business goals.'
    },
    {
        id: 3,
        question: 'What industries does Flux Creative Technologies work with?',
        answer: 'We work with a diverse range of industries including healthcare, finance, education, e-commerce, and more. Our expertise allows us to adapt our services to meet the specific needs of various sectors.',
    },
    {
        id: 4,
        question: 'How long does it take to complete a project with Flux Creative Technologies?',
        answer: 'The timeline for project completion varies based on the scope and complexity of the project. We typically provide a detailed timeline during the initial consultation phase, ensuring transparency and alignment with client expectations.'
    },
    {
        id: 5,
        question: 'Do you offer ongoing support and maintenance after the project is completed?',
        answer: 'Yes, we offer ongoing support and maintenance services to ensure that your digital solutions continue to perform optimally. Our team is available for updates, troubleshooting, and enhancements as needed.'
    },
    {
        id: 6,
        question: 'Can you work with existing design or development frameworks?',
        answer: 'Absolutely! We can integrate our services with your existing design or development frameworks. Our team is skilled in various technologies and can adapt to your current systems to enhance functionality and user experience.'
    },
    {
        id: 7,
        question: 'How involved will I be in the project development process?',
        answer: 'Client involvement is crucial to our process. We encourage regular communication and feedback throughout the project development cycle. You will have opportunities to review progress, provide input, and ensure that the final product meets your expectations.'
    },
    {
        id: 8,
        question: 'Can you help with website or app maintenance and updates?',
        answer: 'Yes, we offer maintenance and update services for websites and apps. Our team can handle everything from minor updates to major overhauls, ensuring that your digital products remain current and effective.'
    }
]

export default function FAQ () {
    const ref = useRef(null);
    const [openIndex, setOpenIndex] = useState(null);
    useScrollReveals(ref);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" ref={ref} className="section" aria-labelledby="faq-title">
            <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
                        <h2 id="faq-title" data-split className="t-h2">Frequently Asked Question</h2>
                        <p data-reveal className="t-body mt-6 max-w-[34ch]">Still you have any questions? Contact our Team via any of Our Platform</p>
                        <div data-clip className="hidden lg:block mt-12">
                            <div className="media-frame slant-img aspect-[4/5]">
                                <img src={FaqVisual} alt="" loading="lazy" decoding="async" width="736" height="736" data-parallax="14" className="scale-[1.15]" />
                            </div>
                        </div>
                    </div>
                </div>

                <div data-reveal-group className="lg:col-span-8 border-t border-[var(--line-2)]">
                    {faqs.map((faq, index) => {
                        const open = openIndex === index;
                        return (
                            <div key={faq.id} className="border-b border-[var(--line-2)]">
                                <h3 className="m-0">
                                    <button
                                        type="button"
                                        id={`faq-q-${faq.id}`}
                                        aria-expanded={open}
                                        aria-controls={`faq-a-${faq.id}`}
                                        onClick={() => toggleFAQ(index)}
                                        className="group w-full flex items-start justify-between gap-8 py-7 text-left cursor-pointer"
                                    >
                                        <span className={`text-[clamp(1.1rem,1.6vw,1.4rem)] font-[600] leading-[1.3] tracking-[-0.01em] transition-colors duration-300 ${open ? 't-brand' : 'text-[var(--fg)] group-hover:text-[var(--brand-text)]'}`} style={{ fontVariationSettings: "'wdth' 104" }}>
                                            {faq.question}
                                        </span>
                                        <span className={`shrink-0 grid place-items-center w-10 h-10 border transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${open ? 'bg-[var(--brand)] border-[var(--brand)] text-white rotate-[135deg]' : 'border-[var(--line-2)] text-[var(--fg)] group-hover:border-[var(--brand-text)]'}`}>
                                            <Plus className="w-4 h-4" />
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={`faq-a-${faq.id}`}
                                    role="region"
                                    aria-labelledby={`faq-q-${faq.id}`}
                                    className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                                    style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                                >
                                    <div className="overflow-hidden" inert={!open || undefined}>
                                        <p className={`t-body pb-8 pr-16 transition-all duration-500 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}
