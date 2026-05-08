import { motion } from 'framer-motion';

const _motionUsed = motion; // keep ESLint satisfied in case animations are refactored


const BG = '#191919';
const DIVIDER = 'rgba(255,255,255,0.10)';
const CARD_BG = 'rgba(255,255,255,0.03)';
const CARD_BORDER = 'rgba(255,255,255,0.08)';
const LABEL_TEXT = 'rgba(255,255,255,0.50)';
const BODY_TEXT = 'rgba(255,255,255,0.70)';
const SUBLINE_TEXT = 'rgba(255,255,255,0.60)';
const FEATURE_TEXT = 'rgba(255,255,255,0.70)';
const GRADIENT = 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)';

function SectionHeader({ label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div
        className="font-barlow font-medium uppercase"
        style={{ color: LABEL_TEXT, letterSpacing: '3px', fontSize: 11, lineHeight: '14px' }}
      >
        {label}
      </div>
    </motion.div>
  );
}

function PricingCard({ delay, title, price, desc, features, badge, ctaLabel = 'Get Started' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
      className="flex flex-col"
    >
      <div
        className="px-8 py-8"
        style={{ background: CARD_BG, border: `1px solid ${CARD_BORDER}`, borderRadius: 0 }}
      >
        {badge ? (
          <div
            className="font-barlow font-bold uppercase"
            style={{ fontSize: 11, letterSpacing: '2px', lineHeight: '14px', marginBottom: 14 }}
          >
            <span
              style={{
                backgroundImage: GRADIENT,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {badge}
            </span>
          </div>
        ) : null}

        <h3 className="font-barlow font-bold uppercase" style={{ fontSize: 28, lineHeight: '1.1', color: '#fff' }}>
          {title}
        </h3>

        <div className="flex items-end gap-2 mt-5">
          <span className="font-barlow font-bold" style={{ fontSize: 24, lineHeight: '1', color: '#fff' }}>
            $
          </span>
          <div className="font-barlow font-bold" style={{ fontSize: 56, lineHeight: '0.95', color: '#fff' }}>
            {price}
          </div>
        </div>

        <p
          className="font-inter"
          style={{ marginTop: 18, fontSize: 14, lineHeight: '1.6', color: 'rgba(255,255,255,0.60)', maxWidth: 420 }}
        >
          {desc}
        </p>

        <ul className="mt-6 space-y-3">
          {features.map((f, i) => (
            <li
              key={i}
              className="font-inter"
              style={{
                fontSize: 13,
                lineHeight: '1.5',
                color: FEATURE_TEXT,
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              <span style={{ marginTop: 0, color: FEATURE_TEXT }}>—</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <a href="/contact" className="mt-8 block">
          <button
            className="w-full font-barlow font-bold uppercase"
            style={{
              fontSize: 12,
              letterSpacing: '2px',
              paddingTop: 16,
              paddingBottom: 16,
              background: GRADIENT,
              color: '#fff',
              borderRadius: 0,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {ctaLabel}
          </button>
        </a>
      </div>
    </motion.div>
  );
}

export default function Pricing() {
  const websiteCards = [
    {
      title: 'BASIC WEBSITE',
      price: '250',
      desc: 'Perfect for individuals and small businesses ready to establish a clean, professional online presence.',
      features: [
        'Up to 5 Pages',
        'Responsive Design',
        'Basic SEO Optimisation',
        'Contact Form Integration',
        'Delivery: 1–2 weeks',
      ],
    },
    {
      title: 'BUSINESS WEBSITE',
      price: '700',
      badge: 'MOST POPULAR',
      desc: 'Built for businesses that need a feature-rich website with advanced functionality and branding.',
      features: [
        'Up to 15 Pages',
        'Custom Design & Branding',
        'Advanced SEO Optimisation',
        'CMS Integration',
        'Delivery: 2–4 weeks',
      ],
    },
    {
      title: 'E-COMMERCE WEBSITE',
      price: '1,250',
      desc: 'Full-featured online store with product management, secure payments, and customer account system.',
      features: ['Unlimited Products', 'Payment Gateway Integration', 'Inventory Management', 'Order Tracking', 'Delivery: 4–6 weeks'],
    },
  ];

  const mobileCards = [
    {
      title: 'BASIC MOBILE APP',
      price: '1,000',
      desc: 'A focused mobile application for a single platform with essential features to validate your concept.',
      features: ['Single Platform (iOS or Android)', 'Up to 10 Screens', 'Basic Backend Integration', 'App Store Submission', 'Delivery: 4–8 weeks'],
    },
    {
      title: 'BUSINESS MOBILE APP',
      price: '2,250',
      badge: 'MOST POPULAR',
      desc: 'Cross-platform mobile application with advanced features, user authentication, and backend integration.',
      features: ['iOS & Android', 'Up to 25 Screens', 'User Authentication', 'Push Notifications', 'Delivery: 8–10 weeks'],
    },
    {
      title: 'ENTERPRISE MOBILE APP',
      price: '4,500',
      desc: 'A full enterprise-grade mobile solution with custom features, advanced security, and ongoing support.',
      features: ['iOS & Android', 'Unlimited Screens', 'Advanced Security', 'Custom Integrations', 'Dedicated Support'],
    },
  ];

  const cardDelays = [0, 0.15, 0.3];

  return (
    <section id="pricing" style={{ background: BG }}>
      <div
        style={{
          paddingTop: 80,
          paddingBottom: 80,
          paddingLeft: 96,
          paddingRight: 96,
        }}
        className="px-6"
      >
        {/* SECTION 1 — PAGE HEADER */}
        <div className="max-w-[720px] mt-[60px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >

            <h1
              className="font-barlow font-bold uppercase"
              style={{ marginTop: 18, color: '#fff', lineHeight: 0.9, fontSize: 'clamp(30px, 5vw, 70px)' }}
            >
              Great Products Shouldn't Break the Bank.
            </h1>

            <p className="font-inter" style={{ marginTop: 18, fontSize: 14, color: SUBLINE_TEXT, maxWidth: 600, lineHeight: 1.8 }}>
              We offer straightforward packages for standard projects — built to deliver real value at every budget level. Have complex requirements or a specific budget in mind? We'll build a custom solution around you. Just reach out.
            </p>

            <div style={{ height: 1, background: DIVIDER, width: '100%', marginTop: 26 }} />
          </motion.div>
        </div>

        {/* SECTION 2 — WEBSITE PACKAGES */}
        <div style={{ marginTop: 56 }}>
          <SectionHeader label="WEBSITE PACKAGES" />
          <div className="grid grid-cols-1 md:grid-cols-3 mt-6 gap-0">
            {websiteCards.map((c, idx) => (
              <PricingCard key={c.title} delay={cardDelays[idx]} title={c.title} price={c.price} desc={c.desc} features={c.features} badge={c.badge} />
            ))}
          </div>
        </div>

        {/* SECTION 3 — MOBILE APP PACKAGES */}
        <div style={{ marginTop: 56 }}>
          <SectionHeader label="MOBILE APP PACKAGES" />
          <div className="grid grid-cols-1 md:grid-cols-3 mt-6 gap-0">
            {mobileCards.map((c, idx) => (
              <PricingCard key={c.title} delay={cardDelays[idx]} title={c.title} price={c.price} desc={c.desc} features={c.features} badge={c.badge} />
            ))}
          </div>
        </div>

        {/* SECTION 4 — CUSTOM PROJECTS BANNER */}
        <div
          style={{
            marginTop: 56,
            borderTop: `1px solid ${DIVIDER}`,
            borderBottom: `1px solid ${DIVIDER}`,
            paddingTop: 28,
            paddingBottom: 28,
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <div style={{ fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'Barlow', fontWeight: 700 }}>
                <span style={{ backgroundImage: GRADIENT, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>CUSTOM PROJECTS</span>
              </div>
              <div className="font-barlow font-bold uppercase" style={{ color: '#fff', fontSize: 'clamp(36px, 3.6vw, 40px)', lineHeight: 1.1, marginTop: 14 }}>
                Need Something Beyond the Packages?
              </div>
            </div>

            <div>
              <p className="font-inter" style={{ fontSize: 14, color: BODY_TEXT, lineHeight: 1.8, maxWidth: 620 }}>
                Enterprise software, complex integrations, IT infrastructure, AI systems — every custom project is scoped and quoted individually. Reach out and we'll turn around a detailed proposal within 48 hours.
              </p>

              <a href="https://wa.me/message/VDO2BO6HJHOTC1" className="inline-block mt-6">
                <button
                  style={{
                    borderRadius: 0,
                    background: 'transparent',
                    border: `1px solid transparent`,
                    paddingTop: 16,
                    paddingBottom: 16,
                    paddingLeft: 22,
                    paddingRight: 22,
                    fontFamily: 'Barlow',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: 12,
                    letterSpacing: '2px',
                    color: 'transparent',
                    backgroundImage: GRADIENT,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    cursor: 'pointer',
                  }}
                >
                  Request a Custom Quote
                </button>
              </a>
            </div>
          </div>
        </div>

        {/* SECTION 5 — QUESTIONS BANNER */}
        <div style={{ marginTop: 44 }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="font-barlow font-bold uppercase" style={{ color: '#fff', fontSize: 'clamp(28px, 3.2vw, 32px)', lineHeight: 1.1 }}>
              Questions About a Package?
            </div>

            <div className="flex gap-4">
              <a href="/contact" className="w-1/2">
                <button
                  style={{
                    width: '100%',
                    borderRadius: 0,
                    border: 'none',
                    background: GRADIENT,
                    color: '#fff',
                    paddingTop: 16,
                    paddingBottom: 16,
                    fontFamily: 'Barlow',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: 12,
                    letterSpacing: '2px',
                    cursor: 'pointer',
                  }}
                >
                  Contact Us
                </button>
              </a>

              <a href="mailto:info@fluxcreativetech.com" className="w-1/2">
                <button
                  style={{
                    width: '100%',
                    borderRadius: 0,
                    border: `1px solid transparent`,
                    background: 'transparent',
                    paddingTop: 16,
                    paddingBottom: 16,
                    fontFamily: 'Barlow',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: 12,
                    letterSpacing: '2px',
                    color: 'transparent',
                    backgroundImage: GRADIENT,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    cursor: 'pointer',
                  }}
                >
                  Email Directly
                </button>
              </a>
            </div>
          </div>
        </div>

        {/* Note message (keep text content as provided) */}
        <div style={{ marginTop: 28, borderTop: `1px solid ${DIVIDER}`, paddingTop: 22 }}>
          <div style={{ border: '1px solid rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.03)', padding: 16, display: 'flex', gap: 14, alignItems: 'flex-start', borderRadius: 0 }}>
            <svg
              className="w-6 h-6 flex-shrink-0 mt-0.5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
              style={{ color: '#00C2FF' }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M12 19.5A7.5 7.5 0 1 0 12 4.5a7.5 7.5 0 0 0 0 15z" />
            </svg>

            <div>
              <p className="font-inter" style={{ fontSize: 14, lineHeight: 1.6, color: BODY_TEXT }}>
                <strong style={{ color: '#ffffff' }}>Note:</strong> Please use the form to tell us which <span style={{ fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>service or package</span> you’re interested in, include any details in the message, and select your budget range before submitting. This helps us understand your needs and get back to you as quickly as possible.
              </p>
              <p className="font-inter" style={{ marginTop: 6, fontSize: 12, lineHeight: 1.6, color: 'rgba(255,255,255,0.60)' }}>
                Please <span style={{ fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>select your preferred currency</span> and <span style={{ fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>set your budget</span> before submitting your message below.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          #pricing > div {
            padding-top: 32px !important;
            padding-bottom: 32px !important;
            padding-left: 32px !important;
            padding-right: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}

