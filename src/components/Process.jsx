import { motion } from 'framer-motion';

const _motion = motion;

import Squares from '../assets/Squares.png';
import ProcessImage from '../assets/process-image.png';

export default function Process () {
    const GRADIENT = 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)';
    const process = [
        {
            id: 1,
            title: 'Discovery',
            desc: 'We start by listening. We dig into your business, your users, and your goals before we touch a single tool. No assumptions. Just clarity.',
        },
        {
            id: 2,
            title: 'Planning and Strategy',
            desc: 'We map out the full project - milestones, timelines, deliverables, and responsibilities. You know exactly what is happening and when before work begins.',
        },
        {
            id: 3,
            title: 'Design',
            desc: 'Wireframes, mockups, prototypes, we show you the product before it is built. You give feedback, we refine, until the design is exactly right.',
        },
        {
            id: 4,
            title: 'Development',
            desc: 'Designs approved, we build. Clean code, scalable architecture, and regular updates so you are never left wondering what is happening on our end.',
        },
        {
            id: 5,
            title: 'Testing and Quality Assurance',
            desc: 'We break it before your users do. Every device, every browser, every edge case, tested thoroughly before anything goes live.',
        },
        {
            id: 6,
            title: 'Deployment and Launch',
            desc: 'We handle the technical side of going live - hosting, servers, integrations, deployment. You show up to a smooth launch, not a stressful one.',
        },
        {
            id: 7,
            title: 'Post-Launch Support',
            desc: 'Launch is not the finish line. We stay close - fixing bugs, shipping updates, and keeping your product running at full performance.',
        },
        {
            id: 8,
            title: 'Continuous Improvement',
            desc: 'We watch how users interact with your product and tell you what to improve next. Your product should keep getting better long after launch.',
        },
    ];

    const services = [
        'Web Apps',
        'Custom Software',
        'Branding & Identity',
        'Mobile Apps',
        'SEO Optimization',
        'Graphic Design',
        'Nigerian',
        'IT Consultancy',
        'IT Infrastructure',
        'Africa',
        'Cloud Services',
        'Web & Mobile Apps',
        'Product Design',
        'AI Integrations',
        'UI/UX Design & AX Audits',
        'Robotics',
        'Security Systems',
        'AI/ML Solutions',
    ];

    return (
        <section id="process" className="bg-[#191919] px-6 lg:px-[81px]">
            <div className='border border-[#262626]'>
                <div
                    className="relative flex flex-col justify-center items-center lg:px-[300px] py-[120px] gap-3.5"
                    style={{
                        backgroundImage: `url(${Squares}), url(${ProcessImage})`,
                        backgroundRepeat: 'repeat, no-repeat',
                        backgroundPosition: 'top left, center',
                        backgroundSize: '32px, cover',
                        backgroundAttachment: 'fixed, fixed',
                        backgroundBlendMode: 'normal',
                        opacity: 1,
                    }}>
                    <div className="absolute inset-0 bg-black/40 z-0" />
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: false, amount: 0.2 }}
                        className='z-10 text-center'>
                        <h2 className='font-barlow font-semibold text-[20px] lg:text-[24px] leading-[100%] text-white'>
                            Process of Starting the Project
                        </h2>
                        <p className='font-barlow font-normal text-[16px] lg:text-[20px] leading-6 -tracking-[0.6%] text-[#E6E6E6] mt-4'>
                            We value transparency, collaboration, and delivering exceptional results.
                        </p>
                    </motion.div>
                </div>

                <div
                    className="relative flex flex-col"
                    style={{
                        backgroundImage: `url(${Squares}), url(${ProcessImage})`,
                        backgroundRepeat: 'repeat, no-repeat',
                        backgroundPosition: 'top left, center',
                        backgroundSize: '32px, cover',
                        backgroundBlendMode: 'normal',
                        opacity: 1,
                    }}>
                    <div className="absolute inset-0 bg-black/40 z-0" />
                    <div className='relative flex flex-col pt-[20px] pb-[50px] px-2.5 lg:px-[25px]'>
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: false, amount: 0.2 }}
                            className='flex flex-col'>
                            <div className='rounded-lg py-3 px-3.5 bg-[#262626] max-w-[420px]'>
                                <p className='font-barlow font-normal text-[20px] leading-[100%] text-white'>
                                    Here's an overview of our typical process:
                                </p>
                                <br />
                                <p className='text-[#98989A] mt-40px'>One thing before we start, every line of code we write belongs to you. 100%. No licensing. No strings. Just full ownership from day one.</p>
                            </div>
                        </motion.div>
                    </div>
                    <div className='relative grid grid-cols-1 lg:grid-cols-2'>
                        {process.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                viewport={{ once: false, amount: 0.2 }}
                                className='flex flex-col border border-[#262626] p-2.5 lg:p-[25px]'>
                                <div className='flex flex-col lg:flex-row gap-3.5 items-center'>
                                    <p className='font-barlow font-semibold text-[30px] leading-[100%] text-[#3B82F6]/80'
                                    style={{
                                        backgroundImage: GRADIENT,
                                        WebkitBackgroundClip: 'text',
                                        backgroundClip: 'text',
                                        color: 'transparent',
                                    }}>
                                        0{item.id}
                                    </p>
                                    <p className='font-barlow font-medium text-[20px] leading-[100%] text-[#3B82F6] border-b border-[#262626] pb-[26px] text-center lg:text-left'
                                    style={{
                                        backgroundImage: GRADIENT,
                                        WebkitBackgroundClip: 'text',
                                        backgroundClip: 'text',
                                        color: 'transparent',
                                    }}>
                                        {item.title}
                                    </p>
                                </div>
                                <p className='font-inter font-normal text-[16px] leading-[150%] text-[#98989A] mt-[50px]'>
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Service Scroll Section */}
            <div className="w-full overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="ml-0 lg:ml-auto bg-black/70 backdrop-blur-md border border-[#3B82F6]/35 px-5 py-6 overflow-hidden">
                    {/* CSS for continuous marquee */}
                    <style>{`
                        @keyframes processServiceMarquee {
                            0% { transform: translateX(0); }
                            100% { transform: translateX(-50%); }
                        }
                    `}</style>

                    <div className="relative overflow-hidden">
                        {/* Gradient fade edges */}
                        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0b0b0b]/90 to-transparent" />
                        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0b0b0b]/90 to-transparent" />

                        <div className="whitespace-nowrap">
                            <motion.div
                                className="flex items-center gap-0"
                                style={{ width: 'max-content' }}
                                initial={false}
                                animate={false}
                            >
                                {/* We duplicate the list so animation can loop seamlessly */}
                                <div
                                    className="flex items-center gap-0"
                                    style={{ animation: 'processServiceMarquee 22s linear infinite' }}>
                                    {[...services, ...services].map((label, i) => (
                                        <div key={`${label}-${i}`} className="flex items-center">
                                            {i !== 0 && (
                                                <span className="mx-5 w-[10px] h-[10px] rounded-full bg-[#3B82F6]/90 block" />
                                            )}
                                            <span className="font-barlow font-medium text-[18px] sm:text-[19px] leading-[100%] tracking-[0.2px] text-[#98989A]">
                                                {label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

