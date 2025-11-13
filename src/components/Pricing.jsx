import { motion } from 'framer-motion';
import Squares from '../assets/Squares.png';
import PricingImage from '../assets/process-image.png';
import Check from '../assets/check-circle-1.svg';

export default function Pricing() {
    const prices = [
        {
            id: 1,
            title: 'Basic Website Package',
            price: 'Starting from $400',
            desc: 'A clean and professional website tailored for individuals, startups, and small businesses looking to establish a strong online presence without breaking the bank.',
            list: [
                'Up to 5 pages',
                'Responsive Design',
                'Basic SEO Optimization',
                'Project Delivery in 1-2 weeks'
            ]
        },
        {
            id: 2,
            title: 'Business Website Package',
            price: 'Starting from $800',
            desc: 'Designed for businesses ready to grow their brand online. This package offers a sleek, professional website that communicates trust, converts leads, and scales with your vision.',
            list: [
                'Up to 10 pages',
                'Responsive Design',
                'Advanced SEO and Google indexing',
                'Social Media + WhatsApp Integration',
                'Project Delivery in 2-4 weeks'
            ]
        },
        {
            id: 3,
            title: 'E-commerce Website Package',
            price: 'Starting from $1100',
            desc: 'Built for brands that want to sell online with confidence. From product management to secure payments and mobile optimization — this package is your gateway to a full-scale digital storefront.',
            list: [
                'Product Listing & Management',
                'Full shopping cart & checkout system',
                'Integrated secure payment gateways',
                'SEO & Performance Optimization',
                'Project delivery in 3-6 weeks'
            ]
        },
        {
            id: 4,
            title: 'Basic Mobile App Package',
            price: 'Starting from $1000',
            desc: 'Great for startups and small businesses needing a simple mobile app for user engagement.',
            list: [
                'Cross-platform (IOS & Android)',
                'Basic UI/UX Design',
                'Push Notification',
                'API Integration',
                'Project Delivery in 4-6 weeks'
            ]
        },
        {
            id: 5,
            title: 'Business Mobile App Package',
            price: 'Starting from $2500',
            desc: 'A high performance mobile app with advanced features tailored for business growth and customer engagement.',
            list: [
                'User Authentication & Profile',
                'Advanced UI/UX Design',
                'Real-Time Notifications',
                'API & Third-Party Integrations',
                'Project Delivery in 4-6 weeks'
            ]
        },
        {
            id: 6,
            title: 'Starter Design Package',
            price: 'Starting from $150',
            desc: 'For personal brands, solopreneurs, or early-stage projects. Get a clean, user-friendly interface that makes a lasting impression.',
            list: [
                'Mobile/Web screens',
                'Mobile or Web interface',
                'Moodboard & color palette',
                'Project Delivery in 4-6 days'
            ]
        },
        {
            id: 7,
            title: 'Growth Design Package',
            price: 'Starting from $350',
            desc: 'Ideal for startups and growing brands. We design experiences that are not just beautiful, but also user-centric and conversion-focused.',
            list: [
                'Mobile/Web screens',
                'User flow & wireframes',
                'UI kit & reusable components',
                'Mobile or Web interface',
                'Project delivery in 7-10 days'
            ]
        },
        {
            id: 8,
            title: 'Advanced Product Design Package',
            price: 'Starting from $750',
            desc: 'For businesses launching full-scale platforms, apps, or dashboards. This package includes full UX strategy, design systems, and everything your developers need.',
            list: [
                'Mobile/Web screens',
                'Complete UX research & personas',
                'Fully interactive Figma prototype',
                'Dev handoff + design documentation',
                'Project Delivery in 2-3 weeks'
            ]
        },
    ];

    return (
        <section id="pricing" className="bg-[#191919] px-6 lg:px-[81px]">
            <div className="border border-[#262626]">

                {/* Header Section with Parallax Background */}
                <div
                    className="relative flex flex-col justify-center items-center lg:px-[300px] py-[200px] gap-3.5"
                    style={{
                        backgroundImage: `url(${Squares}), url(${PricingImage})`,
                        backgroundRepeat: 'repeat, no-repeat',
                        backgroundPosition: 'top left, center',
                        backgroundSize: '32px, cover',
                        backgroundAttachment: 'fixed, fixed',
                        backgroundBlendMode: 'normal',
                        opacity: 1,
                    }}>
                    <div className="absolute inset-0 bg-black/40 z-0" />
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.8 }}
                        className="absolute z-10 flex flex-col items-center text-center w-full max-w-[800px] p-3.5">
                        <h2 className='font-barlow font-semibold text-3xl lg:text-5xl leading-[100%] text-white'>
                            Software Development & Design Packages
                        </h2>
                        <p className='font-barlow font-normal text-[14px] lg:text-[20px] leading-6 -tracking-[0.6%] text-[#E6E6E6] mt-3.5'>
                            Flux Creative Technologies offers flexible pricing packages tailored to your goals, scale, and budget — 
                            so you get exactly what you need, nothing you don’t. We’re also happy to work within your budget. 
                            Simply send us a message through the contact page or fill out the form below, and we’ll build a solution that fits.
                        </p>
                    </motion.div>
                </div>

                {/* Pricing Cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-[38px] gap-x-[15px] pt-[107px] pb-[71px] px-[25px]'>
                    {prices.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ scale: 1.1 }}
                            className='flex flex-col rounded-[15px] border border-[#262626] bg-[#162B60] p-5 lg:p-[20px]'>
                            <div className='flex flex-col'>
                                <h3 className='font-barlow font-bold text-[30px] leading-[100%] text-white'>
                                    {item.title}
                                </h3>
                                <p className='font-barlow font-bold text-[20px] leading-[100%] text-white mt-3.5'>
                                    {item.price}
                                </p>
                                <p className='font-barlow font-normal text-[17px] leading-[100%] text-center text-[#D1CDCD] mt-[18px]'>
                                    {item.desc}
                                </p>
                                <div className='w-full mt-4'>
                                    <a href="#contact">
                                        <motion.button className='bg-[#3B82F6] border-[1.12px] border-[#3B82F6] rounded-[15px] px-4 py-[18px]
                                            font-archivo font-normal text-[16px] leading-[100%] text-white w-full cursor-pointer transition-all
                                            ease-in-out duration-100'
                                            whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                            Contact Us
                                        </motion.button>
                                    </a>
                                </div>
                                <ul className='mt-7 space-y-3'>
                                    {item.list.map((feature, i) => (
                                        <li key={i} className='flex items-start gap-2'>
                                            <img src={Check} alt="check icon" className='w-5 h-5' />
                                            <span className='font-archivo font-normal text-lg leading-[100%] text-white'>
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
                {/* Note Message */}
                <div className="mt-6">
                    <div className="rounded-lg border border-gray-700/60 bg-gray-50/60 dark:bg-gray-900/60 p-4 sm:p-5 flex gap-3 items-start">
                        {/* Icon */}
                        <svg
                        className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                        >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 16h-1v-4h-1m1-4h.01M12 19.5A7.5 7.5 0 1 0 12 4.5a7.5 7.5 0 0 0 0 15z"
                        />
                        </svg>

                        {/* Text */}
                        <div>
                        <p className="text-sm sm:text-base text-gray-800 dark:text-gray-200 leading-relaxed">
                            <strong className="font-semibold">Note:</strong> We use{" "}
                            <span className="font-medium">USD</span> as our base currency for global pricing
                            and market consistency.
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                            Please{" "}
                            <span className="font-medium">select your preferred currency</span> and{" "}
                            <span className="font-medium">set your budget</span> before submitting your
                            message below.
                        </p>
                        </div>
                    </div>
                </div>
                
            </div>

            
        </section>
    );
}