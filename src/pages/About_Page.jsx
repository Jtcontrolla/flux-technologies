import { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import Team from '../components/Team';
import PageHeader from '../components/ui/PageHeader';
import Marquee from '../components/ui/Marquee';
import CTABand from '../components/ui/CTABand';
import FloatingContact from '../components/ui/FloatingContact';
import FluxMark from '../components/ui/FluxMark';
import StoryImage from '../assets/optimized/contact-image.webp';
// Photos from Unsplash (Unsplash License); credits in src/assets/optimized/photos/CREDITS.md
import PhotoBoardroom from '../assets/optimized/photos/about-1.webp';
import PhotoTeam from '../assets/optimized/photos/about-2.webp';
import PhotoAnalytics from '../assets/optimized/photos/about-3.webp';

const BAND = [
  { src: PhotoBoardroom, alt: 'A professional on a call at her laptop in a bright office', pos: '50% 50%' },
  { src: PhotoTeam, alt: 'A woman smiling while working on a laptop', pos: '50% 30%' },
  { src: PhotoAnalytics, alt: 'Three women in a meeting around a laptop', pos: '72% 50%' },
];
import { useScrollReveals } from '../lib/gsap';

const VALUES = [
  {
    title: 'Product Thinking First',
    desc: 'We do not start with screens or code, we start with understanding the problem, the users, and the outcome. Every decision must serve the product.',
  },
  {
    title: 'Embedded Partnership',
    desc: 'We do not operate as external vendors. We embed into teams as designers, engineers, and strategic partners, staying accountable to outcomes not just deliverables.',
  },
  {
    title: 'Excellence in Execution',
    desc: 'Good ideas are not enough. We are committed to building products that are not only functional, but refined, scalable, and production-ready.',
  },
  {
    title: 'Focus Over Volume',
    desc: 'We intentionally work with a small number of clients at a time. Attention is a constraint and we protect it to ensure quality never drops.',
  },
  {
    title: 'Clarity in Design and Engineering',
    desc: 'We value simplicity, structure, and systems thinking. Whether in design or code, clarity always wins over complexity.',
  },
  {
    title: 'Ownership and Accountability',
    desc: 'We take responsibility for what we build. From concept to delivery, we treat every project as something we are fully accountable for.',
  },
];

export default function About_Page() {
  const ref = useRef(null);
  useScrollReveals(ref);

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

  return (
    <>
      <Helmet>
        <title>About | Flux Creative Technologies — Design, Engineering & More</title>
        <meta
          name="description"
          content="Flux Creative Technologies is a product, design, and engineering company helping founders and teams turn meaningful ideas into scalable, user-centered, high-performing digital solutions."
        />
        <meta
          name="keywords"
          content="Flux Creative Technologies, about Flux, product design Lagos, engineering Nigeria, remote-first company, digital product development, UI UX design, software engineering"
        />
        <meta property="og:title" content="About | Flux Creative Technologies" />
        <meta
          property="og:description"
          content="Design, engineering, and strategic partnership — from vision to execution."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://fluxcreativetech.com/about" />
        <meta property="og:image" content="https://fluxcreativetech.com/social-preview.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://fluxcreativetech.com/about" />
      </Helmet>

      <div ref={ref} aria-label="About Flux Creative Technologies">
        <FloatingContact />

        <PageHeader
          title="Who We Are."
          intro="We are Flux Creative Technologies, a product and engineering company building digital products with founders, businesses, and teams shaping meaningful solutions. We bring design, engineering, and strategic thinking together in one focused system to turn ideas into well-built, scalable products."
          index={[
            { href: '#our-story', label: 'Our Story' },
            { href: '#our-mission', label: 'Our Mission' },
            { href: '#our-vision', label: 'Our Vision' },
            { href: '#our-values', label: 'Our Values' },
            { href: '#team', label: 'Our Team' },
          ]}
        />

        {/* OUR STORY */}
        <section id="our-story" className="shell pb-[var(--section)] grid gap-12 lg:grid-cols-12 scroll-mt-[var(--nav-h)]" aria-labelledby="story-title">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
              <h2 id="story-title" data-split className="t-h2">Our Story</h2>
              <div data-clip className="mt-10 hidden lg:block">
                <div className="media-frame aspect-[4/5] slant-img relative">
                  <img src={StoryImage} alt="" loading="lazy" decoding="async" data-parallax="14" className="scale-[1.15]" />
                  <div className="absolute inset-0 grid place-items-center">
                    <FluxMark variant="mono" className="w-[38%] opacity-90" title="" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-7">
            <p data-reveal className="text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.35] font-[550] tracking-[-0.01em] text-[var(--fg)]">
              Flux Creative Technologies was founded from a simple but pressing reality: many great ideas fail not
              because they are not valuable, but because they are not properly built.
            </p>
            <p data-reveal className="t-body">
              We saw founders struggle with fragmented teams, inconsistent execution, and digital products that
              looked good but did not scale or perform. Businesses were forced to choose between design,
              development, and strategy as separate services, rarely getting a unified system that connected all
              three.
            </p>
            <p data-reveal className="text-[clamp(1.8rem,3.4vw,3rem)] font-[800] leading-[1] tracking-[-0.03em] t-brand py-4" style={{ fontVariationSettings: "'wdth' 118" }}>
              Flux was created to change that.
            </p>
            <p data-reveal className="t-body">
              We started as builders first; designers, engineers, and problem solvers, focused on creating digital
              products that are not only visually strong, but structurally sound and scalable. Over time, that
              evolved into a full product and engineering company that works closely with teams from idea to
              execution.
            </p>
            <p data-reveal className="t-body">
              Today, Flux operates as a remote-first company based in Nigeria, working with founders and businesses
              across Africa and global markets who are building products that matter.
            </p>
          </div>
        </section>

        {/* MISSION / VISION */}
        <div data-reveal-group className="shell grid grid-cols-3 gap-2 md:gap-4">
          {BAND.map((b) => (
            <div key={b.src} className="media-frame slant-img aspect-[3/4] md:aspect-[4/5]">
              <img src={b.src} alt={b.alt} loading="lazy" decoding="async" width="736" height="920" style={{ objectPosition: b.pos }} />
            </div>
          ))}
        </div>
        <div className="h-[clamp(48px,6vw,96px)]" aria-hidden="true" />
        <section className="bg-[var(--bg-2)] border-y border-[var(--line)]" aria-label="Mission and vision">
          <div className="shell grid lg:grid-cols-2">
            {[
              {
                id: 'our-mission', title: 'Our Mission',
                body: ['To design and build digital products that help founders, businesses, and teams turn meaningful ideas into scalable, user-centered, and high-performing digital solutions.',
                  'We exist to bridge the gap between product vision and real-world execution through design, engineering, and strategic collaboration.'],
              },
              {
                id: 'our-vision', title: 'Our Vision',
                body: ['To become a leading product and engineering company emerging from Africa, known for building world-class digital products that compete globally and solve real problems at scale.',
                  'We aim to redefine how digital products are built by making deep collaboration, product thinking, and execution excellence the standard.'],
              },
            ].map((b, i) => (
              <div key={b.id} id={b.id} className={`py-[clamp(64px,9vw,128px)] scroll-mt-[var(--nav-h)] ${i === 0 ? 'lg:pr-14 lg:border-r border-[var(--line)]' : 'lg:pl-14 border-t lg:border-t-0 border-[var(--line)]'}`}>
                <span aria-hidden="true" className="bar w-16" style={{ '--bar-h': '12px', opacity: i ? 0.55 : 1 }} />
                <h2 data-split className="t-h2 mt-8">{b.title}</h2>
                <p data-reveal className="t-lead text-[var(--fg)] mt-8">{b.body[0]}</p>
                <p data-reveal className="t-body mt-5">{b.body[1]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* VALUES */}
        <section id="our-values" className="section shell scroll-mt-[var(--nav-h)]" aria-labelledby="values-title">
          <h2 id="values-title" data-split className="t-h2">Our Values</h2>
          <ol data-reveal-group className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] list-none m-0 p-0">
            {VALUES.map((v, idx) => (
              <li key={v.title} className="group relative bg-[var(--bg)] p-8 md:p-10 min-h-[300px] flex flex-col overflow-hidden">
                <span aria-hidden="true" className="absolute inset-0 bg-[var(--brand)] translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]" />
                <span className="relative text-[3.5rem] font-[800] leading-none tracking-[-0.04em] text-[var(--line-2)] group-hover:text-white/30 transition-colors duration-500" style={{ fontVariationSettings: "'wdth' 125" }}>
                  {idx + 1}.
                </span>
                <h3 className="relative t-h3 mt-auto pt-10 group-hover:text-white transition-colors duration-500">{v.title}</h3>
                <p className="relative t-sm mt-4 group-hover:text-white/85 transition-colors duration-500">{v.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <Team />

        <Marquee />
        <CTABand
          title="Every Service. One Standard."
          body="Whatever you're building, we bring design, engineering, and strategy together to deliver it properly. No silos. No handoffs. One team, fully committed to your product from start to finish."
        />
      </div>
    </>
  );
}
