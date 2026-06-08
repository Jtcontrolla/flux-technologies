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
        <div id='engineering' className="flex flex-col lg:pt-[120px] border border-[#262626]">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[24px] leading-[100%] text-white  p-2.5 lg:px-[50px]">Engineering</h2>
                <p className="font-barlow font-normal text-[18px] leading-[150%] -tracking-[0.6%] text-white mt-3.5  p-2.5 lg:px-[50px]">
                    Our engineering team combines technical expertise with a passion for innovation to build robust and scalable digital solutions. 
                    We leverage the latest technologies and best practices to deliver high-performance applications tailored to your specific needs. 
                </p>
                <p className="rounded-lg py-3 px-3.5 bg-[#262626] font-barlow font-normal text-[18px] 
                    leading-[100%] text-white mt-[50px] max-w-[350px] m-2.5 lg:mx-[50px]">
                    Our engineering services include:
                </p>
            </motion.div>
            <motion.div 
                className="p-2.5 lg:py-[50px] lg:px-[50px] border border-[#262626] mt-[50px]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <h2 className="font-barlow font-semibold text-[20px] leading-[100%] text-[#98989A]">
                    Website Development
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Web1,
                    desc: 'Front-End Development (React.js,Next.js,Typscript,Tailwindcss & more... )'
                },
                {
                    image: Web2,
                    desc: 'Back-End Development (Node.js,Python,RestAPI,Supabase,MongoDB & more...)'
                },
                {
                    image: Web3,
                    desc: 'Content Management System (CMS) Development (WordPress, Drupal)'
                },
                {
                    image: Web4,
                    desc: 'E-Commerce Platform Development (Magento, Shopify)'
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
                    Mobile App Development
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Mob1,
                    desc: 'Native iOS and Android App Development'
                },
                {
                    image: Mob2,
                    desc: 'Cross-Platform App Development (React Native, Flutter)'
                },
                {
                    image: Mob3,
                    desc: 'App Prototyping and UI/UX Design Integration'
                },
                {
                    image: Mob4,
                    desc: 'App Testing, Deployment, and Maintenance'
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
                    Custom Software Development
                </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[{
                    image: Soft1,
                    desc: 'Enterprise Software Development'
                },
                {
                    image: Soft2,
                    desc: 'Custom Web Application Development'
                },
                {
                    image: Soft3,
                    desc: 'Integration with Third-Party APIs and Systems'
                },
                {
                    image: Soft4,
                    desc: 'Integration with Third-Party APIs and Systems'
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