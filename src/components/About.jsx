import { motion } from "framer-motion";

import CEO from "../assets/team/CEO.jpg";




export default function About() {

    const GRADIENT = 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)';
    const services = [
        {
            id: 1,
            title: "Design",
            desc: "We design digital experiences that feel effortless to use and impossible to ignore. Every interface we craft is built around one question, what does the user actually need? The answer drives everything.",
        },
        {
            id: 2,
            title: "Engineering",
            desc: "We build what we design and we build it properly. Scalable, clean, and resilient code that performs under pressure and grows with your business. No shortcuts. No technical debt passed on to you.",
        },
        {
            id: 3,
            title: "Project Management",
            desc: "Every project at Flux has a clear owner, a clear timeline, and clear communication. You always know where things stand. No chasing updates. No surprises at the end.",
        },
        {
            id: 4,
            title: "Collaboration",
            desc: "We don't disappear after the brief. We work alongside you, sharing progress, taking feedback, and adjusting as the product evolves. Your input isn't a formality. It shapes the final product.",
        },
        {
            id: 5,
            title: "Client-Centric Approach",
            desc: "We take on a small number of clients at a time because every business we work with deserves our full attention. We learn your industry, understand your users, and build with your growth in mind.",
        },
        {
            id: 6,
            title: "Driving Success",
            desc: "From early-stage startups to growing enterprises across Nigeria, Africa, and beyond we measure our success by one thing only. Did it work for you? That question keeps our standards exactly where they need to be.",
        },
    ];

    return (
        <motion.section 
            id="about" 
            className="bg-[#191919] px-6 md:px-10 lg:px-[81px]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            transition={{ staggerChildren: 0.15 }}>
            <div className="flex flex-col lg:flex-row justify-between border-b border-r border-l border-[#262626] px-2.5 gap-10">

                    <motion.div 
                        className="flex flex-col lg:w-[100%]"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}>
                        <h2 className="font-barlow font-semibold text-[16px] mt-[70px] md:text-3xl leading-[150%] tracking-normal text-white text-left bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                            About Us
                        </h2>
                        <p className='mt-5 font-barlow font-normal text-[16px] md:text-[18px] leading-[150%] -tracking-[0.6%] text-[#98989A]'>
                            Flux Creative Technologies is a product and engineering company building digital products with founders, businesses, and teams shaping meaningful solutions.

                            We embed into your vision as designers, engineers, and strategic partners and we stay until the product is right.

                           We bring senior-level thinking, sharp design instincts, and full accountability to every engagement. We work with Nigerian businesses, African founders, and global teams building products that matter across emerging and global markets.

                            We are a remote-first company, currently building from Delta State, Nigeria, with a strategic focus and growing presence within Lagos’ tech ecosystem.

                            We intentionally take on a small number of clients at a time. Great work requires attention. Attention requires focus.
                        </p>

                        <div className="mt-6">
                            <a
                                href="/about"
                                className="inline-flex items-center justify-center lg:mb-[30px] px-4 py-2 rounded-lg font-barlow font-medium text-[13px] sm:text-[15px] leading-[150%] tracking-[0%] text-[#f2f2f2] cursor-pointer transition-all duration-300 ease-in-out"
                                style={{
                                    background: 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)',
                                    borderRadius: 0,
                                }}
                            >
                                Read More
                            </a>
                        </div>
                    </motion.div>
                    <motion.div 
                        className='flex flex-col lg:mt-30 lg:w-[80%] sm:mt-20 mt-10'
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}>
                        <div className='flex items-center gap-5'>
                            <img src={CEO} alt="CEO Image" className="w-[42px] h-[42px] md:w-24 md:h-24 object-cover rounded-full" />
                            <div className='flex flex-col'>
                                <h3 className='font-barlow font-semibold text-[18px] md:text-[20px] text-white leading-[150%]'>
                                    Timothy-J M. Miyenseigha
                                </h3>
                                <p className='font-barlow font-semibold text-[13px] md:text-[18px] text-[#A2A0A0] mt-2'>
                                    Founder & CEO
                                </p>
                            </div>
                        </div>
                        <p className='font-barlow font-normal text-[16px] md:text-[18px] leading-[150%] -tracking-[0.6%] text-[#98989A] mt-4'>
                            I started this company with a clear mission to connect forward-thinking businesses with smart, scalable digital solutions.
                            Our goal is to drive real impact through technology that evolves with the needs of modern enterprises.
                        </p>

                        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                            <a
                                href="../assets/docs/Founder’s Note.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                                className="inline-flex items-center mb-[30px] md:mb-[30px] justify-center px-4 py-2 rounded-lg font-barlow font-medium text-[13px] sm:text-[15px] leading-[150%] tracking-[0%] text-[#f2f2f2] cursor-pointer transition-all duration-300 ease-in-out"
                                style={{
                                    background: 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)',
                                    borderRadius: 0,
                                }}
                            >
                                Read/download Founders Note
                            </a>
                        </div>
                    </motion.div>
                
            </div>

            <div className='border-b border-r border-l border-[#262626]'>
                <motion.h2 
                    className='font-barlow mt-[40px] font-semibold text-[20px] lg:text-[20px] leading-[100%] text-white px-2.5 lg:ml-[35px] pt-2  bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent'
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}>
                    What We Do
                </motion.h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 border-t border-[#262626] my-20 px-2.5 lg:px-[35px]'>
                    {services.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                            viewport={{ once: false, amount: 0.2 }}
                            className='flex flex-col'>
                            <div className='flex flex-col lg:flex-row gap-3.5 items-center'>
                                <p className='font-barlow font-semibold text-[30px] leading-[100%] text-[#3B82F6]/60' 
                                style={{
                                    backgroundImage: GRADIENT,
                                    WebkitBackgroundClip: 'text',
                                    backgroundClip: 'text',
                                    color: 'transparent',
                                }}>
                                    0{item.id}
                                </p>
                                <p className='font-barlow font-semibold text-[20px] leading-[150%] text-[#3B82F6]/60 border-b border-[#262626] pb-[26px] text-center lg:text-left' 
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
                <motion.div 
                    className="relative"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}>
                </motion.div>
            </div>
        </motion.section>
    );
}
