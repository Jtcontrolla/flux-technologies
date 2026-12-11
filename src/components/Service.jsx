import { useRef } from 'react';
import { Link } from 'react-router-dom';
import ServiceImage from '../assets/optimized/service_image.webp';
import { ArrowUpRight } from './ui/Icons';
import { gsap, useGsap, useScrollReveals } from '../lib/gsap';

const SERVICES = [
  {
    title: "Design",
    desc: "Beautiful isn't enough. We design interfaces that are intuitive, purposeful, and built around how your users actually think. Form and function — always together.",
    link: "/services#design",
  },
  {
    title: "Engineering & Development",
    desc: "Clean code. Scalable architecture. High-performance applications built to grow with your business. We build it right the first time so you're not rebuilding it in six months. AI tools like Claude Code, ChatGPT and Codex speed up every build.",
    link: "/services#engineering",
  },
  {
    title: "Project Management",
    desc: "On time. On budget. No surprises. We manage every moving part so you can focus on your business while we focus on delivery.",
    link: "/services#project",
  },
  {
    title: "IT infrastructure",
    desc: "Your systems should work as hard as you do. We design, deploy, and manage networks, servers, and cloud environments that keep your business running securely and without interruption.",
    link: "/services#it-infrastructure",
  },
  {
    title: "AI and Machine Learning",
    desc: "We turn AI from a buzzword into a working product. Robotics, automation, smart detection systems, drones, smart vehicles — if it's real-world AI, we build it and deploy it.",
    link: "/services#ai-ml",
  },
  {
    title: "Tech Consulting Services",
    desc: "Not sure which technology decision to make next? We help you cut through the noise, identifying the right tools, optimizing your workflows, and building a technology strategy that actually fits your business.",
    link: "/services#tech-consulting",
  },
];

// Each panel gets its own composition of the mark's bars so the six
// services read as one family with individual character.
const GLYPHS = [
  [[0, 0, 100], [18, 1, 62]],
  [[0, 0, 70], [10, 1, 100], [28, 2, 50]],
  [[30, 0, 70], [0, 1, 100]],
  [[0, 0, 40], [14, 1, 40], [28, 2, 40], [42, 3, 40]],
  [[0, 0, 100], [40, 1, 60], [0, 2, 30]],
  [[20, 0, 80], [0, 1, 50], [40, 2, 60]],
];

function Glyph({ bars }) {
  return (
    <div aria-hidden="true" className="relative h-[64px] w-[160px]">
      {bars.map(([x, row, w], i) => (
        <span key={i} className="bar absolute" style={{ left: `${x}%`, top: row * 16, width: `${w}%`, '--bar-h': '11px' }} />
      ))}
    </div>
  );
}

export default function Service() {
  const ref = useRef(null);
  const trackRef = useRef(null);
  useScrollReveals(ref);

  useGsap((_, mm) => {
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
      const track = trackRef.current;
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current.querySelector('[data-pin]'),
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(ref.current.querySelector('[data-progress]'), { scaleX: self.progress }),
        },
      });
      // Panels lean in as they enter the viewport horizontally.
      track.querySelectorAll('[data-panel]').forEach((p) => {
        gsap.from(p.querySelector('[data-panel-inner]'), {
          y: 60, autoAlpha: 0.2, ease: 'none',
          scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 95%', end: 'left 55%', scrub: true },
        });
      });
    });
  }, ref);

  return (
    <section ref={ref} aria-labelledby="services-title" className="relative bg-[var(--bg-2)] border-y border-[var(--line)]">
      <div data-pin className="relative lg:h-[100svh] lg:overflow-hidden flex flex-col">
        <div ref={trackRef} className="flex flex-col lg:flex-row lg:h-full lg:w-max">
          {/* Intro panel */}
          <div className="relative lg:w-[44vw] shrink-0 overflow-hidden flex flex-col justify-end px-[var(--gutter)] pt-[var(--section)] pb-16 lg:pb-[12vh] lg:pt-[var(--nav-h)]">
            <div aria-hidden="true" className="wave-layer" style={{ backgroundImage: `url(${ServiceImage})`, opacity: 'calc(var(--wave-opacity) * 0.9)' }} />
            <div className="relative">
              <h2 id="services-title" data-split className="t-h1" style={{ '--wdth': 115 }}>Our Services</h2>
              <p data-reveal className="t-lead mt-8 max-w-[36ch]">
                Transform your brand with our innovative digital solutions that captivate and engage your audience.
              </p>
              <p className="hidden lg:flex items-center gap-3 mt-12 t-meta" aria-hidden="true">
                <span className="bar w-10" style={{ '--bar-h': '6px' }} /> Scroll
              </p>
            </div>
          </div>

          {/* Service panels */}
          {SERVICES.map((card, i) => (
            <article
              key={card.title}
              data-panel
              className="group relative shrink-0 lg:w-[min(36vw,560px)] lg:h-full border-t lg:border-t-0 lg:border-l border-[var(--line)] px-[var(--gutter)] lg:px-12 py-14 lg:py-0 flex"
            >
              <div data-panel-inner className="flex flex-col justify-between w-full lg:pt-[calc(var(--nav-h)+8vh)] lg:pb-[12vh] gap-10">
                <Glyph bars={GLYPHS[i]} />
                <div>
                  <h3 className="t-h2 text-[clamp(1.9rem,3vw,3rem)]" style={{ '--wdth': 112 }}>{card.title}</h3>
                  <p className="t-body mt-6 max-w-[42ch]">{card.desc}</p>
                  <Link to={card.link} className="link-u mt-10" aria-label={`More details about ${card.title}`}>
                    More Details <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
          <div className="hidden lg:block shrink-0 w-[8vw]" aria-hidden="true" />
        </div>

        {/* progress */}
        <div aria-hidden="true" className="hidden lg:block absolute left-0 right-0 bottom-0 h-[3px] bg-[var(--line)]">
          <div data-progress className="h-full bg-[var(--brand)] origin-left scale-x-0" />
        </div>
      </div>
    </section>
  );
}
