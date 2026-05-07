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
                        className='z-10 text-center'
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
                        desc: "Beautiful isn't enough. We design interfaces that are intuitive, purposeful, and built around how your users actually think. Form and function — always together.",
                        link: "/services#design",
                    }, 
                    {
                        title: "Engineering & Development",
                        icon: PuzzleIcon,
                        desc: "Clean code. Scalable architecture. High-performance applications built to grow with your business. We build it right the first time so you're not rebuilding it in six months.",
                        link: "/services#engineering",
                    }, 
                    {
                        title: "Project Management",
                        icon: BatteryIcon,
                        desc: "On time. On budget. No surprises. We manage every moving part so you can focus on your business while we focus on delivery.",
                        link: "/services#project",
                    },
                    {
                        title: "IT infrastructure",
                        icon: BatteryIcon,
                        desc: "Your systems should work as hard as you do. We design, deploy, and manage networks, servers, and cloud environments that keep your business running securely and without interruption.",
                        link: "/services#it-infrastructure",
                    },
                    {
                        title: "AI and Machine Learning",
                        icon: BrushIcon,
                        desc: "We turn AI from a buzzword into a working product. Robotics, automation, smart detection systems, drones, smart vehicles — if it's real-world AI, we build it and deploy it.",
                        link: "/services#ai-ml",
                    },
                    {
                        title: "Tech Consulting Services",
                        icon: PuzzleIcon,
                        desc: "Not sure which technology decision to make next? We help you cut through the noise, identifying the right tools, optimizing your workflows, and building a technology strategy that actually fits your business.",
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
                                    <p className='font-barlow font-normal text-[16px] leading-6 -tracking-[0.6%] text-[#98989A] max-h-[150px]'>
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