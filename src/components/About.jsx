import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import AboutImage from '../assets/About_image.svg';
import CEOImage from '../assets/CEO.png';
import Zaiper from '../assets/Zapier.svg';
import Spotify from '../assets/Spotify.svg';
import Zoom from '../assets/Zoom.svg';
import Slack from '../assets/Slack.svg';
import Amazon from '../assets/Amazon.svg';
import Adobe from '../assets/Adobe.svg';

export default function About() {
    const services = [
        {
            id: 1,
            title: "Design",
            desc: "Once upon a time, in a world driven by technology, a group of talented designers came together with a shared vision. They believed that design could shape the way people interacted with digital products. With their passion for aesthetics and usability, they founded Flux Digital Product Agency's design department. Their mission was to create visually stunning and user-friendly interfaces that would leave a lasting impression.",
        },
        {
            id: 2,
            title: "Engineering",
            desc: "Meanwhile, a team of brilliant engineers was busy crafting the backbone of digital innovation. With their expertise in coding and development, they founded the engineering division of Flux. They believed that technology had the power to transform ideas into reality. Their mission was to build robust, scalable, and cutting-edge digital solutions that would push the boundaries of what was possible.",
        },
        {
            id: 3,
            title: "Project Management",
            desc: "In the midst of the creative and technical minds, a group of project managers emerged as the glue that held everything together. They understood the importance of effective communication, organization, and efficient execution. With their skills in planning and coordination, they founded Flux's project management team. Their mission was to ensure that every project ran smoothly, on time, and within budget.",
        },
        {
            id: 4,
            title: "Collaboration",
            desc: "At Flux, these three departments came together to form a cohesive and collaborative unit. They embraced the power of collaboration and recognized that their combined expertise would result in truly exceptional digital products. They believed that by working closely with their clients, understanding their needs, and involving them in the creative process, they could deliver solutions that surpassed expectations.",
        },
        {
            id: 5,
            title: "Client-Centric Approach",
            desc: "Flux's success was not solely measured by their technical prowess or design skills but by their unwavering commitment to their clients. They placed their clients at the center of everything they did. They took the time to listen, understand their unique challenges, and tailor their services to meet their specific requirements. Their mission was to become trusted partners, guiding businesses on their digital journey.",
        },
        {
            id: 6,
            title: "Driving Success",
            desc: "With each project, Flux's reputation grew. Their portfolio expanded to include a diverse range of industries and their impact was felt far and wide. From startups to established enterprises, businesses sought out SquareUp for their expertise in creating digital products that delivered tangible results. Flux's success was driven by their passion for innovation, their dedication to quality, and their commitment to helping their clients succeed in the digital world.",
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
            <div className="flex flex-col-reverse lg:flex-row justify-between border-b border-r border-l border-[#262626] px-2.5 gap-10">
                <div className="flex flex-col mt-[50px] mb-[50px] lg:ml-[36px] w-full max-w-[655px]">
                    <motion.div 
                        className="flex flex-col"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}>
                        <h2 className="font-barlow font-semibold text-4xl md:text-5xl leading-[150%] tracking-normal text-white text-left">
                            About <span className='bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent'>Flux Creative Technologies</span>
                        </h2>
                        <p className='mt-5 font-barlow font-normal text-[18px] md:text-[20px] leading-[150%] -tracking-[0.6%] text-[#E6E6E6]'>
                            Flux is a digital product agency that is passionate about crafting exceptional digital experiences.
                            We specialize in design, engineering, and project management, helping businesses thrive in the digital landscape.
                            At Flux, we follow a structured and collaborative process to ensure the successful delivery of exceptional digital products.
                            Our process combines industry best practices, creative thinking, and a client-centric approach.
                        </p>
                    </motion.div>
                    <motion.div 
                        className='flex flex-col mt-10'
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}>
                        <div className='flex items-center gap-5'>
                            <img src={CEOImage} alt="CEO Image" className="w-[72px] h-[72px] md:w-24 md:h-24 object-cover rounded-full" />
                            <div className='flex flex-col'>
                                <h3 className='font-barlow font-semibold text-[24px] md:text-[40px] text-white leading-[150%]'>
                                    Timothy-J M. Miyenseigha
                                </h3>
                                <p className='font-barlow font-semibold text-[16px] md:text-[20px] text-[#A2A0A0] mt-2'>
                                    Founder & CEO
                                </p>
                            </div>
                        </div>
                        <p className='font-barlow font-normal text-[18px] md:text-[20px] leading-[150%] -tracking-[0.6%] text-[#E6E6E6] mt-4'>
                            I started this company with a clear mission — to connect forward-thinking businesses with smart, scalable digital solutions.
                            Our goal is to drive real impact through technology that evolves with the needs of modern enterprises.
                        </p>
                    </motion.div>
                </div>
                <motion.div 
                    className='mt-[50px] lg:mt-[70px] lg:mr-[65px] w-full max-w-[500px]'
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}>
                    <img src={AboutImage} alt="About Image" className="w-full" />
                </motion.div>
            </div>

            <div className='border-b border-r border-l border-[#262626]'>
                <motion.h2 
                    className='font-barlow font-semibold text-3xl lg:text-[58px] leading-[100%] text-white px-2.5 lg:ml-[35px] pt-2'
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}>
                    What We Do At <span className='bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent'>Flux Creative Technologies</span>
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
                                <p className='font-barlow font-semibold text-[100px] leading-[100%] text-[#3B82F6]/60'>
                                    0{item.id}
                                </p>
                                <p className='font-barlow font-semibold text-[30px] leading-[150%] text-[#3B82F6]/60 border-b border-[#262626] pb-[26px] text-center lg:text-left'>
                                    {item.title}
                                </p>
                            </div>
                            <p className='font-inter font-normal text-lg leading-[150%] text-[#98989A] mt-[50px]'>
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
                    {/* <div
                        className="absolute -top-[30px] left-[50%] -translate-x-[50%] bg-[#1A1A1A] rounded-[100px] border border-[#262626]
                        py-5 px-[34px] z-10 font-barlow font-medium leading-[100%] text-white text-[14px] lg:text-lg text-center">
                        Trusted by 10+ Companies
                    </div>
                    <Marquee className="bg-[#1B1B1B]">
                        <div className="flex gap-[60px] py-12 lg:py-10 px-[35px] items-center">
                            <img src={Zaiper} alt="Zaiper Logo" />
                            <img src={Spotify} alt="Spotify Logo" />
                            <img src={Zoom} alt="Zoom Logo" />
                            <img src={Slack} alt="Slack Logo" />
                            <img src={Amazon} alt="Amazon Logo" />
                            <img src={Adobe} alt="Adobe Logo" />
                        </div>
                    </Marquee> */}
                </motion.div>
            </div>
        </motion.section>
    );
}
