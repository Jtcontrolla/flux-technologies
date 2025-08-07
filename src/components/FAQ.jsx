import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import FAQImage from '../assets/process-image.png';
import Squares from '../assets/Squares.png';
import PlusIcon from '../assets/plus-icon.svg';
import XIcon from '../assets/x-mark.svg';

const faqs = [
    {
        id: 1,
        question: 'What service does Flux Creative Technologies provide?',
        answer: 'Flux Creative Technologies offers a range of services including design, engineering, and project management. We specialize in user experience design, web development, mobile app development, custom software development, branding and identity, and more.'
    },
    {
        id: 2,
        question: 'How can Flux Creative Technologies help my business?',
        answer: 'We help businesses by providing tailored digital solutions that enhance user engagement, streamline operations, and drive growth. Our team works closely with clients to understand their unique needs and deliver solutions that align with their business goals.'
    },
    {
        id: 3,
        question: 'What industries does Flux Creative Technologies work with?',
        answer: 'We work with a diverse range of industries including healthcare, finance, education, e-commerce, and more. Our expertise allows us to adapt our services to meet the specific needs of various sectors.',
    },
    {
        id: 4,
        question: 'How long does it take to complete a project with Flux Creative Technologies?',
        answer: 'The timeline for project completion varies based on the scope and complexity of the project. We typically provide a detailed timeline during the initial consultation phase, ensuring transparency and alignment with client expectations.'
    },
    {
        id: 5,
        question: 'Do you offer ongoing support and maintenance after the project is completed?',
        answer: 'Yes, we offer ongoing support and maintenance services to ensure that your digital solutions continue to perform optimally. Our team is available for updates, troubleshooting, and enhancements as needed.'
    },
    {
        id: 6,
        question: 'Can you work with existing design or development frameworks?',
        answer: 'Absolutely! We can integrate our services with your existing design or development frameworks. Our team is skilled in various technologies and can adapt to your current systems to enhance functionality and user experience.'
    },
    {
        id: 7,
        question: 'How involved will I be in the project development process?',
        answer: 'Client involvement is crucial to our process. We encourage regular communication and feedback throughout the project development cycle. You will have opportunities to review progress, provide input, and ensure that the final product meets your expectations.'
    },
    {
        id: 8,
        question: 'Can you help with website or app maintenance and updates?',
        answer: 'Yes, we offer maintenance and update services for websites and apps. Our team can handle everything from minor updates to major overhauls, ensuring that your digital products remain current and effective.'
    }
]

export default function FAQ () {

    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };


    return (
        <section id="faq" className="bg-[#191919] px-6 lg:px-[81px]">
            <div className="border border-[#262626]">
                <div
                    className="relative flex flex-col justify-center items-center lg:px-[300px] py-[120px] gap-3.5"
                    style={{
                        backgroundImage: `url(${Squares}), url(${FAQImage})`,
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
                            Frequently Asked Question
                        </h2>
                        <p className='font-barlow font-normal text-[14px] lg:text-[20px] leading-6 -tracking-[0.6%] text-[#E6E6E6] mt-3.5'>
                            Still you have any questions? Contact our Team via Info@fluxtechnologies.com
                        </p>
                    </motion.div>
                </div>
                <div className="columns-1 lg:columns-2 gap-x-0 py-[80px]">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={faq.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="break-inside-avoid border border-[#262626] py-[30px] px-[50px]">
                            <div
                            className={`flex gap-[20px] justify-between items-center cursor-pointer
                                ${openIndex === index ? 'text-[#3B82F6]' : 'text-white hover:text-[#3B82F6]'}`}
                                onClick={() => toggleFAQ(index)}>
                                <div className='relative group p-[1px] rounded-lg bg-gradient-to-b from-[#2E2E2E] to-transparent'>
                                    <div className="rounded-lg p-5 bg-gradient-to-b from-[#242424] to-transparent">
                                        <h3 className="font-barlow font-semibold text-[28px] leading-[150%] text-inherit">
                                            0<span>{index + 1}</span>
                                        </h3>
                                    </div>
                                </div>
                                <h3 className="font-barlow font-medium text-[22px] leading-[100%] text-inherit">
                                    {faq.question}
                                </h3>
                                <img
                                src={openIndex === index ? XIcon : PlusIcon}
                                alt="Toggle Icon"
                                className="w-6 h-6" />
                            </div>
                            <AnimatePresence mode='wait'>
                                {openIndex === index && (
                                    <motion.p 
                                        key="answer"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                                        className="font-barlow font-normal text-[18px] leading-6 text-[#E6E6E6] mt-5">
                                        {faq.answer}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}