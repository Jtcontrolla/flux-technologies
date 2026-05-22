import { useEffect, useMemo, useRef, useState } from 'react';

import GoogleLogo from '../assets/review/google.png';
import TrustpilotLogo from '../assets/review/Trustpilot.png';
import MrAdamz from '../assets/review/Mr Adamz.png';
import Daisy from '../assets/review/Daisy.png';
import David from '../assets/review/David.png';
import Bukunmi from '../assets/review/Bukunmi.png';
import Obioma from '../assets/review/Obioma.png';
import Titilayo from '../assets/review/Titilayo.png';
import Veenect from '../assets/review/Veenect.png';
import Happiness from '../assets/review/Happiness.png';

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
    <div className="flex items-start gap-0.5" aria-label={`Rated ${normalized} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const starIndex = i + 1;
        const fill = Math.max(0, Math.min(1, normalized - i));
        const percent = fill * 100;

        return (
          <span
            key={starIndex}
            className="relative inline-block w-4 h-4"
            aria-hidden="true"
          >
            <span className="absolute inset-0">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#262626]" fill="currentColor">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            </span>
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${percent}%` }}>
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#FBBF24]" fill="currentColor">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function Review() {
  const [page, setPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(
    typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2
  );

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(window.innerWidth < 768 ? 1 : 2);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = useMemo(() => Math.ceil(reviews.length / cardsPerView), [cardsPerView]);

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

  const currentReviews = useMemo(() => {
    const start = page * cardsPerView;
    return reviews.slice(start, start + cardsPerView);
  }, [page]);

  return (
    <section
      id="reviews"
      className="bg-[#191919] px-6 lg:px-[81px] py-[80px]"
      aria-label="Customer reviews"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="relative">
          {/* thin lines + brand logos */}
          <div className="flex items-center gap-6">
            <div className="h-[1px] flex-1 bg-[#262626]" />
            <div className="flex items-center gap-6">
              <img
                src={GoogleLogo}
                alt="Google Reviews"
                className="h-[36px] w-auto object-contain"
              />
              <img
                src={TrustpilotLogo}
                alt="Trustpilot"
                className="h-[36px] w-auto object-contain"
              />
            </div>
            <div className="h-[1px] flex-1 bg-[#262626]" />
          </div>

          <div className="mt-[35px] text-center">
            <h2 className="font-barlow font-semibold text-[24px] lg:text-[20px] leading-[110%] tracking-[-0.02em] text-white">
              Our Customer Feedback
            </h2>
            <p className="font-barlow font-normal text-[16px] lg:text-[18px] leading-[150%] tracking-[0.2px] text-[#E6E6E6] mt-4">
              Don't take our word for it. Trust our customers
            </p>
          </div>

          {/* Review Cards Container */}
          <div className="relative mt-[55px]">
            <div className="overflow-hidden">
              <div
                className="flex gap-6 transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(calc(-${page * 100}% - ${page * 24}px))` }}
              >
                {Array.from({ length: totalPages }).map((_, pageIndex) => {
                  const start = pageIndex * cardsPerView;
                  const pageReviews = reviews.slice(start, start + cardsPerView);

                  return (
                    <div
                      key={pageIndex}
                      className="flex gap-6 w-full flex-shrink-0"
                    >
                      {pageReviews.map((r, idx) => (
                        <article
                          key={`${r.name}-${idx}`}
                          className={`${cardsPerView === 1 ? 'w-full' : 'flex-1'} min-w-0`}
                        >
                          <div className="bg-[#121212] border border-[#262626] rounded-[16px] p-6 h-full min-h-[180px] flex flex-col md:flex-row items-stretch">
                            {/* Profile Image - Left Side */}
                            <div className="flex-shrink-0 flex items-center justify-center mb-4 md:mb-0 md:mr-6">
                              <img
                                src={r.image}
                                alt={`${r.name} profile`}
                                className="w-20 h-20 rounded-lg object-cover bg-[#1a1a1a]"
                                loading="lazy"
                              />
                            </div>

                            {/* Content - Right Side */}
                            <div className="flex flex-col justify-between flex-1 min-w-0">
                              <div>
                                <StarRating rating={r.rating} />
                                <h3 className="font-barlow font-semibold text-[18px] leading-[120%] text-white mt-3">
                                  {r.name}
                                </h3>
                              </div>
                              <p className="font-inter font-normal text-[14px] leading-[180%] text-[#E6E6E6] mt-3 line-clamp-3">
                                {r.review}
                              </p>
                            </div>
                          </div>
                        </article>
                      ))}

                                          </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Navigation Buttons - Below Cards */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              type="button"
              onClick={goPrev}
              disabled={page === 0 || isAnimating}
              className="flex items-center gap-2 px-6 py-3 bg-[#262626] hover:bg-[#363636] disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors duration-300"
              aria-label="Previous reviews"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M15 18L9 12L15 6"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-barlow font-medium text-[14px] text-white">Previous</span>
            </button>

            {/* Page Indicator */}
            <span className="font-barlow font-medium text-[14px] text-[#E6E6E6]">
              {page + 1} / {totalPages}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={page >= totalPages - 1 || isAnimating}
              className="flex items-center gap-2 px-6 py-3 bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors duration-300"
              aria-label="Next reviews"
            >
              <span className="font-barlow font-medium text-[14px] text-white">Next</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M9 18L15 12L9 6"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}