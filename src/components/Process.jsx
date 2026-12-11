import { useRef, useState } from 'react';
import Marquee from './ui/Marquee';
import AiVisual from '../assets/optimized/photos/ai-handshake.webp';
import { gsap, useGsap, useScrollReveals, ScrollTrigger, MOTION_OK } from '../lib/gsap';

const process = [
    {
        id: 1,
        title: 'Discovery',
        desc: 'We start by listening. We dig into your business, your users, and your goals before we touch a single tool. No assumptions. Just clarity.',
    },
    {
        id: 2,
        title: 'Planning and Strategy',
        desc: 'We map out the full project - milestones, timelines, deliverables, and responsibilities. You know exactly what is happening and when before work begins.',
    },
    {
        id: 3,
        title: 'AI-Powered Workflow',
        ai: true,
        desc: 'AI is built into how we work. We use tools like Claude Code, ChatGPT and Codex to speed up research, prototyping, coding and testing, and our team reviews everything they produce. You get faster, leaner delivery without cutting corners on quality.',
    },
    {
        id: 4,
        title: 'Design',
        desc: 'Wireframes, mockups, prototypes, we show you the product before it is built. You give feedback, we refine, until the design is exactly right.',
    },
    {
        id: 5,
        title: 'Development',
        desc: 'Designs approved, we build. Clean code, scalable architecture, and regular updates so you are never left wondering what is happening on our end.',
    },
    {
        id: 6,
        title: 'Testing and Quality Assurance',
        desc: 'We break it before your users do. Every device, every browser, every edge case, tested thoroughly before anything goes live.',
    },
    {
        id: 7,
        title: 'Deployment and Launch',
        desc: 'We handle the technical side of going live - hosting, servers, integrations, deployment. You show up to a smooth launch, not a stressful one.',
    },
    {
        id: 8,
        title: 'Post-Launch Support',
        desc: 'Launch is not the finish line. We stay close - fixing bugs, shipping updates, and keeping your product running at full performance.',
    },
    {
        id: 9,
        title: 'Continuous Improvement',
        desc: 'We watch how users interact with your product and tell you what to improve next. Your product should keep getting better long after launch.',
    },
];

const pad = (n) => String(n).padStart(2, '0');

export default function Process() {
    const ref = useRef(null);
    const [active, setActive] = useState(0);
    useScrollReveals(ref);

    useGsap((_, mm) => {
        const steps = ref.current.querySelectorAll('[data-step]');
        // Track the step in the reading zone (works with or without motion).
        steps.forEach((step, i) => {
            ScrollTrigger.create({
                trigger: step,
                start: 'top 55%',
                end: 'bottom 55%',
                onToggle: (self) => { if (self.isActive) setActive(i); },
            });
        });
        mm.add(MOTION_OK, () => {
            gsap.fromTo(ref.current.querySelector('[data-rail]'), { scaleY: 0 }, {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: { trigger: ref.current.querySelector('[data-steps]'), start: 'top 55%', end: 'bottom 55%', scrub: true },
            });
        });
    }, ref);

    return (
        <section id="process" ref={ref} aria-labelledby="process-title">
            <div className="section shell">
                <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
                    {/* Sticky narrative column */}
                    <div className="lg:col-span-5">
                        <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
                            <h2 id="process-title" data-split className="t-h2 max-w-[14ch]">Process of Starting the Project</h2>
                            <p data-reveal className="t-lead mt-6">We value transparency, collaboration, and delivering exceptional results.</p>

                            <div className="hidden lg:flex items-end gap-4 mt-14" aria-hidden="true">
                                <span className="text-[clamp(5rem,9vw,8.5rem)] leading-[0.8] font-[800] tracking-[-0.05em] t-brand tabular-nums" style={{ fontVariationSettings: "'wdth' 125" }}>
                                    {pad(active + 1)}
                                </span>
                                <span className="pb-2">
                                    <span className="block t-meta">/ {pad(process.length)}</span>
                                    <span className="block text-[var(--fg)] font-[650] mt-1" style={{ fontVariationSettings: "'wdth' 108" }}>{process[active].title}</span>
                                </span>
                            </div>

                            <div data-reveal className="mt-12 border-l-2 border-[var(--brand)] pl-6 max-w-[46ch]">
                                <p className="text-[var(--fg)] font-[650] text-[1.1rem]">Here's an overview of our typical process:</p>
                                <p className="t-sm mt-3">One thing before we start, every line of code we write belongs to you. 100%. No licensing. No strings. Just full ownership from day one.</p>
                            </div>
                        </div>
                    </div>

                    {/* Steps */}
                    <ol data-steps className="relative lg:col-span-7 m-0 p-0 list-none">
                        <span aria-hidden="true" className="absolute left-[19px] md:left-[23px] top-2 bottom-2 w-px bg-[var(--line-2)]" />
                        <span aria-hidden="true" data-rail className="absolute left-[19px] md:left-[23px] top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[var(--brand)] origin-top" />
                        {process.map((item, index) => {
                            const on = index === active;
                            return (
                                <li key={item.id} data-step data-slide="right" className="relative grid grid-cols-[40px_1fr] md:grid-cols-[48px_1fr] gap-6 md:gap-10 pb-16 last:pb-0">
                                    <span
                                        className={`relative z-10 grid place-items-center w-10 h-10 md:w-12 md:h-12 text-sm font-[700] tabular-nums border transition-colors duration-500
                                            ${on ? 'bg-[var(--brand)] border-[var(--brand)] text-white' : 'bg-[var(--bg)] border-[var(--line-2)] text-[var(--fg-3)]'}`}
                                        style={{ fontVariationSettings: "'wdth' 115" }}
                                    >
                                        {pad(item.id)}
                                    </span>
                                    <div className={`pt-1.5 transition-opacity duration-500 ${on ? 'opacity-100' : 'lg:opacity-45'}`}>
                                        {item.ai && (
                                            <span className="inline-flex items-center gap-2 mb-3 px-2.5 py-1 bg-[var(--brand)] text-white text-[11px] font-[700] tracking-[0.16em] uppercase">
                                                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                                AI
                                            </span>
                                        )}
                                        <h3 className="t-h3">{item.title}</h3>
                                        <p className="t-body mt-4">{item.desc}</p>
                                        {item.ai && (
                                            <div data-clip className="mt-8 max-w-[520px]">
                                                <div className="media-frame slant-img aspect-[16/9]">
                                                    <img src={AiVisual} alt="" loading="lazy" decoding="async" width="735" height="490" data-parallax="10" className="scale-[1.12]" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>

            <Marquee />
        </section>
    );
}
