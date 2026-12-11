import { useEffect, useMemo, useRef, useState } from 'react';

import GoogleLogo from '../assets/optimized/logo-google.webp';
import TrustpilotLogo from '../assets/optimized/logo-Trustpilot.webp';
import MrAdamz from '../assets/optimized/review/Mr_Adamz.webp';
import Daisy from '../assets/optimized/review/Daisy.webp';
import David from '../assets/optimized/review/David.webp';
import Bukunmi from '../assets/optimized/review/Bukunmi.webp';
import Obioma from '../assets/optimized/review/Obioma.webp';
import Titilayo from '../assets/optimized/review/Titilayo.webp';
import Veenect from '../assets/optimized/review/Veenect.webp';
import Happiness from '../assets/optimized/review/Happiness.webp';
import { Star, ArrowLeft, ArrowRight } from './ui/Icons';
import { useScrollReveals } from '../lib/gsap';

const reviews = [
  {
    name: 'Mr AdamZ',
    rating: 5,
    review:
      'Working with Flux is one of the best choice I ever made in 2026. They are very responsive. Deliver on time + the quality of work is amazing. I highly recommend Flux, You will never regret working with them.',
    image: MrAdamz,
  },
  {
    name: 'Daisy Omoruyi',
    rating: 5,
    review:
      'Flux Creative Technologies is a very professional organization that values integrity, collaboration, and growth. Working with them is so easy.',
    image: Daisy,
  },
  {
    name: 'David Effiong',
    rating: 4,
    review:
      'The communication flow with the company was totally unhinged. I got to discuss and share my problems with them without fear of confidentiality or anything. The team is great and I love them.',
    image: David,
  },
  {
    name: 'Bukunmi Oyeyipo',
    rating: 5,
    review:
      'My internship program with Flux has been extremely great, I learnt how to conduct proper research without rushing to design screens. Its been awesome so far 🤗',
    image: Bukunmi,
  },
  {
    name: 'Obioma Obinna',
    rating: 5,
    review: 'The future of tech innovations is here. Great job team.',
    image: Obioma,
  },
  {
    name: 'Titilayo Bamisile',
    rating: 4,
    review:
      'It has been phenomenal. I highly recommend FLUX for brands and startups seeking a reliable and a forward-thinking tech partner.',
    image: Titilayo,
  },
  {
    name: 'VEENECT GROUP',
    rating: 5,
    review:
      'Incredible service from start to finish. The team at Flux Creative Technologies is highly professional and truly knows their craft. They delivered high-quality work on time and were very easy to communicate with throughout the process. Highly recommended for anyone looking for top-tier tech solutions.',
    image: Veenect,
  },
  {
    name: 'Happiness Zibobra',
    rating: 4.6,
    review:
      'Working with Flux Creative Technologies was a great experience. They understood our vision and delivered beyond expectations. Highly recommend.',
    image: Happiness,
  },
];

function StarRating({ rating }) {
  const normalized = Math.max(0, Math.min(5, rating));
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`Rated ${normalized} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} fill={normalized - i} size={15} />
      ))}
    </div>
  );
}

export default function Review() {
  const ref = useRef(null);
  const [page, setPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(
    typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2
  );
  useScrollReveals(ref);

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(window.innerWidth < 768 ? 1 : 2);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = useMemo(() => Math.ceil(reviews.length / cardsPerView), [cardsPerView]);

  // Keep the page in range when the layout switches between 1 and 2 per view.
  useEffect(() => {
    setPage((p) => Math.min(p, totalPages - 1));
  }, [totalPages]);

  const goPrev = () => {
    if (isAnimating || page === 0) return;
    setIsAnimating(true);
    setPage((p) => p - 1);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goNext = () => {
    if (isAnimating || page >= totalPages - 1) return;
    setIsAnimating(true);
    setPage((p) => p + 1);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section id="reviews" ref={ref} className="section bg-[var(--bg-2)] border-y border-[var(--line)] overflow-hidden" aria-labelledby="reviews-title">
      <div className="shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div>
            <h2 id="reviews-title" data-split className="t-h2">Our Customer Feedback</h2>
            <p data-reveal className="t-lead mt-5">Don't take our word for it. Trust our customers</p>
          </div>
          <div data-reveal className="flex items-center gap-3">
            <span className="grid place-items-center h-14 px-5 bg-[#0D1222] border border-[var(--line)]">
              <img src={GoogleLogo} alt="Google Reviews" className="h-7 w-auto object-contain" loading="lazy" />
            </span>
            <span className="grid place-items-center h-14 px-5 bg-[#0D1222] border border-[var(--line)]">
              <img src={TrustpilotLogo} alt="Trustpilot" className="h-7 w-auto object-contain" loading="lazy" />
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="relative mt-16" aria-roledescription="carousel" aria-label="Customer reviews">
          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ transform: `translateX(calc(-${page * 100}% - ${page * 24}px))` }}
            >
              {Array.from({ length: totalPages }).map((_, pageIndex) => {
                const start = pageIndex * cardsPerView;
                const pageReviews = reviews.slice(start, start + cardsPerView);
                return (
                  <div
                    key={pageIndex}
                    data-reveal-group
                    className="flex gap-6 w-full flex-shrink-0"
                    aria-hidden={pageIndex !== page || undefined}
                    inert={pageIndex !== page || undefined}
                    role="group"
                    aria-label={`${pageIndex + 1} of ${totalPages}`}
                  >
                    {pageReviews.map((r, idx) => (
                      <article key={`${r.name}-${idx}`} className={`${cardsPerView === 1 ? 'w-full' : 'flex-1'} min-w-0`}>
                        <figure className="relative h-full m-0 flex flex-col justify-between gap-10 p-8 md:p-10 bg-[var(--bg)] border border-[var(--line)] cut-corner">
                          <span aria-hidden="true" className="absolute top-0 right-0 w-[40px] h-[40px] bg-[var(--brand)]" style={{ clipPath: 'polygon(0 0,100% 100%,100% 0)' }} />
                          <div>
                            <StarRating rating={r.rating} />
                            <blockquote className="m-0 mt-6 text-[clamp(1.1rem,1.5vw,1.35rem)] leading-[1.5] font-[450] text-[var(--fg)]">
                              {r.review}
                            </blockquote>
                          </div>
                          <figcaption className="flex items-center gap-4">
                            <img src={r.image} alt={`${r.name} profile`} className="w-14 h-14 object-cover bg-[var(--bg-3)] slant-img" loading="lazy" width="56" height="56" />
                            <span className="font-[700] text-[var(--fg)]" style={{ fontVariationSettings: "'wdth' 108" }}>{r.name}</span>
                          </figcaption>
                        </figure>
                      </article>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-6 mt-10">
          <div className="flex-1 h-[2px] bg-[var(--line)] relative max-w-[420px]" aria-hidden="true">
            <span className="absolute inset-y-0 left-0 bg-[var(--brand)] transition-[width] duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ width: `${((page + 1) / totalPages) * 100}%` }} />
          </div>
          <div className="flex items-center gap-4">
            <span className="t-sm tabular-nums text-[var(--fg)]" aria-live="polite">{page + 1} / {totalPages}</span>
            <button
              type="button"
              onClick={goPrev}
              disabled={page === 0 || isAnimating}
              aria-label="Previous reviews"
              className="grid place-items-center w-12 h-12 border border-[var(--line-2)] text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={page >= totalPages - 1 || isAnimating}
              aria-label="Next reviews"
              className="grid place-items-center w-12 h-12 bg-[var(--brand)] text-white hover:bg-[var(--brand-deep)] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
