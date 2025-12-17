import { useEffect } from 'react';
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

export default function ServicePage() {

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
        <section id='services' className='bg-[#191919] px-6 lg:px-[81px] pt-4 lg:pt-[105px]'>
            
            <div className='message-us'>
                <a href="mailto:fluxcreativetech.com">
                    <img src={Gmail} alt="Gmail"  className='w-[50px] ' id='Gm'/>
                </a>
                <br />
                <a href="https://wa.me/message/VDO2BO6HJHOTC1" target="_blank" rel="noopener noreferrer">
                <img src={WhatsApp} alt="WhatsApp" className='w-[50px]' id='wap'/>
                </a>  
            </div>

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
                    {/* Green tint overlay (ACFF24 with 80% opacity) */}
                    <div className="absolute inset-0 z-0 mix-blend-multiply" style={{ backgroundColor: '#3B82F6', opacity: 0.8 }} />
                    <motion.div 
                        className='absolute z-10 text-center'
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: false, amount: 0.2 }}>
                        <h2 className='font-barlow font-semibold text-3xl lg:text-5xl leading-[100%] text-white'>
                            Our Services
                        </h2>
                        <p className='font-barlow font-normal text-lg leading-6 -tracking-[0.6%] text-[#E6E6E6] mt-4'>
                            Transform your brand with our innovative digital solutions that captivate and engage your audience.
                        </p>
                    </motion.div>
                </div>
            </div>
            <Design />
            <Engineering />
            <Project_Management />
            <IT_Infrastructure />
            <AI_ML />
            <Tech_Consulting />
            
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
        </section>
    )
}