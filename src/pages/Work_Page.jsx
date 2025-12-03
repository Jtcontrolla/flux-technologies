import React from 'react';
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
    <section id='work' className='bg-[#191919] px-6 lg:px-[81px] pt-4 lg:pt-[105px]'>
      <div className="max-w-[1920px] mx-auto border-b border-r border-l border-[#262626]">
 
        <div className='border-b border-r border-l border-[#262626]'>
          {/* Header Section with Parallax Background */}
          <div
            className="relative flex flex-col justify-center items-center px-2.5 lg:px-[300px] py-[120px] gap-3.5"
            style={{
              backgroundImage: `url(${Squares}), url(${ServiceImage})`,
              backgroundRepeat: 'repeat, no-repeat',
              backgroundPosition: 'top left, center',
              backgroundSize: '32px, cover',
              backgroundAttachment: 'fixed, fixed',
              backgroundBlendMode: 'normal',
              opacity: 1,
            }}>
            <div className="absolute inset-0 bg-black/40 z-0" />
            <div className="absolute inset-0 z-0 mix-blend-multiply" style={{ backgroundColor: '#3B82F6', opacity: 0.8 }} />
            <motion.div 
              className='absolute z-10 text-center'
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: false, amount: 0.2 }}>
              <h2 className='font-barlow font-semibold text-3xl lg:text-5xl leading-[100%] text-white'>
                Our Work
              </h2>
              <p className='font-barlow font-normal text-lg leading-6 -tracking-[0.6%] text-[#E6E6E6] mt-4'>
                Discover a portfolio of visually stunning and strategically crafted digital projects that showcase our creativity and expertise.
              </p>
            </motion.div>
          </div>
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
          <div className="absolute inset-0 z-0 mix-blend-multiply" style={{ backgroundColor: '#3B82F6', opacity: 0.8 }} />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="absolute z-10 flex flex-col items-center text-center w-full max-w-[900px] p-3.5">
            <img src={Logo} alt="Flux Logo" />
            <h2 className='font-barlow font-semibold text-3xl lg:text-[38px] leading-[100%] text-white mt-[50px]'>
              Let us Bring your Ideas to Life in the Digital World.
            </h2>
            <p className='font-barlow font-normal text-[14px] lg:text-lg leading-[150%] -tracking-[0.6%] text-[#E6E6E6] mt-3.5'>
              No matter which services you choose, we are committed to delivering exceptional results that exceed your expectations. 
              Our multidisciplinary team works closely together to ensure seamless collaboration and a unified vision for your digital product.
            </p>
            <a href="/#contact">
              <motion.button className='bg-[#3B82F6] border-[1.12px] border-[#3B82F6] rounded-[15px] px-[34px] py-[18px] mt-[50px]
                      font-archivo font-medium text-lg leading-[150%] text-[#1A1A1A] cursor-pointer transition-all
                      ease-in-out duration-100'
                      whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                Start Project
              </motion.button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WorkPage;
