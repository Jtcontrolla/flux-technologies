import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async'
import Design from '../components/Design';
import Engineering from '../components/Engineering';
import Project_Management from '../components/Project_Management';
import IT_Infrastructure from '../components/IT_Infrastructure';
import AI_ML from '../components/AI_ML';
import Tech_Consulting from '../components/Tech_Consulting';
import PageHeader from '../components/ui/PageHeader';
import Marquee from '../components/ui/Marquee';
import CTABand from '../components/ui/CTABand';
import FloatingContact from '../components/ui/FloatingContact';
import { SERVICE_DETAILS } from '../data/serviceDetails';
import { ScrollTrigger, useGsap } from '../lib/gsap';

export default function ServicePage() {
    const bodyRef = useRef(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
    }, []);

    // Highlight the chapter being read in the side index.
    useGsap(() => {
        bodyRef.current.querySelectorAll('[data-chapter]').forEach((el, i) => {
            ScrollTrigger.create({ trigger: el, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => s.isActive && setActive(i) });
        });
    }, bodyRef);

    return (
        <>
            <Helmet>
  <title>Our Services | Flux Creative Technologies — Design, Engineering & More</title>
  <meta name="description" content="Flux Creative Technologies offers UI/UX design, web and mobile app development, software engineering, IT infrastructure, AI and machine learning, project management, and tech consulting — all under one roof in Lagos, Nigeria." />
  <meta name="keywords" content="
    Flux Creative Technologies services,
    UI UX design services Lagos,
    web development services Nigeria,
    mobile app development services Lagos,
    software engineering Nigeria,
    IT infrastructure Lagos,
    AI machine learning Nigeria,
    tech consulting Lagos,
    project management Nigeria,
    digital product design Africa,
    product design services Lagos,
    branding design Nigeria,
    cloud solutions Nigeria,
    enterprise software Lagos,
    custom software development Nigeria,
    app design and development Lagos,
    website redesign Nigeria,
    e-commerce development Lagos,
    React development Nigeria,
    full stack development Lagos,
    startup tech services Africa,
    digital transformation services Nigeria,
    technology consulting Lagos,
    software solutions Nigeria,
    African software company
  " />
  <meta property="og:title" content="Our Services | Flux Creative Technologies" />
  <meta property="og:description" content="Design, engineering, IT infrastructure, AI, project management and consulting — everything your product needs under one roof." />
  <meta property="og:url" content="https://fluxcreativetech.com/services" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Services | Flux Creative Technologies" />
  <meta name="twitter:description" content="Everything your digital product needs — under one roof." />
  <meta name="twitter:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="robots" content="index, follow" />
  <meta name="author" content="Flux Creative Technologies" />
  <link rel="canonical" href="https://fluxcreativetech.com/services" />
</Helmet>
            <div id='services'>
                <FloatingContact />
                <PageHeader
                    title="Everything Your Product Needs. Under One Roof."
                    intro="From the first sketch to the final deployment, we handle design, engineering, project management, infrastructure, AI, and consulting. No outsourcing. No gaps. Just one focused team delivering the full picture."
                    index={SERVICE_DETAILS.map((s) => ({ href: `#${s.id}`, label: s.title }))}
                />

                <div className="shell grid lg:grid-cols-12 gap-10 pb-[var(--section)]">
                    <aside className="hidden lg:block lg:col-span-3" aria-label="Services">
                        <ul className="sticky top-[calc(var(--nav-h)+40px)] m-0 p-0 list-none border-l border-[var(--line-2)]">
                            {SERVICE_DETAILS.map((s, i) => (
                                <li key={s.id}>
                                    <a href={`#${s.id}`} aria-current={active === i ? 'true' : undefined}
                                       className={`relative block pl-5 py-2.5 t-sm transition-colors duration-300 ${active === i ? 'text-[var(--fg)] font-[650]' : 'text-[var(--fg-3)] hover:text-[var(--fg)]'}`}>
                                        <span aria-hidden="true" className={`absolute left-[-1.5px] top-0 bottom-0 w-[3px] bg-[var(--brand)] origin-top transition-transform duration-500 ${active === i ? 'scale-y-100' : 'scale-y-0'}`} />
                                        {s.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </aside>
                    <div ref={bodyRef} className="lg:col-span-9">
                        <Design />
                        <Engineering />
                        <Project_Management />
                        <IT_Infrastructure />
                        <AI_ML />
                        <Tech_Consulting />
                    </div>
                </div>

                <Marquee />
                <CTABand
                    title="Every Service. One Standard."
                    body="Whatever you're building, we bring design, engineering, and strategy together to deliver it properly. No silos. No handoffs. One team, fully committed to your product from start to finish."
                />
            </div>
        </>
    )
}
