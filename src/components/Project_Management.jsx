import { motion } from 'framer-motion';
import Project1 from '../assets/Project_1.svg';
import Project2 from '../assets/Project_2.svg';
import Project3 from '../assets/Project_3.svg';
import Project4 from '../assets/Project_4.svg';
import Agile1 from '../assets/Agile_1.svg';
import Agile2 from '../assets/Agile_2.svg';
import Agile3 from '../assets/Agile_3.svg';
import Agile4 from '../assets/Agile_4.svg';
import QA1 from '../assets/QA_1.svg';
import QA2 from '../assets/QA_2.svg';
import QA3 from '../assets/QA_3.svg';
import QA4 from '../assets/QA_4.svg';

export default function Project_Management () {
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
        <div id='project' className="flex flex-col lg:pt-[120px] border border-[#262626]">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[24px] leading-[100%] text-white  p-2.5 lg:px-[50px]">Project Management</h2>
                <p className="font-barlow font-normal text-[18px] leading-[150%] -tracking-[0.6%] text-white mt-3.5  p-2.5 lg:px-[50px]">
                    Our experienced project management team ensures that your projects are delivered on time, within budget, 
                    and according to your specifications. We follow industry-standard methodologies and employ effective 
                    communication and collaboration tools to keep you informed throughout the development process. 
                </p>
                <p className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-[18px] 
                    leading-[100%] text-white mt-[50px] max-w-[431px] m-2.5 lg:mx-[50px]">
                    Our project management services include:
                </p>
            </motion.div>
            <motion.div 
                className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626] mt-[50px]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    Project Planning and Scoping
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Project1,
                    desc: 'Requirements Gathering and Analysis'
                },
                {
                    image: Project2,
                    desc: 'Project Roadmap and Timeline Development'
                },
                {
                    image: Project3,
                    desc: 'Resource Allocation and Task Assignment'
                },
                {
                    image: Project4,
                    desc: 'Risk Assessment and Mitigation Strategies'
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
            <motion.div 
                className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    Agile Development
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Agile1,
                    desc: 'Iterative Development and Sprints'
                },
                {
                    image: Agile2,
                    desc: 'Scrum or Kanban Methodology Implementation'
                },
                {
                    image: Agile3,
                    desc: 'Regular Progress Updates and Demos'
                },
                {
                    image: Agile4,
                    desc: 'Continuous Improvement and Feedback Incorporation'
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
            <motion.div 
                className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    Quality Assurance and Testing
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image:QA1,
                    desc: 'Test Planning and Execution'
                },
                {
                    image:QA2,
                    desc: 'Functional and Usability Testing'
                },
                {
                    image:QA3,
                    desc: 'Performance and Security Testing'
                },
                {
                    image:QA4,
                    desc: 'Bug Tracking and Issue Resolution'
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