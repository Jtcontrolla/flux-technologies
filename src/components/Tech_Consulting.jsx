import { motion } from 'framer-motion';
import UX1 from '../assets/UX_1.svg';
import UX2 from '../assets/UX_2.svg';
import UX3 from '../assets/UX_3.svg';
import UX4 from '../assets/UX_4.svg';
import UI1 from '../assets/UI_1.svg';
import UI2 from '../assets/UI_2.svg';
import UI3 from '../assets/UI_3.svg';
import UI4 from '../assets/UI_4.svg';
import Brand1 from '../assets/Brand_1.svg';
import Brand2 from '../assets/Brand_2.svg';
import Brand3 from '../assets/Brand_3.svg';
import Brand4 from '../assets/Brand_4.svg';

export default function Design () {
    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.2,
                duration: 0.6,
                ease: "easeOut"
            }
        }),
    };

    return (
        <div id='tech-consulting' className="flex flex-col lg:pt-[120px] border border-[#262626]">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[24px] leading-[100%] text-white  p-2.5 lg:px-[50px]">Tech Consulting Services</h2>
                <p className="font-barlow font-normal text-[18px] leading-[150%] -tracking-[0.6%] text-white mt-3.5  p-2.5 lg:px-[50px]">
                    At Flux Creative Technologies, we help businesses make smarter technology decisions. 
                    Our consulting services focus on understanding your challenges, identifying opportunities, 
                    and providing actionable solutions to drive growth and efficiency. Whether it’s selecting the right tools, 
                    optimizing workflows, integrating systems, or planning for future tech adoption, 
                    we guide you from strategy to implementation. 
                </p>
                <p className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-[18px] 
                    leading-[100%] text-white mt-[50px] max-w-[300px] m-2.5 lg:mx-[50px]">
                    Our consulting services include:
                </p>
            </motion.div>
            <motion.div className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626] mt-[50px]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    Strategy & Planning
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: UX1,
                    desc: 'Technology roadmap creation and digital transformation planning'
                },
                {
                    image: UX2,
                    desc: 'IT infrastructure assessment and optimization'
                },
                {
                    image: UX3,
                    desc: 'Cloud adoption and system integration planning'
                },
                {
                    image: UX4,
                    desc: 'Project feasibility and risk analysis'
                }].map((card, i) => (
                    <motion.div
                        key={card.desc}
                        className='flex flex-col p-2.5 lg:p-[25px] border border-[#262626]'
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.2 }}
                        custom={i}
                        variants={cardVariants}>
                        <div className='flex flex-col gap-y-5'>
                            <img src={card.image} alt={`${card.desc} Icon`} width={88} />
                            <p className='font-barlow font-medium text-[18px] leading-[150%] -tracking-[0.6%] text-[#E6E6E6]'>
                                {card.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
            <motion.div className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    System & Process Optimization
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: UI1,
                    desc: 'Workflow and process automation recommendations'
                },
                {
                    image: UI2,
                    desc: 'System audits and performance analysis'
                },
                {
                    image: UI3,
                    desc: 'Cost-effective technology solutions for scaling'
                },
                {
                    image: UI4,
                    desc: 'Integration of existing tools and platforms'
                }].map((card, i) => (
                    <motion.div
                        key={card.desc}
                        className='flex flex-col p-2.5 lg:p-[25px] border border-[#262626]'
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.2 }}
                        custom={i}
                        variants={cardVariants}>
                        <div className='flex flex-col gap-y-5'>
                            <img src={card.image} alt={`${card.desc} Icon`} width={88} />
                            <p className='font-barlow font-medium text-[18px] leading-[150%] -tracking-[0.6%] text-[#E6E6E6]'>
                                {card.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
            <motion.div className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626]">
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]"
                    initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                    Innovation & Emerging Technologies
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Brand1,
                    desc: 'Guidance on AI, machine learning, and automation adoption'
                },
                {
                    image: Brand2,
                    desc: 'IoT and robotics project consultation'
                },
                {
                    image: Brand3,
                    desc: 'Smart system and device integration strategies'
                },
                {
                    image: Brand4,
                    desc: 'Feasibility planning for advanced technology projects'
                }].map((card, i) => (
                    <motion.div
                        key={card.desc}
                        className='flex flex-col p-2.5 lg:p-[25px] border border-[#262626]'
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.2 }}
                        custom={i}
                        variants={cardVariants}>
                        <div className='flex flex-col gap-y-5'>
                            <img src={card.image} alt={`${card.desc} Icon`} width={88} />
                            <p className='font-barlow font-medium text-[18px] leading-[150%] -tracking-[0.6%] text-[#E6E6E6]'>
                                {card.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
            <motion.div className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    Implementation Support
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: UI1,
                    desc: 'Vendor selection and technology evaluation'
                },
                {
                    image: UI2,
                    desc: 'Project oversight and solution deployment support'
                },
                {
                    image: UI3,
                    desc: 'Guidance for staff training and onboarding'
                },
                {
                    image: UI4,
                    desc: 'Continuous improvement and monitoring strategies'
                }].map((card, i) => (
                    <motion.div
                        key={card.desc}
                        className='flex flex-col p-2.5 lg:p-[25px] border border-[#262626]'
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.2 }}
                        custom={i}
                        variants={cardVariants}>
                        <div className='flex flex-col gap-y-5'>
                            <img src={card.image} alt={`${card.desc} Icon`} width={88} />
                            <p className='font-barlow font-medium text-[18px] leading-[150%] -tracking-[0.6%] text-[#E6E6E6]'>
                                {card.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}