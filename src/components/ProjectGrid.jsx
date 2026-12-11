import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';

import Img1 from '../assets/optimized/work/MCampus.webp';
import Img2 from '../assets/optimized/work/NurtureHope.webp';
import Img3 from '../assets/optimized/work/ITNext.webp';
import Img4 from '../assets/optimized/work/Tedx.webp';
import Img5 from '../assets/optimized/work/FLYNN.webp';
import Img6 from '../assets/optimized/work/SANA.webp';
import Img7 from '../assets/optimized/work/HOMY.webp';
import Img8 from '../assets/optimized/work/Fluxcampus.webp';
import Img9 from '../assets/optimized/work/Urbankey.webp';
import Img10 from '../assets/optimized/work/Nairo.webp';
import Img11 from '../assets/optimized/work/Travel.webp';
import Img12 from '../assets/Brand_1.svg';
import Img13 from '../assets/optimized/work/Bulwark.webp';
import Img14 from '../assets/optimized/work/Evergrove.webp';
import Img15 from '../assets/optimized/work/VitalDecor.webp';
import Img16 from '../assets/optimized/work/Dento.webp';
import Img17 from '../assets/optimized/work/CocaCola.webp';
import { ArrowUpRight } from './ui/Icons';
import { gsap, MOTION_OK } from '../lib/gsap';

const FILTERS = ['All Projects', 'Business','Education','Fintech', 'Design','Construction','Health','Entertainment/Event','Ecommerce', 'Technology', 'Management',];

function ProjectCard({ title, url, category, subtitle, image, index, wide }) {
  const displaySubtitle = subtitle || category;
  const safeUrl = url && String(url).trim();

  const body = (
    <>
      <div className={`media-frame slant-img ${wide ? 'aspect-[16/10] md:aspect-[16/9]' : 'aspect-[16/11]'}`}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="transition-transform duration-[1.1s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
        />
        <span aria-hidden="true" className="absolute top-4 right-4 bg-[#070A14]/80 backdrop-blur px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase text-white/85">
          {category}
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <span className="t-meta">{String(index + 1).padStart(2, '0')}</span>
          <h3 className="mt-2 text-[clamp(1.1rem,1.6vw,1.45rem)] font-[700] leading-[1.15] tracking-[-0.01em] text-[var(--fg)]" style={{ fontVariationSettings: "'wdth' 106" }}>
            {title}
          </h3>
          {/* A card with no URL has no preview to see, so it shows its category instead of "See Preview". */}
          <p className="t-sm mt-1.5 truncate" title={safeUrl ? displaySubtitle : category}>
            {safeUrl ? displaySubtitle : category}
          </p>
        </div>
        {safeUrl && (
          <span aria-hidden="true" className="shrink-0 grid place-items-center w-12 h-12 border border-[var(--line-2)] text-[var(--fg)] transition-colors duration-300 group-hover:bg-[var(--brand)] group-hover:border-[var(--brand)] group-hover:text-white">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        )}
      </div>
    </>
  );

  if (!safeUrl) {
    return <article className="pg-card group block" aria-label={`${title} project card`}>{body}</article>;
  }

  return (
    <a
      className="pg-card group block focus-visible:outline-offset-8"
      aria-label={`${title} project card`}
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {body}
    </a>
  );
}

