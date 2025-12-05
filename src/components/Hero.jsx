import { motion } from 'framer-motion';
import { useRef } from 'react';
import AbstractDesign from '../assets/Abstract.svg';
import Squares from '../assets/Squares.png';
import Gmail from '../assets/Gmail.png';
import WhatsApp from '../assets/WapImage.jpg';

const tagVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.15,
            duration: 0.2,
            ease: 'easeOut'
        }
    })
};

export default function Hero() {
    const ref = useRef(null);

    return (
        <section id="home" className="bg-[#191919] px-6 pt-4 lg:px-[81px] lg:pt-[105px]">

        <div className='message-us'>
            <a href="mailto:fluxcreativetech.com">
                <img src={Gmail} alt="Gmail"  className='w-[50px] ' id='Gm'/>
            </a>
            <br />
            <a href="https://wa.me/message/VDO2BO6HJHOTC1" target="_blank" rel="noopener noreferrer">
            <img src={WhatsApp} alt="WhatsApp" className='w-[50px]' id='wap'/>
            </a>  
        </div>

            <div
                ref={ref}
                className="relative flex flex-col justify-center items-center border-b border-r border-l border-[#262626] px-2.5"
                style={{
                    backgroundImage: `url(${Squares})`,
                    backgroundRepeat: 'repeat',
                    backgroundPosition: 'top left',
                    backgroundSize: '32px',
                    backgroundBlendMode: 'normal',
                    opacity: '1'
                }}>
                <div className="absolute inset-0 bg-black/40 z-0" />
                {/* Static Abstract Design */}
                <img
                    src={AbstractDesign}
                    alt="abstract design"
                    className="absolute lg:top-[600px] xl:top-[480px] left-1/2 -translate-x-1/2 opacity-60 pointer-events-none select-none z-0" />

                {/* Main Text */}
                <div className="mt-[100px] z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="font-barlow font-semibold text-5xl lg:text-[58px] leading-[100%] tracking-[0] text-center 
                            bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent w-full max-w-[850px] xl:max-w-[1160px]">
                        Flux Creative Technologies <span className="text-white"> - Reimagining Digital. One Pixel at a Time.</span>
                    </motion.h1>
                </div>

                {/* Subtext */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="mt-5 z-10">
                    <p className="font-barlow font-normal text-xl lg:text-2xl leading-[100%] tracking-[0] text-center text-white w-full max-w-[650px] xl:max-w-[990px]">
                        At Flux Creative Technologies, we blend design, code, and strategy to craft bold digital experiences that move with the world.
                        We deliver innovative software development services and custom digital solutions that help businesses streamline operations,
                        enhance user experiences, and drive sustainable growth. Partner with us for agile development, seamless integration,
                        and world-class support.
                    </p>
                </motion.div>

                {/* Catch Phrase */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="mt-5 z-10">
                    <p className="font-barlow font-bold text-xl lg:text-2xl leading-[100%] tracking-[0] text-center text-[#3B82F6]">
                        Agile. Scalable. Always evolving.
                    </p>
                </motion.div>

                {/* Extra Info */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                    className="mt-5 flex flex-col lg:flex-row items-center rounded-xl border border-[#262626] 
                        py-6 px-10 gap-1.5 bg-[#242424]/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] backdrop-blur-md font-barlow font-normal text-[#98989A] z-10">
                    <motion.div
                        variants={tagVariants}
                        custom={0}
                        className="font-barlow font-normal text-[22px] leading-[100%] tracking-[0] text-[#98989A]">
                        For
                    </motion.div><span className="hidden lg:block">,</span>

                    <motion.div
                        variants={tagVariants}
                        custom={1}
                        className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-white transition-all duration-300 ease-in-out">
                        Startups
                    </motion.div><span className="hidden lg:block">,</span>

                    <motion.div
                        variants={tagVariants}
                        custom={2}
                        className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-white transition-all duration-300 ease-in-out">
                        Enterprise Leaders
                    </motion.div><span className="hidden lg:block">,</span>

                    <motion.div
                        variants={tagVariants}
                        custom={3}
                        className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-white transition-all duration-300 ease-in-out">
                        Media & Publishers
                    </motion.div>

                    <motion.div
                        variants={tagVariants}
                        custom={4}
                        className="font-barlow font-normal text-[22px] leading-[100%] tracking-[0] text-[#98989A]">
                        and
                    </motion.div>

                    <motion.div
                        variants={tagVariants}
                        custom={5}
                        className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-white transition-all duration-300 ease-in-out">
                        Social Good
                    </motion.div>
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="mt-[50px] mb-5 flex flex-col lg:flex-row items-center gap-[13px] z-10">
                    <div>
                        <a href="/work">
                            <motion.button className="rounded-[10px] border border-[#333333] py-[18px] px-7 
                                bg-[#242424]/20 backdrop-blur-md 
                                font-barlow font-medium text-lg leading-[100%] tracking-[0] text-white 
                                cursor-pointer transition-all duration-300 ease-in-out"
                                whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                Our Work
                            </motion.button>
                        </a>
                    </div>
                    <div>
                        <a href="#contact">
                            <motion.button className="rounded-lg border border-[#3B82F6] py-4 px-6 
                                bg-[#3B82F6] hover:bg-[#2563EB] font-barlow font-medium hover:font-semibold text-lg 
                                leading-[150%] tracking-[0] text-[#262626] cursor-pointer transition-all duration-300 ease-in-out"
                                whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                Contact Us
                            </motion.button>
                        </a>
                    </div>
                    <div>
                        <a href="https://flux-campus.vercel.app/" target="_blank">
                            <motion.button className="rounded-[10px] border border-[#333333] py-[18px] px-7 
                                bg-[#242424]/20 backdrop-blur-md 
                                font-barlow font-medium text-lg leading-[100%] tracking-[0] text-white 
                                cursor-pointer transition-all duration-300 ease-in-out"
                                whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                Visit Flux Campus
                            </motion.button>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}