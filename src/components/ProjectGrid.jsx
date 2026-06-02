import React, { useMemo, useState } from 'react';

import Img1 from '../assets/MCampus.png';
import Img2 from '../assets/NurtureHope.png';
import Img3 from '../assets/ITNext.png';
import Img4 from '../assets/work/Tedx.png';
import Img5 from '../assets/work/FLYNN.png';
import Img6 from '../assets/work/SANA.png';
import Img7 from '../assets/Unicus.png';
import Img8 from '../assets/FluxCampus.png';
import Img9 from '../assets/Controlla.png';
import Img10 from '../assets/Jeel.svg';
import Img11 from '../assets/Tega_Gadgets.svg';
import Img12 from '../assets/Brand_1.svg';

const FILTERS = ['All Projects', 'Business', 'Design','Construction','Health','Entertainment','Ecommerce', 'Technology', 'Management'];

const brandGradient = 'linear-gradient(135deg, #2979FF, #7B2FFF)';

function ProjectCard({ title, url, category, subtitle, image, index }) {
  const displaySubtitle = url || subtitle || category;

  return (
    <a
      className="pg-card"
      style={{ animationDelay: `${index * 60}ms` }}
      aria-label={`${title} project card`}
      href={url}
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
      { id: 1, title: 'Campus Market- Mobile App', subtitle: 'See Preview', category: 'Business', image: Img1 },
      { id: 2, title: 'NurtureHope Charity- UI Design', subtitle: 'See Preview', category: 'Agency', image: Img2 },
      { id: 3, title: 'IT.Next- Website', subtitle: 'See Preview', category: 'Business', image: Img3 },
      { id: 4, title: 'TEDx Okumagba Official Website', subtitle: 'See Preview', category: 'Design', image: Img4 },
      { id: 5, title: 'FLYNN Machinery Official Website', subtitle: 'See Preview', category: 'Design', image: Img5 },
      { id: 6, title: 'SANA- Mobile App', subtitle: 'See Preview', category: 'Design', image: Img6 },
      { id: 7, title: 'NexGen Solutions', subtitle: 'See Preview', category: 'Management', image: Img7 },
      { id: 8, title: 'Historical Book Design', subtitle: 'See Preview', category: 'Design', image: Img8 },
      { id: 9, title: 'Tector-Innovations', subtitle: 'See Preview', category: 'Agency', image: Img9 },
      { id: 10, title: 'Task Management', subtitle: 'See Preview', category: 'Management', image: Img10 },
      { id: 11, title: 'Mobile Application', subtitle: 'See Preview', category: 'Business', image: Img11 },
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
              url={p.url}
              subtitle={p.subtitle}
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