export default function ProjectGrid() {
  const projects = useMemo(
    () => [
      { id: 13, title: 'Bulwark Roofing Website', subtitle: 'See Preview', category: 'Construction', image: Img13, url: 'https://bulwark-eta.vercel.app' },
      { id: 14, title: 'EVERGROVE Landscaping Website', subtitle: 'See Preview', category: 'Business', image: Img14, url: 'https://evergrove-website.vercel.app/' },
      { id: 15, title: 'Vital Decor Interior Design Website', subtitle: 'See Preview', category: 'Design', image: Img15, url: 'https://vital-decor.vercel.app/' },
      { id: 16, title: 'DENTO Oral Care Store', subtitle: 'See Preview', category: 'Ecommerce', image: Img16, url: 'https://dento-lemon.vercel.app/' },
      { id: 17, title: 'Coca-Cola Cinematic Experience (Concept)', subtitle: 'See Preview', category: 'Entertainment/Event', image: Img17, url: 'https://coca-cola-cinematic-experience.vercel.app/' },
      { id: 1, title: 'Campus Market- Mobile App', subtitle: 'See Preview', category: 'Ecommerce', image: Img1, url: 'https://studentsmarket.com.ng' },
      { id: 2, title: 'TEDx Okumagba Official Website', subtitle: 'See Preview', category: 'Entertainment/Event', image: Img4, url: 'https://www.tedxokumagba.com/' },
      { id: 3, title: 'IT.Next- Website', subtitle: 'See Preview', category: 'Technology', image: Img3, url: 'https://jtcontrolla.github.io/ITNext.com/' },
      { id: 4, title: 'NurtureHope Charity- UI Design', subtitle: 'See Preview', category: 'Design', image: Img2, url: 'https://www.behance.net/gallery/220240223/NurtureHope-Charity-Website-UI-Design' },
      { id: 5, title: 'FLYNN Machinery Official Website', subtitle: 'See Preview', category: 'Construction', image: Img5, url: 'https://www.flynnmachinery.com/' },
      { id: 6, title: 'SANA- Mobile App', subtitle: 'See Preview', category: 'Health', image: Img6, url: 'https://www.mysana.space' },
      { id: 7, title: 'HOMY- Hotel Management(SaaS)', subtitle: 'See Preview', category: 'Management', image: Img7, url: 'https://homy-hotel-management-made-easy.fluxcreativetech.workers.dev' },
      { id: 8, title: 'Flux Campus MVP', subtitle: 'See Preview', category: 'Education', image: Img8, url: 'https://learn-live-flourish.timothyjacobmarvelous.workers.dev/' },
      { id: 9, title: 'UrbanKey', subtitle: 'See Preview', category: 'Agency', image: Img9, url: 'https://urbankey-nigeria.fluxcreativetech.workers.dev' },
      { id: 10, title: 'Nairo Dashboard', subtitle: 'See Preview', category: 'Fintech', image: Img10, url: 'https://nairo-fintech-dashboard.fluxcreativetech.workers.dev' },
      { id: 11, title: 'TravelPride Web&App Design', subtitle: 'See Preview', category: 'Design', image: Img11, url: '' },
      { id: 12, title: 'Marketing Agency', subtitle: 'See Preview', category: 'Agency', image: Img12 },
    ],
    []
  );

  const [activeFilter, setActiveFilter] = useState('All Projects');
  const gridRef = useRef(null);

  const filtered = useMemo(() => {
    if (activeFilter === 'All Projects') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter, projects]);

  // Re-stagger the visible cards whenever the filter changes.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      grid.querySelectorAll('.pg-card').forEach((card, i) => {
        const fromLeft = i % 2 === 0;
        gsap.from(card, {
          x: fromLeft ? -80 : 80, y: 50, rotate: fromLeft ? -2 : 2, opacity: 0, duration: 1, ease: 'expo.out',
          scrollTrigger: { trigger: card, start: 'top 94%', end: 'bottom 6%', toggleActions: 'play reverse play reverse' },
        });
      });
    });
    return () => mm.revert();
  }, [activeFilter]);

  return (
    <section className="section shell" aria-labelledby="pg-title">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <h2 id="pg-title" data-split className="t-h2">Work</h2>
        <p className="t-meta" aria-live="polite">
          {String(filtered.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Project category filters">
        {FILTERS.map((pill) => {
          const isActive = pill === activeFilter;
          return (
            <button
              key={pill}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="pg-grid"
              onClick={() => setActiveFilter(pill)}
              className={`relative px-4 py-2.5 text-[13px] tracking-[0.02em] border transition-colors duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[var(--brand)] border-[var(--brand)] text-white'
                  : 'border-[var(--line-2)] text-[var(--fg-2)] hover:text-[var(--fg)] hover:border-[var(--fg-3)]'
              }`}
            >
              {pill}
            </button>
          );
        })}
      </div>

      <div
        id="pg-grid"
        role="tabpanel"
        ref={gridRef}
        className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16"
      >
        {filtered.map((p, idx) => (
          <div key={p.id} className={idx % 2 === 1 ? 'md:translate-y-20' : ''}>
            <ProjectCard
              index={idx}
              title={p.title}
              subtitle={p.subtitle}
              url={p.url}
              category={p.category}
              image={p.image}
            />
          </div>
        ))}
      </div>
      {filtered.length > 1 && <div aria-hidden="true" className="hidden md:block h-20" />}
    </section>
  );
}
