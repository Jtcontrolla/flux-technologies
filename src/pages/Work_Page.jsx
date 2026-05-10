import React from 'react';
import { Helmet } from 'react-helmet-async'
import { useEffect } from 'react';
import { motion } from 'framer-motion';

import ServiceImage from '../assets/service_image - Copy.png';
import Squares from '../assets/Squares.png';
import ContactImage from '../assets/contact-image - Copy.png';
import Logo from '../assets/flux_small_logo.svg';
import Campus from '../assets/MCampus.png';
import NurtureHope from '../assets/NurtureHope.png';
import ITnext from '../assets/ITNext.png';
import Atypical from '../assets/Atypical.png';
import Travel from '../assets/Travel.png';
import Gmail from '../assets/Gmail.png';
import WhatsApp from '../assets/WapImage.jpg';

const ProjectCard = ({ title, image, company, website, description }) => {
  return (
    <div className="project-card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="card-content">
        <img src={image} alt={company} className="card-image" />
        <div className="card-info">
          <div className="card-details">
            <h4 className="company-name">{company}</h4>
            <div className="website-badge">
              <span>{website}</span>
            </div>
          </div>
          <button className="arrow-button" aria-label="View project">
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M8.87344 25.1266C9.37136 25.6245 10.1786 25.6245 10.6766 25.1266L22.95 12.8531V22.525C22.95 23.2292 23.5208 23.8 24.225 23.8C24.9292 23.8 25.5 23.2292 25.5 22.525V9.775C25.5 9.07084 24.9292 8.5 24.225 8.5H11.475C10.7708 8.5 10.2 9.07084 10.2 9.775C10.2 10.4792 10.7708 11.05 11.475 11.05H21.1469L8.87344 23.3234C8.37552 23.8214 8.37552 24.6286 8.87344 25.1266Z" fill="#3B82F6"/>
            </svg>
          </button>
        </div>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
};

const WorkPage = () => {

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


  const projects = [
    {
      title: "E-Commerce Mobile App for Market Campus",
      image: Campus,
      company: "The CampusMarket",
      website: "https://app.studentsmarket.com.ng/",
      description: "We developed a visually stunning and user-friendly e-commerce mobile app for Market campus, a renowned marketplace. The platform featured seamless product browsing, secure payment integration, and personalized recommendations, resulting in increased online sales and customer satisfaction."
    },
    {
      title: "Charity Website for NurtureHope Foundation",
      image: NurtureHope,
      company: "NurtureHope Foundation",
      website: "https://www.nurturehope.com",
      description: "NurtureHope partnered with us to design a modern, user-friendly website that strengthened their online presence and improved how they connect with their community. The platform features clear navigation, a warm visual identity, and easy access to their programs and resources, helping them communicate their mission more effectively and engage supporters with ease."
    },
    {
      title: "IT Service and support website for ITNext",
      image: ITnext,
      company: "ITNext",
      website: "htttps:/www.ITNext.com",
      description: "Flux Creative Technologies built the IT Service & Support website for ITNext. We delivered a digital solution to showcase their expertise in IT repairs, solutions, and computer parts sales. Let us bring your business online."
    },
    {
      title: "Fashion Streetwear E-Commerce Mobile App Design & Development",
      image: Atypical,
      company: "Atypical",
      website: "htttps:/www.atypical.com",
      description: "We crafted a stylish Fashion Streetwear E-Commerce Mobile App for Atypical. Our design and development brought a seamless shopping experience, blending sleek UI with smooth UX, so users can shop the latest streetwear trends on-the-go."
    },
    {
      title: "Website & App for TravelPride",
      image: Travel,
      company: "TravelPride",
      website: "htttps:/www.travelpride.com",
      description: "As Flux Creative Technologies, we partnered with TravelPride to design and develop their website and mobile app. Our team handled full UX/UI design, frontend and backend development, and ensured an intuitive, responsive, and visually engaging experience for their users. This project demonstrates our ability to deliver end-to-end digital solutions that combine functionality, design, and user experience."
    },
    {
      title: "Mobile App for Fitness Tracking",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/4c48189d2923e0162180e8620d314aa07bf22f72?width=1396",
      company: "FitLife Tracker",
      website: "htttps:/www.fitlifetracker.com",
      description: "FitLife Tracker approached us to develop a mobile app that tracked fitness activities and provided personalized workout plans. The app included features such as activity tracking, progress monitoring, and social sharing, empowering users to lead healthier lifestyles."
    },
    {
      title: "Custom Software for Supply Chain Management",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/e80b9bfbdef036d660ec97e3c75ba890394adc8c?width=1396",
      company: "Global Logistics Solutions",
      website: "htttps:/www.globallogisticssolutions.com",
      description: "Global Logistics Solutions required a custom software solution to streamline their supply chain operations. We developed a scalable system that optimized inventory management, automated order processing, and enhanced logistics tracking, resulting in improved efficiency and reduced costs."
    },
    {
      title: "Educational Platform for Online Learning",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/09d47406f7bc455f5f050edbc74bff5ec2f82e26?width=1396",
      company: "EduConnect",
      website: "htttps:/www.educonnect.com",
      description: "EduConnect sought an educational platform to facilitate online learning. We developed an interactive platform with virtual classrooms, multimedia content, and student progress tracking, providing a seamless and engaging learning experience for students of all ages."
    }
  ];
    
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
    <section id='work' className='bg-[#191919] px-6 lg:px-[81px] pt-4 lg:pt-[105px]'>
      <div className="max-w-[1920px] mx-auto border-b border-r border-l border-[#262626]">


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
                  Work We're Proud Of.
              </h1>
  
              <p className="font-inter" style={{ marginTop: 18, fontSize: 14, color: SUBLINE_TEXT, maxWidth: 600, lineHeight: 1.8 }}>
                  Every project here started with a founder or business that had an idea and needed the right team to bring it to life. This is what we built together.
              </p>
  
              <div style={{ height: 1, background: DIVIDER, width: '100%', marginTop: 26 }} />
              </motion.div>
          </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}>
          <h2 className="font-barlow font-semibold text-5xl leading-[100%] text-white p-2.5 lg:px-[50px]">At Flux</h2>
          <p className="font-barlow font-normal text-lg leading-[150%] -tracking-[0.6%] text-white mt-3.5 p-2.5 lg:px-[50px]">
            We have had the privilege of working with a diverse range of clients and delivering exceptional digital products that drive success.
          </p>
          <p className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-[22px] 
            leading-[100%] text-white mt-[50px] max-w-[300px] m-2.5 lg:mx-[50px]">
            Here are some examples of our notable works:
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <React.Fragment key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}>
                <ProjectCard {...project} />
              </motion.div>
              {index % 2 === 0 && index < projects.length - 1 && (
                <div className="card-divider" />
              )}
            </React.Fragment>
          ))}
        </div>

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
      </div>
    </section>
    </>
  );
};

export default WorkPage;

