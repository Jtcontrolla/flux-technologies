import { motion } from 'framer-motion';
import Web1 from '../assets/Web_1.svg';
import Web2 from '../assets/Web_2.svg';
import Web3 from '../assets/Web_3.svg';
import Web4 from '../assets/Web_4.svg';
import Mob1 from '../assets/Mob_1.svg';
import Mob2 from '../assets/Mob_2.svg';
import Mob3 from '../assets/Mob_3.svg';
import Mob4 from '../assets/Mob_4.svg';
import Soft1 from '../assets/Soft_1.svg';
import Soft2 from '../assets/Soft_2.svg';
import Soft3 from '../assets/Soft_3.svg';
import Soft4 from '../assets/Soft_4.svg';

export default function Engineering () {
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
        <div id='ai-ml' className="flex flex-col lg:pt-[120px] border border-[#262626]">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[24px] leading-[100%] text-white  p-2.5 lg:px-[50px]">AI and Machine Learning Projects</h2>
                <p className="font-barlow font-normal text-[18px] leading-[150%] -tracking-[0.6%] text-white mt-3.5  p-2.5 lg:px-[50px]">
                    At Flux Creative Technologies, we bring AI and machine learning ideas to life through real-world projects. 
                    From robotics and automation to smart detection systems and cloud-integrated solutions, we create functional, innovative, 
                    and ready-to-deploy projects that solve real problems. Whether it’s building a robot, a drone, a smart car, 
                    or integrating AI features into your systems, we make your technology projects a reality. 
                </p>
                <p className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-[18px] 
                    leading-[100%] text-white mt-[50px] max-w-[350px] m-2.5 lg:mx-[50px]">
                    Our AI and ML projects include:
                </p>
            </motion.div>
            <motion.div 
                className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626] mt-[50px]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    Robotics & Automation
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Web1,
                    desc: 'Building robotic arms and automation systems'
                },
                {
                    image: Web2,
                    desc: 'Robot car projects with navigation and obstacle detection'
                },
                {
                    image: Web3,
                    desc: 'Drones for aerial monitoring and delivery solutions'
                },
                {
                    image: Web4,
                    desc: 'Automated feature detection systems'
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
                    Smart Detection & Monitoring
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Mob1,
                    desc: 'License plate detection and recognition systems'
                },
                {
                    image: Mob2,
                    desc: 'Motion and object detection projects'
                },
                {
                    image: Mob3,
                    desc: 'Security and monitoring solutions with automation'
                },
                {
                    image: Mob4,
                    desc: 'IoT-enabled sensor and detection systems'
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
                    Cloud & AI-Integrations
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Soft1,
                    desc: 'Cloud integration for project scalability'
                },
                {
                    image: Soft2,
                    desc: 'AI-powered project features (image recognition, predictive systems)'
                },
                {
                    image: Soft3,
                    desc: 'Real-time automation and data processing'
                },
                {
                    image: Soft4,
                    desc: 'Smart system integration for enterprises and startups'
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
                className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626] mt-[50px]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    Custom Technology Solutions
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Web1,
                    desc: 'End-to-end project development from concept to deployment'
                },
                {
                    image: Web2,
                    desc: 'Custom applications integrating hardware and software'
                },
                {
                    image: Web3,
                    desc: 'Smart project prototypes for testing and implementation'
                },
                {
                    image: Web4,
                    desc: 'Innovative projects tailored to business needs'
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