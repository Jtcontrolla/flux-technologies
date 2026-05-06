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


                <div className="mt-[90px] z-10 flex flex-col items-center">
                    <p className="font-barlow font-normal text-[12px] sm:text-[13px] leading-[100%] tracking-[0.5px] text-[#98989A] text-center">
                        EST . 2025 . LAGOS . <span className="ml-10">REMOTE</span>
                    </p>
                </div>    


                {/* Main Text */}
                <div className="mt-[10px] z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="font-barlow font-semibold text-3xl lg:text-[48px] leading-[100%] tracking-[0] text-center 
                            bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent w-full max-w-[850px] xl:max-w-[960px]">
                        BUILT IN AFRICA<span className="text-white"> - BUILT FOR THE WORLD.</span>
                    </motion.h1>
                </div>

                {/* Subtext */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="mt-5 z-10">
                    <p className="font-barlow font-normal text-xl lg:text-[20px] leading-[100%] tracking-[0] text-center text-white w-full max-w-[550px] xl:max-w-[790px]">
                        We design and build digital products that help African founders and businesses compete and win globally.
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
                    className="mt-5 flex flex-wrap items-center justify-center 
                        gap-1.5 font-barlow font-normal text-[#98989A] z-10">
                    <motion.div
                        variants={tagVariants}
                        custom={0}
                        className="font-barlow font-normal text-[15px] leading-[100%] tracking-[0] text-[#98989A]">
                        For
                    </motion.div><span className="block">,</span>

                    <motion.div
                        variants={tagVariants}
                        custom={1}
                        className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-white transition-all duration-300 ease-in-out">
                        Founders
                    </motion.div><span>,</span>

                    <motion.div
                        variants={tagVariants}
                        custom={2}
                        className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-white transition-all duration-300 ease-in-out">
                        Businesses
                    </motion.div><span className="block">,</span>

                    <motion.div
                        variants={tagVariants}
                        custom={3}
                        className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-white transition-all duration-300 ease-in-out">
                        Creators
                    </motion.div>

                    <motion.div
                        variants={tagVariants}
                        custom={4}
                        className="font-barlow font-normal text-[15px] leading-[100%] tracking-[0] text-[#98989A]">
                        and
                    </motion.div>

                    <motion.div
                        variants={tagVariants}
                        custom={5}
                        className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-white transition-all duration-300 ease-in-out">
                        Changemakers
                    </motion.div>
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="mt-[50px] mb-15 flex flex-row flex-wrap justify-center items-center gap-[13px] z-10">
                    <div>
                        <a href="/work">
                            <motion.button className="rounded-[7px] border border-[#333333] py-3 px-4 
                                bg-[#242424]/20 backdrop-blur-md 
                                font-barlow font-medium text-[13px] sm:text-[15px] leading-[100%] tracking-[0] text-white 
                                cursor-pointer transition-all duration-300 ease-in-out"
                                whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                VIEW OUR WORK
                            </motion.button>
                        </a>
                    </div>
                    <div>
                        <a href="#contact">
                            <motion.button className="rounded-[7px] border border-[#3B82F6] py-2 px-4 
                                bg-[#3B82F6] hover:bg-[#2563EB] font-barlow font-medium hover:font-semibold text-[13px] sm:text-[15px] 
                                leading-[150%] tracking-[0] text-[#f0efef] cursor-pointer transition-all duration-300 ease-in-out"
                                whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                START A PROJECT
                            </motion.button>
                        </a>
                    </div>
                    {/* <div>
                        <a href="https://flux-campus.vercel.app/" target="_blank">
                            <motion.button className="rounded-[10px] border border-[#333333] py-[12px] px-5 
                                bg-[#242424]/20 backdrop-blur-md 
                                font-barlow font-medium text-[15px] leading-[100%] tracking-[0] text-white 
                                cursor-pointer transition-all duration-300 ease-in-out"
                                whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                LEARN FROM US
                            </motion.button>
                        </a>
                    </div> */}
                </motion.div>

            </div>

            {/* Trusted Section */}
                <div className="w-full">
                    
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                            viewport={{ once: false, amount: 0.3 }}
                            className="ml-0 lg:ml-auto bg-[#262626]/40 backdrop-blur-md border border-[#333333] px-4 py-4"
                        >
                            <p className="font-barlow font-medium text-[12px] sm:text-[13px] leading-[100%] tracking-[0.4px] text-[#98989A]">
                                Trusted by teams across
                            </p>
                            <p className="mt-2 font-barlow font-semibold text-[16px] sm:text-[18px] leading-[100%] tracking-[0] text-white">
                                52 projects · 19 clients · We've shipped in 4 countries . 4 states in Nigeria (Lagos, Abuja, PortHarcourt, Delta)
                            </p>
                            <div className="mt-3 h-[1px] w-[90%] bg-[#333333]" />
                            <p className="mt-3 font-inter font-normal text-[12px] sm:text-[13px] leading-[140%] tracking-[0] text-[#cfcfd1]">
                                Small, focused engagements. Clear deliverables.
                            </p>
                        </motion.div>
                    
                </div>
        </section>
    )
}