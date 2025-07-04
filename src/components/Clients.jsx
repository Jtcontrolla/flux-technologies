import { motion } from 'framer-motion';
import LandD from '../assets/L_and_D.svg';
import Foxcom from '../assets/Foxcom_Synergy.svg';
import Paul from '../assets/Paulazanda.svg';
import Jeel from '../assets/Jeel.svg';
import Saluzi from '../assets/Saluzi_Academy.svg';
import Tega from '../assets/Tega_Gadgets.svg';
import Olokpo from '../assets/Olokpo.svg';
import FutureFish from '../assets/FutureFish Agro.svg';

export default function clients () {
    return (
        <section id="clients" className="lg:px-[130px] py-8 bg-[#191919]">
            <h2 className="font-segoe font-normal text-xl leading-7 text-center text-[#3B82F6]">Clients</h2>
            <motion.div 
                className="pt-[35px] flex flex-col lg:flex-row items-center justify-center gap-8"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={LandD} alt="L and D" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>L and D</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Foxcom} alt="Foxcom Synergy" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Foxcom Synergy</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Paul} alt="Paulazanda" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Paulazanda</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Jeel} alt="Jeel" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Jeel</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Saluzi} alt="Saluzi Academy" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Saluzi Academy</p>
                        </div>
                    </a>
                </div>
                <div>
                    <a href="">
                        <div className='flex gap-1 items-center'>
                            <img src={Tega} alt="Tega Gadgets" width={64}/>
                            <p className='font-segoe font-normal text-[14px] leading-7 text-[#71717A]/60'>Tega Gadgets</p>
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