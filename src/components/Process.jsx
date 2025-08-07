import { motion } from 'framer-motion';
import Squares from '../assets/Squares.png';
import ProcessImage from '../assets/process-image.png';

export default function Process () {
    const process = [
        {
            id: 1,
            title: 'Discovery',
            desc: 'We begin by thoroughly understanding your business goals, target audience, and project requirements. We conduct in-depth research to gather insights and define project objectives, allowing us to develop a tailored strategy.',
        },
        {
            id: 2,
            title: 'Planning and Strategy',
            desc: 'Based on the gathered information, we create a comprehensive project plan and strategy. This includes defining project milestones, timelines, deliverables, and resource allocation. We collaborate closely with you to align our strategy with your vision.',
        },
        {
            id: 3,
            title: 'Design',
            desc: 'Our expert designers translate the project requirements into captivating visual designs. We create wireframes, mockups, and interactive prototypes to showcase the user interface, user experience, and overall design aesthetics. We iterate on the designs based on your feedback until we achieve the perfect look and feel.',
        },
        {
            id: 4,
            title: 'Development',
            desc: 'Once the designs are approved, our skilled development team brings them to life. We use cutting-edge technologies and coding best practices to build robust and scalable digital products. Throughout the development phase, we maintain open lines of communication to keep you updated on progress and address any questions or concerns.',
        },
        {
            id: 5,
            title: 'Testing and Quality Assurance',
            desc: 'We conduct rigorous testing to ensure that your digital product functions flawlessly across different devices, browsers, and operating systems. Our quality assurance team meticulously checks for bugs, usability issues, and performance bottlenecks. We strive for a seamless user experience and a high level of reliability.',
        },
        {
            id: 6,
            title: 'Deployment and Launch',
            desc: 'When your digital product is thoroughly tested and meets your satisfaction, we prepare for deployment. We handle all the technical aspects of launching your product, ensuring a smooth transition from development to the live environment. We assist with setting up hosting, configuring servers, and managing any required integrations.',
        },
        {
            id: 7,
            title: 'Post-Launch Support',
            desc: 'Our commitment to your success does not end with the launch. We provide ongoing support and maintenance services to ensure your digital product continues to perform optimally. We offer different support packages based on your needs, including bug fixes, feature enhancements, security updates, and technical support.',
        },
        {
            id: 8,
            title: 'Continuous Improvement',
            desc: 'We believe in continuous improvement and strive to optimize your digital product even after launch. We monitor user feedback, analytics, and market trends to identify opportunities for enhancement and growth. We proactively suggest improvements and updates to keep your digital product ahead of the curve.',
        },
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
                        className='absolute z-10 text-center'>
                        <h2 className='font-barlow font-semibold text-3xl lg:text-5xl leading-[100%] text-white'>
                            Process of Starting the Project
                        </h2>
                        <p className='font-barlow font-normal text-[20px] leading-6 -tracking-[0.6%] text-[#E6E6E6] mt-4'>
                            At Flux Creative Technologies, we value transparency, collaboration, and delivering exceptional results.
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
                    <div className='relative flex flex-col pt-[120px] pb-[50px] px-2.5 lg:px-[25px]'>
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: false, amount: 0.2 }}
                            className='flex flex-col'>
                            <h2 className='font-barlow font-semibold text-3xl lg:text-5xl leading-[100%] text-white'>
                                At Flux Creative Technologies
                            </h2>
                            <p className='font-barlow font-normal text-lg leading-[150%] -tracking-[0.6%] text-[#E6E6E6] mt-3.5'>
                                We follow a structured and collaborative process to ensure the successful delivery of exceptional digital products.
                                Our process combines industry best practices, creative thinking, and a client-centric approach.
                            </p>
                            <div className='rounded-lg py-3 px-3.5 bg-[#262626] mt-[50px] max-w-[420px]'>
                                <p className='font-barlow font-normal text-[22px] leading-[100%] text-white'>
                                    Here's an overview of our typical process:
                                </p>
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
                                    <p className='font-barlow font-semibold text-[100px] leading-[100%] text-[#3B82F6]/80'>
                                        0{item.id}
                                    </p>
                                    <p className='font-barlow font-medium text-[30px] leading-[100%] text-[#98989A] border-b border-[#262626] pb-[26px] text-center lg:text-left'>
                                        {item.title}
                                    </p>
                                </div>
                                <p className='font-inter font-normal text-lg leading-[150%] text-[#98989A] mt-[50px]'>
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
