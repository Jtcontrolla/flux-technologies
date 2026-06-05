import { motion } from 'framer-motion';
import Unicus from '../assets/Unicus.png';
import Seiya from '../assets/SFAclient.png';
import Famous from '../assets/Famous.png';
import Campus from '../assets/CampusMarket.png';
import Jeropay from '../assets/Jeropay.png';
import Flux from '../assets/partner/fluxx.png';
import Flynn from '../assets/partner/flynnp.png';
import TED from '../assets/partner/TEDx.png';

export default function clients () {
    const GRADIENT = 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)';
    return (
        <section id="clients" className="lg:px-[130px] py-8 bg-[#191919]">
            <h2 className="font-segoe font-normal text-xl leading-7 text-center text-[#3B82F6]" style={{
                        backgroundImage: GRADIENT,
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                    }}>Clients/Partners</h2>
            <motion.div 
                className="pt-[35px] flex flex-col lg:flex-row items-center justify-center gap-8"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <div>
                    
                        <div className='flex gap-1 items-center'>
                            <img src={Unicus} alt="Unicus" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Unicus</p>
                        </div>
                    
                </div>
                <div>
                    
                        <div className='flex gap-1 items-center'>
                            <img src={Seiya} alt="Seiya" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Seiya Fashion Academy</p>
                        </div>
                    
                </div>
                <div>
                    
                        <div className='flex gap-1 items-center'>
                            <img src={Famous} alt="Famous" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Famous Foundation</p>
                        </div>
                    
                </div>
                <div>
                    
                        <div className='flex gap-1 items-center'>
                            <img src={Campus} alt="Campus" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>TheCampusMarket</p>
                        </div>
                    
                </div>
                <div>
                    
                        <div className='flex gap-1 items-center'>
                            <img src={Jeropay} alt="Jeropay" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Jeropay</p>
                        </div>
                    
                </div>
                <div>
                    
                        <div className='flex gap-1 items-center'>
                            <img src={Flux} alt="Flux" width={64}/>
                        </div>
                    
                </div>
                <div>
                    
                        <div className='flex gap-1 items-center'>
                            <img src={Flynn} alt="TED" width={64}/>
                        </div>
                    
                </div>
                <div>
                    
                        <div className='flex gap-1 items-center'>
                            <img src={TED} alt="TED" width={64}/>
                        </div>
                    
                </div>
            </motion.div>
        </section>
    )
}