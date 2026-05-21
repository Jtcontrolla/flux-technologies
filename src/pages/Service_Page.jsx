import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion';
import ServiceImage from '../assets/service_image - Copy.png';

import Squares from '../assets/Squares.png';
import Design from '../components/Design';
import Engineering from '../components/Engineering';
import Project_Management from '../components/Project_Management';
import IT_Infrastructure from '../components/IT_Infrastructure';
import AI_ML from '../components/AI_ML';
import Tech_Consulting from '../components/Tech_Consulting';
import Logo from '../assets/flux_small_logo.svg';
import ContactImage from '../assets/contact-image - Copy.png';
import Gmail from '../assets/Gmail.png';
import WhatsApp from '../assets/WapImage.jpg';
import NewsletterBand from '../components/NewsletterBand';

export default function ServicePage() {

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

    const DIVIDER = 'rgba(255,255,255,0.10)';
    const SUBLINE_TEXT = 'rgba(255,255,255,0.60)';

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
  <title>Our Services | Flux Creative Technologies — Design, Engineering & More</title>
  <meta name="description" content="Flux Creative Technologies offers UI/UX design, web and mobile app development, software engineering, IT infrastructure, AI and machine learning, project management, and tech consulting — all under one roof in Lagos, Nigeria." />
  <meta name="keywords" content="
    Flux Creative Technologies services,
    UI UX design services Lagos,
    web development services Nigeria,
    mobile app development services Lagos,
    software engineering Nigeria,
    IT infrastructure Lagos,
    AI machine learning Nigeria,
    tech consulting Lagos,
    project management Nigeria,
    digital product design Africa,
    product design services Lagos,
    branding design Nigeria,
    cloud solutions Nigeria,
    enterprise software Lagos,
    custom software development Nigeria,
    app design and development Lagos,
    website redesign Nigeria,
    e-commerce development Lagos,
    React development Nigeria,
    full stack development Lagos,
    startup tech services Africa,
    digital transformation services Nigeria,
    technology consulting Lagos,
    software solutions Nigeria,
    African software company
  " />
  <meta property="og:title" content="Our Services | Flux Creative Technologies" />
  <meta property="og:description" content="Design, engineering, IT infrastructure, AI, project management and consulting — everything your product needs under one roof." />
  <meta property="og:url" content="https://fluxcreativetech.com/services" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Services | Flux Creative Technologies" />
  <meta name="twitter:description" content="Everything your digital product needs — under one roof." />
  <meta name="twitter:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="robots" content="index, follow" />
  <meta name="author" content="Flux Creative Technologies" />
  <link rel="canonical" href="https://fluxcreativetech.com/services" />
</Helmet>
            <section id='services' className='bg-[#191919] px-6 lg:px-[81px] pt-4 lg:pt-[105px]'>
            

            
            <div className='message-us'>
                <a href="mailto:info@fluxcreativetech.com">
                    <img src={Gmail} alt="Gmail"  className='w-[35px] ' id='Gm'/>
                </a>
                <br />
                <a href="https://wa.me/message/VDO2BO6HJHOTC1" target="_blank" rel="noopener noreferrer">
                <img src={WhatsApp} alt="WhatsApp" className='w-[35px]' id='wap'/>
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
                    Everything Your Product Needs. Under One Roof.
                </h1>
    
                <p className="font-inter" style={{ marginTop: 18, fontSize: 14, color: SUBLINE_TEXT, maxWidth: 600, lineHeight: 1.8 }}>
                   From the first sketch to the final deployment, we handle design, engineering, project management, infrastructure, AI, and consulting. No outsourcing. No gaps. Just one focused team delivering the full picture.
                </p>
    
                <div style={{ height: 1, background: DIVIDER, width: '100%', marginTop: 26 }} />
                </motion.div>
            </div>
            <Design />
            <Engineering />
            <Project_Management />
            <IT_Infrastructure />
            <AI_ML />
            <Tech_Consulting />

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
    )
}
