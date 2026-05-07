import { motion } from 'framer-motion';
import Squares from '../assets/Squares.png';
import ServiceImage from '../assets/service_image.png';
import BrushIcon from '../assets/brush-icon.svg';
import PuzzleIcon from '../assets/puzzle-icon.svg';
import BatteryIcon from '../assets/battery-icon.svg';

export default function Service() {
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
        <section className="bg-[#191919] px-6 lg:px-[81px]">
            <div className="border-b border-r border-l border-[#262626]">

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
                    <motion.div 
                        className='absolute text-center'
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: false, amount: 0.2 }}>
                        <h2 className='font-barlow font-semibold text-[20px] lg:text-[24px] leading-[100%] text-white'>
                            Our Services
                        </h2>
                        <p className='font-barlow font-normal text-[16px] leading-6 -tracking-[0.6%] text-[#E6E6E6] mt-4'>
                            Transform your brand with our innovative digital solutions that captivate and engage your audience.
                        </p>
                    </motion.div>
                </div>

                {/* Service Cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                    {[{
                        title: "Design",
                        icon: BrushIcon,
                        desc: "At Flux, our design team is passionate about creating stunning, user-centric designs that captivate your audience and elevate your brand. We believe that great design is not just about aesthetics; it's about creating seamless and intuitive user experiences.",
                        link: "/services#design",
                    }, 
                    {
                        title: "Engineering & Development",
                        icon: PuzzleIcon,
                        desc: "Our engineering team combines technical expertise with a passion for innovation to build robust and scalable digital solutions. We leverage the latest technologies and best practices to deliver high-performance applications & softwares tailored to your specific needs.",
                        link: "/services#engineering",
                    }, 
                    {
                        title: "Project Management",
                        icon: BatteryIcon,
                        desc: "Our experienced project management team ensures that your projects are delivered on time, within budget, and according to your specifications. We follow industry-standard methodologies and employ effective communication and collaboration tools to keep you informed throughout the development process.",
                        link: "/services#project",
                    },
                    {
                        title: "IT infrastructure",
                        icon: BatteryIcon,
                        desc: "At Flux Creative Technologies, our IT infrastructure team ensures your systems run smoothly, securely, and efficiently. We focus on building robust and scalable networks, managing servers and cloud environments, and providing enterprise-grade solutions that support your business operations. Great infrastructure is not just about hardware or software—it’s about creating reliable systems that empower your organization.",
                        link: "/services#it-infrastructure",
                    },
                    {
                        title: "AI and Machine Learning",
                        icon: BrushIcon,
                        desc: "At Flux Creative Technologies, we bring AI and machine learning ideas to life through real-world projects. From robotics and automation to smart detection systems and cloud-integrated solutions, we create functional, innovative, and ready-to-deploy projects that solve real problems. Whether it’s building a robot, a drone, a smart car, or integrating AI features into your systems, we make your technology projects a reality.",
                        link: "/services#ai-ml",
                    },
                    {
                        title: "Tech Consulting Services",
                        icon: PuzzleIcon,
                        desc: "At Flux Creative Technologies, we help businesses make smarter technology decisions. Our consulting services focus on understanding your challenges, identifying opportunities, and providing actionable solutions to drive growth and efficiency. Whether it’s selecting the right tools, optimizing workflows, integrating systems, or planning for future tech adoption, we guide you from strategy to implementation.",
                        link: "/services#tech-consulting",
                    }].map((card, i) => (
                        <motion.div
                            key={card.title}
                            className='flex flex-col p-2.5 lg:p-[25px] border border-[#262626]'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.2 }}
                            custom={i}
                            variants={cardVariants}>
                            <div className='flex flex-col'>
                                <img src={card.icon} alt={`${card.title} Icon`} width={88} />
                                <div className='flex flex-col gap-y-5 mt-10'>
                                    <h3 className='font-barlow font-semibold text-[22px] leading-[150%] -tracking-[0.6%] text-white'>
                                        {card.title}
                                    </h3>
                                    <p className='font-barlow font-normal text-[14px] leading-6 -tracking-[0.6%] text-[#98989A] max-h-[150px]'>
                                        {card.desc}
                                    </p>
                                </div>
                                <div className='mt-[104px] w-full'>
                                    <a href={card.link}>
                                        <motion.button
                                            className='rounded-lg px-4 py-[18px] bg-[#262626] w-full cursor-pointer
                                            font-barlow font-medium text-lg leading-6 -tracking-[0.6%] text-white transition-all
                                            ease-in-out duration-300'
                                            whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                            More Details
                                        </motion.button>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}