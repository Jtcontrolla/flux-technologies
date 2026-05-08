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
        <div id='it-infrastructure' className="flex flex-col lg:pt-[120px] border border-[#262626]">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[24px] leading-[100%] text-white  p-2.5 lg:px-[50px]">IT Infrastructure</h2>
                <p className="font-barlow font-normal text-[18px] leading-[150%] -tracking-[0.6%] text-white mt-3.5  p-2.5 lg:px-[50px]">
                    At Flux Creative Technologies, our IT infrastructure team ensures your systems run smoothly, securely, and efficiently. 
                    We focus on building robust and scalable networks, managing servers and cloud environments, 
                    and providing enterprise-grade solutions that support your business operations. 
                    Great infrastructure is not just about hardware or software—it’s about creating reliable systems that empower your organization. 
                </p>
                <p className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-[18px] 
                    leading-[100%] text-white mt-[50px] max-w-[431px] m-2.5 lg:mx-[50px]">
                    Our IT infrastructure services include:
                </p>
            </motion.div>
            <motion.div 
                className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626] mt-[50px]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    Networking & Connectivity
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Project1,
                    desc: 'Network Architecture Design and Optimization'
                },
                {
                    image: Project2,
                    desc: 'Secure VPN and Remote Access Setup'
                },
                {
                    image: Project3,
                    desc: 'Wireless Network Deployment and Management'
                },
                {
                    image: Project4,
                    desc: 'Network Monitoring and Performance Tuning'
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
                    Servers & Cloud Management
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Agile1,
                    desc: 'Server Installation, Configuration, and Maintenance'
                },
                {
                    image: Agile2,
                    desc: 'Cloud Solutions and Migration (AWS, Azure, GCP)'
                },
                {
                    image: Agile3,
                    desc: 'Virtualization (VMware, Hyper-V)'
                },
                {
                    image: Agile4,
                    desc: 'Backup, Disaster Recovery, and Redundancy Solutions'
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
                    Security & Compliance
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image:QA1,
                    desc: 'Firewall and Endpoint Security Implementation'
                },
                {
                    image:QA2,
                    desc: 'Data Encryption and Secure Communication'
                },
                {
                    image:QA3,
                    desc: 'Security Audits and Vulnerability Assessment'
                },
                {
                    image:QA4,
                    desc: 'Compliance with Industry Standards (ISO, GDPR, etc.)'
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
                    Support & Monitoring
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Agile1,
                    desc: '24/7 IT Helpdesk and Support'
                },
                {
                    image: Agile2,
                    desc: 'System Performance Monitoring'
                },
                {
                    image: Agile3,
                    desc: 'Patch Management and Updates'
                },
                {
                    image: Agile4,
                    desc: 'Proactive Troubleshooting and Issue Resolution'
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