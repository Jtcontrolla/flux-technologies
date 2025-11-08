import { motion } from 'framer-motion';
import Unicus from '../assets/Unicus.png';
import Seiya from '../assets/SFAclient.png';
import Famous from '../assets/Famous.png';
import Campus from '../assets/CampusMarket.png';
import Jeropay from '../assets/Jeropay.png';
import FluxCampus from '../assets/FluxCampus.png';
import Olokpo from '../assets/Olokpo.svg';
import FutureFish from '../assets/FutureFish Agro.svg';

export default function clients () {
    return (
        <section id="clients" className="lg:px-[130px] py-8 bg-[#191919]">
            <h2 className="font-segoe font-normal text-xl leading-7 text-center text-[#3B82F6]">Clients/Partners</h2>
            <motion.div 
                className="pt-[35px] flex flex-col lg:flex-row items-center justify-center gap-8"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Unicus} alt="Unicus" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Unicus</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Seiya} alt="Seiya" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Seiya Fashion Academy</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Famous} alt="Famous" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Famous Foundation</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Campus} alt="Campus" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>TheCampusMarket</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Jeropay} alt="Jeropay" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Jeropay</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={FluxCampus} alt="Tega Gadgets" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Flux Campus</p>
                        </div>
                    </a>
                </div>
            </motion.div>
            <motion.div 
                className="pt-[32px] flex flex-col lg:flex-row items-center justify-center gap-8"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Olokpo} alt="Olokpo" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Olokpo</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={FutureFish} alt="FutureFish Agro" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>FutureFish Agro</p>
                        </div>
                    </a>
                </div>
            </motion.div>
        </section>
    )
}