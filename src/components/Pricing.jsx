import { useRef } from 'react';
import PageHeader from './ui/PageHeader';
import Button from './ui/Button';
import { Check } from './ui/Icons';
import { useScrollReveals } from '../lib/gsap';

function SectionHeader({ label, index }) {
  return (
    <div className="flex items-center gap-5 border-b border-[var(--line)] pb-5" data-reveal>
      <span aria-hidden="true" className="bar w-10" style={{ '--bar-h': '8px' }} />
      <h2 className="t-meta text-[var(--fg)] m-0">{label}</h2>
      <span aria-hidden="true" className="ml-auto t-meta">{index}</span>
    </div>
  );
}

function PricingCard({ title, price, desc, features, badge, ctaLabel = 'Get Started' }) {
  const featured = Boolean(badge);
  return (
    <article
      className={`relative flex flex-col h-full p-7 md:p-9 ${
        featured
          ? 'bg-[var(--brand)] text-white lg:-my-6 lg:py-14 z-10 shadow-[0_40px_80px_-30px_rgba(27,68,217,0.65)]'
          : 'bg-[var(--bg)]'
      }`}
      aria-label={badge ? `${title}, ${badge}` : title}
    >
      {featured && (
        <>
          <span aria-hidden="true" className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
          <div className="relative inline-flex self-start items-center gap-2 bg-white text-[var(--brand)] px-3 py-1.5 text-[11px] font-[800] tracking-[0.16em] uppercase mb-6">
            {badge}
          </div>
        </>
      )}
      <h3 className={`relative text-[1.05rem] font-[800] uppercase tracking-[0.08em] m-0 ${featured ? 'text-white' : 'text-[var(--fg)]'}`} style={{ fontVariationSettings: "'wdth' 112" }}>
        {title}
      </h3>
      <div className="relative flex items-start gap-1.5 mt-7">
        <span className={`text-[1.6rem] font-[700] leading-none mt-2 ${featured ? 'text-white/80' : 'text-[var(--fg-2)]'}`}>$</span>
        <span className={`text-[clamp(3.4rem,5vw,4.6rem)] font-[800] leading-[0.9] tracking-[-0.04em] ${featured ? 'text-white' : 'text-[var(--fg)]'}`} style={{ fontVariationSettings: "'wdth' 118" }}>
          {price}
        </span>
      </div>
      <p className={`relative mt-6 text-[0.95rem] leading-[1.65] ${featured ? 'text-white/85' : 'text-[var(--fg-2)]'}`}>{desc}</p>
      <ul className={`relative mt-7 pt-7 border-t flex flex-col gap-3.5 list-none p-0 ${featured ? 'border-white/25' : 'border-[var(--line)]'}`}>
        {features.map((f, i) => (
          <li key={i} className={`flex gap-3 items-start text-[0.92rem] leading-[1.5] ${featured ? 'text-white' : 'text-[var(--fg)]'}`}>
            <span aria-hidden="true" className={`mt-0.5 grid place-items-center w-5 h-5 shrink-0 ${featured ? 'bg-white text-[var(--brand)]' : 'bg-[color-mix(in_srgb,var(--brand)_14%,transparent)] text-[var(--brand-text)]'}`}>
              <Check className="w-3 h-3" />
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="relative mt-auto pt-9">
        <Button to="/contact" variant={featured ? 'light' : 'primary'} arrow className="w-full justify-center">
          {ctaLabel}
        </Button>
      </div>
    </article>
  );
}

export default function Pricing() {
  const ref = useRef(null);
  useScrollReveals(ref);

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

  const Grid = ({ cards }) => (
    <div data-reveal-group className="mt-10 lg:mt-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] items-stretch">
      {cards.map((c) => (
        <PricingCard key={c.title} title={c.title} price={c.price} desc={c.desc} features={c.features} badge={c.badge} />
      ))}
    </div>
  );

  return (
    <section id="pricing" ref={ref}>
      <PageHeader
        title="Great Products Shouldn't Break the Bank."
        intro="We offer straightforward packages for standard projects — built to deliver real value at every budget level. Have complex requirements or a specific budget in mind? We'll build a custom solution around you. Just reach out."
      />

      <div className="shell flex flex-col gap-[clamp(72px,9vw,128px)] pb-[var(--section)]">
        {/* WEBSITE PACKAGES */}
        <div>
          <SectionHeader label="WEBSITE PACKAGES" index="01" />
          <Grid cards={websiteCards} />
        </div>

        {/* MOBILE APP PACKAGES */}
        <div>
          <SectionHeader label="MOBILE APP PACKAGES" index="02" />
          <Grid cards={mobileCards} />
        </div>

        {/* CUSTOM PROJECTS BANNER */}
        <div className="relative overflow-hidden bg-[#070A14] text-white cut-corner" style={{ '--cut': '48px' }}>
          <span aria-hidden="true" className="absolute inset-0 dot-grid opacity-30" />
          <span aria-hidden="true" className="absolute right-0 top-0 h-3 w-[38%] bg-[var(--brand)] [clip-path:polygon(4%_0,100%_0,100%_100%,0_100%)]" />
          <span aria-hidden="true" className="absolute right-0 top-5 h-3 w-[22%] bg-[var(--brand)] opacity-50 [clip-path:polygon(7%_0,100%_0,100%_100%,0_100%)]" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 p-8 md:p-14">
            <div className="lg:col-span-6">
              <p className="t-meta text-[#AFC2FF]">CUSTOM PROJECTS</p>
              <h2 data-split className="mt-5 text-[clamp(2rem,4vw,3.4rem)] font-[800] uppercase leading-[0.95] tracking-[-0.02em] text-white" style={{ fontVariationSettings: "'wdth' 112" }}>
                Need Something Beyond the Packages?
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pl-[8%] flex flex-col justify-end">
              <p className="text-[0.98rem] leading-[1.75] text-white/85">
                Enterprise software, complex integrations, IT infrastructure, AI systems — every custom project is scoped and quoted individually. Reach out and we'll turn around a detailed proposal within 48 hours.
              </p>
              <div className="mt-8">
                <Button href="https://wa.me/message/VDO2BO6HJHOTC1" variant="light" arrow>
                  Request a Custom Quote
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* QUESTIONS BANNER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end border-t border-[var(--line)] pt-12">
          <h2 data-split className="t-h2 m-0">Questions About a Package?</h2>
          <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
            <Button to="/contact" variant="primary" arrow>Contact Us</Button>
            <Button href="mailto:info@fluxcreativetech.com" variant="ghost">Email Directly</Button>
          </div>
        </div>

        {/* Note message (keep text content as provided) */}
        <aside data-reveal className="flex gap-5 items-start border-l-4 border-[var(--brand)] bg-[var(--bg-2)] p-6 md:p-8" aria-label="Note">
          <svg className="w-6 h-6 shrink-0 mt-0.5 text-[var(--brand-text)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M12 19.5A7.5 7.5 0 1 0 12 4.5a7.5 7.5 0 0 0 0 15z" />
          </svg>
          <div>
            <p className="t-body text-[var(--fg-2)]">
              <strong className="text-[var(--fg)]">Note:</strong> Please use the form to tell us which <span className="font-[600] text-[var(--fg)]">service or package</span> you’re interested in, include any details in the message, and select your budget range before submitting. This helps us understand your needs and get back to you as quickly as possible.
            </p>
            <p className="t-sm mt-2">
              Please <span className="font-[600] text-[var(--fg)]">select your preferred currency</span> and <span className="font-[600] text-[var(--fg)]">set your budget</span> before submitting your message below.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
