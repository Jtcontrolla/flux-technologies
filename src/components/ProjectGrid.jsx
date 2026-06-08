import React, { useMemo, useState } from 'react';

import Img1 from '../assets/MCampus.png';
import Img2 from '../assets/NurtureHope.png';
import Img3 from '../assets/ITNext.png';
import Img4 from '../assets/work/Tedx.png';
import Img5 from '../assets/work/FLYNN.png';
import Img6 from '../assets/work/SANA.png';
import Img7 from '../assets/work/HOMY.png';
import Img8 from '../assets/work/Fluxcampus.png';
import Img9 from '../assets/work/Urbankey.png';
import Img10 from '../assets/work/Nairo.png';
import Img11 from '../assets/work/Travel.webp';
import Img12 from '../assets/Brand_1.svg';

const FILTERS = ['All Projects', 'Business','Education','Fintech', 'Design','Construction','Health','Entertainment/Event','Ecommerce', 'Technology', 'Management',];

const brandGradient = 'linear-gradient(135deg, #2979FF, #7B2FFF)';

function ProjectCard({ title, url, category, subtitle, image, index }) {
  const displaySubtitle = subtitle || category;


  const safeUrl = (url && String(url).trim()) || '#';

  return (
    <a
      className="pg-card"
      style={{ animationDelay: `${index * 60}ms` }}
      aria-label={`${title} project card`}
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="pg-card-image">
        <img src={image} alt={title} />
      </div>

      <div className="pg-card-text">
        <div className="pg-card-title">{title}</div>
        <div className="pg-card-subtitle" title={displaySubtitle || category}>
          {displaySubtitle || category}
        </div>
      </div>
    </a>
  );
}

export default function ProjectGrid() {
  const projects = useMemo(
    () => [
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
  const gridKey = `pg-${activeFilter}`;

  const filtered = useMemo(() => {
    if (activeFilter === 'All Projects') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter, projects]);

  return (
    <section className="pg-section" aria-label="Project Grid">
      <div className="pg-inner">
        <div className="pg-title">Work</div>

        <div className="pg-filters" role="tablist" aria-label="Project category filters">
          {FILTERS.map((pill) => {
            const isActive = pill === activeFilter;
            return (
              <button
                key={pill}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`pg-pill ${isActive ? 'pg-pill--active' : 'pg-pill--inactive'}`}
                onClick={() => setActiveFilter(pill)}
                style={
                  isActive
                    ? {
                        backgroundImage: brandGradient,
                        color: '#fff',
                        border: '1px solid transparent',
                      }
                    : {
                        border: '1px solid rgba(255,255,255,0.18)',
                        color: '#fff',
                        background: 'transparent',
                      }
                }
              >
                {pill}
              </button>
            );
          })}
        </div>


        <div className="pg-grid" key={gridKey}>
          {filtered.map((p, idx) => (
            <ProjectCard
              key={p.id}
              index={idx}
              title={p.title}
              subtitle={p.subtitle}
              url={p.url}
              category={p.category}
              image={p.image}
            />
          ))}
        </div>
        
        
      </div>

      <style>{`
        .pg-section{background:#050505; padding:80px 0;}
        .pg-inner{max-width:1200px; margin:0 auto; padding:0 80px;}
        @media (max-width:1024px){.pg-inner{padding:0 24px;}}
        .pg-title{font-family:'Barlow',sans-serif; font-weight:700; color:#fff; font-size:48px; text-align:center; margin-bottom:12px;}
        @media (max-width:640px){.pg-title{font-size:34px;}}
        .pg-filters{display:flex; gap:12px; margin-bottom:40px; justify-content:flex-start; flex-wrap:wrap;}
        .pg-pill{border-radius:999px; padding:8px 20px; font-family:'Barlow',sans-serif; font-size:14px; cursor:pointer; transition:transform .15s ease, opacity .15s ease;}
        .pg-pill:active{transform:translateY(1px);}
        .pg-grid{display:grid; grid-template-columns:repeat(3, 1fr); gap:20px;}
        @media (max-width:900px){.pg-grid{grid-template-columns:repeat(2, 1fr);}}
        @media (max-width:560px){.pg-grid{grid-template-columns:1fr;}}

        .pg-card{border-radius:12px; overflow:hidden; border:1px solid rgba(255,255,255,0.08); background:transparent; transform:translateY(0); transition:all .25s ease; animation:pgFade .35s ease both;}
        .pg-card:hover{border:1px solid rgba(41,121,255,0.45); transform:translateY(-3px);}
        .pg-card-image{height:220px; width:100%; background:#0A0A0A;}
        .pg-card-image img{width:100%; height:100%; object-fit:cover; display:block;}
        .pg-card-text{padding:14px 16px; background:#0D0D0D;}
        .pg-card-title{font-family:'Barlow',sans-serif; font-weight:500; font-size:15px; color:#fff; margin-bottom:6px;}
        .pg-card-subtitle{font-family:'Barlow',sans-serif; font-weight:400; font-size:13px; color:rgba(255,255,255,0.5); max-width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}

        @keyframes pgFade{from{opacity:0;}to{opacity:1;}}
      `}</style>
    </section>
  );
}

