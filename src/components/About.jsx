import { useRef } from 'react';
import CEO from '../assets/optimized/team/CEO.webp';
import FoundersNote from '../assets/docs/Founder’s Note.pdf?url';
import Button from './ui/Button';
import { ArrowUpRight } from './ui/Icons';
import { gsap, useGsap, useScrollReveals, MOTION_OK, SplitText } from '../lib/gsap';

const services = [
  {
    id: 1,
    title: "Design",
    desc: "We design digital experiences that feel effortless to use and impossible to ignore. Every interface we craft is built around one question, what does the user actually need? The answer drives everything.",
  },
  {
    id: 2,
    title: "Engineering",
    desc: "We build what we design and we build it properly. Scalable, clean, and resilient code that performs under pressure and grows with your business. No shortcuts. No technical debt passed on to you.",
  },
  {
    id: 3,
    title: "Project Management",
    desc: "Every project at Flux has a clear owner, a clear timeline, and clear communication. You always know where things stand. No chasing updates. No surprises at the end.",
  },
  {
    id: 4,
    title: "Collaboration",
    desc: "We don't disappear after the brief. We work alongside you, sharing progress, taking feedback, and adjusting as the product evolves. Your input isn't a formality. It shapes the final product.",
  },
  {
    id: 5,
    title: "Client-Centric Approach",
    desc: "We take on a small number of clients at a time because every business we work with deserves our full attention. We learn your industry, understand your users, and build with your growth in mind.",
  },
  {
    id: 6,
    title: "Driving Success",
    desc: "From early-stage startups to growing enterprises across Nigeria, Africa, and beyond we measure our success by one thing only. Did it work for you? That question keeps our standards exactly where they need to be.",
  },
];

export default function About() {
  const ref = useRef(null);
  useScrollReveals(ref);

  // The opening statement fills in word by word as it scrolls through.
  useGsap((_, mm) => {
    mm.add(MOTION_OK, () => {
      const el = ref.current.querySelector('[data-scrub-text]');
      const split = SplitText.create(el, { type: 'words' });
      gsap.fromTo(split.words, { opacity: 0.16 }, {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
    });
  }, ref);

  return (
    <section id="about" ref={ref} className="section" aria-labelledby="about-title">
      <div className="shell">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          <h2 id="about-title" data-reveal className="lg:col-span-3 self-start t-meta text-[var(--fg)] text-[length:var(--fs-sm)] pt-4 flex items-center gap-3">
            <span aria-hidden="true" className="bar w-7" style={{ '--bar-h': '8px' }} />
            About Us
          </h2>

          <div className="lg:col-span-9">
            <p data-scrub-text className="text-[clamp(1.75rem,3.6vw,3.4rem)] leading-[1.08] font-[650] tracking-[-0.025em] text-[var(--fg)]" style={{ fontVariationSettings: "'wdth' 106" }}>
              Flux Creative Technologies is a product and engineering company building digital products with founders, businesses, and teams shaping meaningful solutions.
            </p>

            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <p data-reveal className="t-body">
                We embed into your vision as designers, engineers, and strategic partners and we stay until the product is right.
                {' '}We bring senior-level thinking, sharp design instincts, and full accountability to every engagement. We work with Nigerian businesses, African founders, and global teams building products that matter across emerging and global markets.
              </p>
              <div data-reveal="0.1">
                <p className="t-body">
                  We are a remote-first company, currently building from Delta State, Nigeria, with a strategic focus and growing presence within Lagos’ tech ecosystem.
                </p>
                <p className="t-body mt-4 text-[var(--fg)] font-[600]">
                  We intentionally take on a small number of clients at a time. Great work requires attention. Attention requires focus.
                </p>
                <div className="mt-8">
                  <Button to="/about" variant="ghost">Read More</Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Founder */}
        <div className="mt-[clamp(80px,10vw,150px)] grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div data-clip className="max-w-[520px]">
              <div className="media-frame aspect-[4/5] slant-img">
                <img src={CEO} alt="Timothy-J M. Miyenseigha, Founder & CEO of Flux Creative Technologies" loading="lazy" decoding="async" width="760" height="760" data-parallax="10" className="scale-[1.12]" />
              </div>
            </div>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7 m-0">
            <svg aria-hidden="true" viewBox="0 0 60 40" className="w-14 h-auto text-[var(--brand)] mb-8"><path fill="currentColor" d="M10 0h18L18 40H0zM42 0h18L50 40H32z" /></svg>
            <blockquote data-reveal className="m-0 text-[clamp(1.35rem,2.3vw,2rem)] leading-[1.3] font-[500] tracking-[-0.012em] text-[var(--fg)]">
              I started this company with a clear mission to connect forward-thinking businesses with smart, scalable digital solutions.
              Our goal is to drive real impact through technology that evolves with the needs of modern enterprises.
            </blockquote>
            <figcaption data-reveal className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-[var(--line-2)] pt-6">
              <span>
                <span className="block text-[1.15rem] font-[700] text-[var(--fg)]" style={{ fontVariationSettings: "'wdth' 110" }}>Timothy-J M. Miyenseigha</span>
                <span className="block t-sm text-[var(--fg-3)] mt-1">Founder & CEO</span>
              </span>
              <a href={FoundersNote} target="_blank" rel="noopener noreferrer" download className="link-u t-sm">
                Read/download Founders Note <ArrowUpRight />
              </a>
            </figcaption>
          </figure>
        </div>

        {/* What we do */}
        <div className="mt-[clamp(96px,12vw,180px)]">
          <h2 data-split className="t-h2 max-w-[12ch]">What We Do</h2>
          <ul data-reveal-group className="mt-14 border-t border-[var(--line-2)]">
            {services.map((item) => (
              <li key={item.id} className="group relative border-b border-[var(--line-2)] overflow-hidden">
                <span aria-hidden="true" className="absolute inset-0 bg-[var(--brand)] origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" style={{ clipPath: 'polygon(0 0,100% 0,calc(100% - 40px) 100%,0 100%)' }} />
                <div className="relative grid gap-4 md:grid-cols-12 md:gap-10 py-8 md:py-10 transition-colors duration-500 group-hover:text-white">
                  <h3 className="md:col-span-5 t-h3 text-inherit group-hover:text-white transition-[font-variation-settings,color] duration-700" style={{ color: 'inherit' }}>
                    <span className="inline-block group-hover:translate-x-3 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]">{item.title}</span>
                  </h3>
                  <p className="md:col-span-7 t-body text-[var(--fg-2)] group-hover:text-white/85 transition-colors duration-500 max-w-[60ch]">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
