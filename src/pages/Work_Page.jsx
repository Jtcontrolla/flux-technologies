import { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import WorkGallery from '../components/WorkGallery';
import ProjectGrid from '../components/ProjectGrid';
import PageHeader from '../components/ui/PageHeader';
import Marquee from '../components/ui/Marquee';
import CTABand from '../components/ui/CTABand';
import FloatingContact from '../components/ui/FloatingContact';
import { useScrollReveals } from '../lib/gsap';

const WorkPage = () => {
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
  <title>Our Work | Flux Creative Technologies — Projects & Portfolio</title>
  <meta name="description" content="Explore the portfolio of Flux Creative Technologies. 52 projects delivered. 19 clients served. 4 countries reached. Websites, mobile apps, brand identities, and digital products built for African founders and businesses." />
  <meta name="keywords" content="
    Flux Creative Technologies portfolio,
    Flux Creative Tech work,
    web design portfolio Lagos,
    app development portfolio Nigeria,
    UI UX portfolio Africa,
    digital product portfolio Lagos,
    Nigerian tech company portfolio,
    African design studio work,
    website projects Lagos,
    mobile app projects Nigeria,
    brand identity portfolio Lagos,
    startup projects Africa,
    software development portfolio Nigeria,
    React projects Lagos,
    product design portfolio Africa,
    best websites Nigeria,
    best apps Nigeria,
    digital products Africa,
    case studies Lagos agency,
    Nigerian startup products,
    African founders portfolio,
    design work Nigeria,
    tech projects Lagos,
    e-commerce projects Nigeria,
    SaaS products Africa
  " />
  <meta property="og:title" content="Our Work | Flux Creative Technologies" />
  <meta property="og:description" content="52 projects. 19 clients. 4 countries. See the digital products we've designed and built for African founders and businesses." />
  <meta property="og:url" content="https://fluxcreativetech.com/work" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Our Work | Flux Creative Technologies" />
  <meta name="twitter:description" content="52 projects. 19 clients. 4 countries. Work we're proud of." />
  <meta name="twitter:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="robots" content="index, follow" />
  <meta name="author" content="Flux Creative Technologies" />
  <link rel="canonical" href="https://fluxcreativetech.com/work" />
</Helmet>

      <div id="work" ref={ref}>
        <FloatingContact />

        <PageHeader
          title="Work We're Proud Of."
          intro="Every project here started with a founder or business that had an idea and needed the right team to bring it to life. This is what we built together."
        />

        <div className="shell pb-12 md:pb-16">
          <p data-reveal className="max-w-[46ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.35] font-[550] tracking-[-0.01em] text-[var(--fg)]">
            We have had the privilege of working with a diverse range of clients and delivering exceptional digital products that drive success.
          </p>
        </div>

        <WorkGallery />
        <ProjectGrid />

        <Marquee />
        <CTABand
          title="Every Service. One Standard."
          body="Whatever you're building, we bring design, engineering, and strategy together to deliver it properly. No silos. No handoffs. One team, fully committed to your product from start to finish."
        />
      </div>
    </>
  );
};

export default WorkPage;
