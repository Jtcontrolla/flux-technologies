import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import ContactImage from '../assets/contact-image - Copy.png';
import Team from '../components/Team';




import Squares from '../assets/Squares.png';
import Gmail from '../assets/Gmail.png';
import WhatsApp from '../assets/WapImage.jpg';

export default function About_Page() {

  const services = [
        'Web Apps',
        'Custom Software',
        'Branding & Identity',
        'Mobile Apps',
        'SEO Optimization',
        'Graphic Design',
        'Nigerian',
        'IT Consultancy',
        'IT Infrastructure',
        'Africa',
        'Cloud Services',
        'Web & Mobile Apps',
        'Product Design',
        'AI Integrations',
        'UI/UX Design & AX Audits',
        'Robotics',
        'Security Systems',
        'AI/ML Solutions',
    ];

  const SUBLINE_TEXT = 'rgba(255,255,255,0.60)';
  const DIVIDER = 'rgba(255,255,255,0.10)';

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
        <title>About | Flux Creative Technologies — Design, Engineering & More</title>
        <meta
          name="description"
          content="Flux Creative Technologies is a product, design, and engineering company helping founders and teams turn meaningful ideas into scalable, user-centered, high-performing digital solutions."
        />
        <meta
          name="keywords"
          content="Flux Creative Technologies, about Flux, product design Lagos, engineering Nigeria, remote-first company, digital product development, UI UX design, software engineering"
        />
        <meta property="og:title" content="About | Flux Creative Technologies" />
        <meta
          property="og:description"
          content="Design, engineering, and strategic partnership — from vision to execution."
        />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <section
        className="bg-[#191919] px-6 lg:px-[81px] pt-4 lg:pt-[105px]"
        aria-label="About Flux Creative Technologies"
      >
        <div className="message-us">
          <a href="mailto:info@fluxcreativetech.com">
            <img src={Gmail} alt="Gmail" className="w-[35px]" id="Gm" />
          </a>
          <br />
          <a
            href="https://wa.me/message/VDO2BO6HJHOTC1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={WhatsApp} alt="WhatsApp" className="w-[35px]" id="wap" />
          </a>
        </div>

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
                Who We Are.
            </h1>

            <p className="font-inter" style={{ marginTop: 18, fontSize: 14, color: SUBLINE_TEXT, maxWidth: 600, lineHeight: 1.8 }}>
                We are Flux Creative Technologies, a product and engineering company building digital products with founders, businesses, and teams shaping meaningful solutions. We bring design, engineering, and strategic thinking together in one focused system to turn ideas into well-built, scalable products.
            </p>

            <div style={{ height: 1, background: DIVIDER, width: '100%', marginTop: 26 }} />
            </motion.div>
        </div>

        {/* OUR STORY */}
        <section id="our-story" className="mt-[80px] max-w-[1050px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="border border-[#262626] bg-black/20 backdrop-blur-md px-6 lg:px-[35px] py-10"
          >
            <h2 className="font-barlow font-semibold text-[20px] lg:text-[24px] leading-[100%] text-white">
              Our Story
            </h2>
            <p className="font-inter text-[15px] lg:text-[16px] leading-[180%] text-[#E6E6E6] mt-4">
              Flux Creative Technologies was founded from a simple but pressing reality: many great ideas fail not
              because they are not valuable, but because they are not properly built.
              <br />
              <br />
              We saw founders struggle with fragmented teams, inconsistent execution, and digital products that
              looked good but did not scale or perform. Businesses were forced to choose between design,
              development, and strategy as separate services, rarely getting a unified system that connected all
              three.
              <br />
              <br />
              Flux was created to change that.
              <br />
              <br />
              We started as builders first; designers, engineers, and problem solvers, focused on creating digital
              products that are not only visually strong, but structurally sound and scalable. Over time, that
              evolved into a full product and engineering company that works closely with teams from idea to
              execution.
              <br />
              <br />
              Today, Flux operates as a remote-first company based in Nigeria, working with founders and businesses
              across Africa and global markets who are building products that matter.
            </p>
          </motion.div>
        </section>

        {/* MISSION / VISION */}
        <section className="mt-[26px] max-w-[1050px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <motion.div
              id="our-mission"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="border border-[#262626] bg-black/20 backdrop-blur-md px-6 lg:px-[35px] py-10"
            >
              <h2 className="font-barlow font-semibold text-[20px] lg:text-[24px] leading-[100%] text-white">
                Our Mission
              </h2>
              <p className="font-inter text-[15px] lg:text-[16px] leading-[180%] text-[#E6E6E6] mt-4">
                To design and build digital products that help founders, businesses, and teams turn meaningful ideas
                into scalable, user-centered, and high-performing digital solutions.
              </p>
              <p className="font-inter text-[15px] lg:text-[16px] leading-[180%] text-[#E6E6E6] mt-4">
                We exist to bridge the gap between product vision and real-world execution through design,
                engineering, and strategic collaboration.
              </p>
            </motion.div>

            <motion.div
              id="our-vision"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="border border-[#262626] bg-black/20 backdrop-blur-md px-6 lg:px-[35px] py-10"
            >
              <h2 className="font-barlow font-semibold text-[20px] lg:text-[24px] leading-[100%] text-white">
                Our Vision
              </h2>
              <p className="font-inter text-[15px] lg:text-[16px] leading-[180%] text-[#E6E6E6] mt-4">
                To become a leading product and engineering company emerging from Africa, known for building world-class
                digital products that compete globally and solve real problems at scale.
              </p>
              <p className="font-inter text-[15px] lg:text-[16px] leading-[180%] text-[#E6E6E6] mt-4">
                We aim to redefine how digital products are built by making deep collaboration, product thinking, and
                execution excellence the standard.
              </p>
            </motion.div>
          </div>
        </section>

        {/* VALUES */}
        <section id="our-values" className="mt-[26px] max-w-[1050px] mx-auto pb-[60px]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="border border-[#262626] bg-black/20 backdrop-blur-md px-6 lg:px-[35px] py-10"
          >
            <h2 className="font-barlow font-semibold text-[20px] lg:text-[24px] leading-[100%] text-white">
              Our Values
            </h2>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: 'Product Thinking First',
                  desc: 'We do not start with screens or code, we start with understanding the problem, the users, and the outcome. Every decision must serve the product.',
                },
                {
                  title: 'Embedded Partnership',
                  desc: 'We do not operate as external vendors. We embed into teams as designers, engineers, and strategic partners, staying accountable to outcomes not just deliverables.',
                },
                {
                  title: 'Excellence in Execution',
                  desc: 'Good ideas are not enough. We are committed to building products that are not only functional, but refined, scalable, and production-ready.',
                },
                {
                  title: 'Focus Over Volume',
                  desc: 'We intentionally work with a small number of clients at a time. Attention is a constraint and we protect it to ensure quality never drops.',
                },
                {
                  title: 'Clarity in Design and Engineering',
                  desc: 'We value simplicity, structure, and systems thinking. Whether in design or code, clarity always wins over complexity.',
                },
                {
                  title: 'Ownership and Accountability',
                  desc: 'We take responsibility for what we build. From concept to delivery, we treat every project as something we are fully accountable for.',
                },
              ].map((v, idx) => (
                <div
                  key={v.title}
                  className="rounded-lg border border-[#262626] bg-[#0f0f0f]/30 px-5 py-5"
                >
                  <p className="font-barlow font-semibold text-[16px] leading-[150%] text-white">
                    {idx + 1}. {v.title}
                  </p>
                  <p className="font-inter text-[14px] leading-[180%] text-[#E6E6E6] mt-3">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>


        <Team />  
      
      {/* Service Scroll Section */}
        <div className="w-full overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                viewport={{ once: false, amount: 0.3 }}
                className="ml-0 lg:ml-auto bg-black/70 backdrop-blur-md border border-[#3B82F6]/35 px-5 py-6 overflow-hidden">
                {/* CSS for continuous marquee */}
                <style>{`
                    @keyframes processServiceMarquee {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                `}</style>

                <div className="relative overflow-hidden">
                    {/* Gradient fade edges */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0b0b0b]/90 to-transparent" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0b0b0b]/90 to-transparent" />

                    <div className="whitespace-nowrap">
                        <motion.div
                            className="flex items-center gap-0"
                            style={{ width: 'max-content' }}
                            initial={false}
                            animate={false}
                        >
                            {/* We duplicate the list so animation can loop seamlessly */}
                            <div
                                className="flex items-center gap-0"
                                style={{ animation: 'processServiceMarquee 22s linear infinite' }}>
                                {[...services, ...services].map((label, i) => (
                                    <div key={`${label}-${i}`} className="flex items-center">
                                        {i !== 0 && (
                                            <span className="mx-5 w-[10px] h-[10px] rounded-full bg-[#3B82F6]/90 block" />
                                        )}
                                        <span className="font-barlow font-medium text-[18px] sm:text-[19px] leading-[100%] tracking-[0.2px] text-[#98989A]">
                                            {label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div> 

        <div className="relative flex flex-col justify-center items-center lg:px-[350px] py-[300px] gap-3.5"
          style={{
              backgroundImage: `url(${Squares}), url(${ContactImage})`,
              backgroundRepeat: 'repeat, no-repeat',
              backgroundPosition: 'top left, center',
              backgroundSize: '32px, cover',
              backgroundAttachment: 'fixed, fixed',
              backgroundBlendMode: 'normal',
              opacity: 1,
          }}>
          <div className="absolute inset-0 bg-black/40 z-0" />
          {/* Green tint overlay (ACFF24 with 80% opacity) */}
          <div className="absolute inset-0 z-0 mix-blend-multiply" style={{ backgroundColor: '#3B82F6', opacity: 0.8 }} />
          <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="absolute z-10 flex flex-col items-center text-center w-full max-w-[900px] p-3.5">
              <h2 className='font-barlow font-semibold text-[20px] lg:text-[24px] leading-[100%] text-white mt-[50px]'>
                  Every Service. One Standard.
              </h2>
              <p className='font-barlow font-normal text-[16px] lg:text-[20px] leading-[150%] -tracking-[0.6%] text-[#E6E6E6] mt-3.5'>
                  Whatever you're building, we bring design, engineering, and strategy together to deliver it properly. No silos. No handoffs. One team, fully committed to your product from start to finish.
              </p>
              <a href="/#contact">
                  <motion.button className='px-4 py-2 mt-[40px] rounded-lg font-barlow font-medium text-[13px] sm:text-[15px] leading-[150%] tracking-[0%] text-[#f2f2f2] cursor-pointer transition-all duration-300 ease-in-out'
                          style={{
                              background: 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)',
                              borderRadius: 0,
                          }}
                          whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                      Start Project
                  </motion.button>
              </a>
          </motion.div>
      </div>
      </section>
    </>
  );
}

