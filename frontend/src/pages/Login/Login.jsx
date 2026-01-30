import bgImg from '../../assets/bg/login-bg.png';
import tdtuLogo from '../../assets/logo/logo-tdt.png';
import { useNavigate } from 'react-router-dom';
import { MdHvac as HVACIcon} from "react-icons/md";
import { BsCpuFill as PLCIcon} from "react-icons/bs";
import { LuRadioTower as IotIcon} from "react-icons/lu";
import { SiStmicroelectronics as EmbeddedIcon} from "react-icons/si";

const Login = () => {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col xl:flex-row xl:h-screen">
            <div className="flex-1 h-full relative overflow-hidden group">
                <img
                    src={bgImg}
                    alt="login-bg"
                    className="w-full h-full object-cover transition-transform duration-10000 ease-out group-hover:scale-110 scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                <div className='absolute top-0 h-full left-0 flex flex-col justify-between w-full p-5 md:p-12 z-10'>
                    <img
                        src={tdtuLogo}
                        alt='tdtu-logo'
                        className='w-1/4 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]'
                    />
                    <div className="mb-5 md:mb-20">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-8 h-0.5 bg-cyan-500 animate-pulse"></span>
                            <span className="text-cyan-400 tracking-[0.3em] text-sm font-light">SMART HVAC SYSTEM</span>
                            <span className="w-8 h-0.5 bg-cyan-500 animate-pulse"></span>
                        </div>
                        <h1 className='text-4xl md:text-7xl text-white font-bold leading-tight'>
                            GRADUATION <br /> 
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-cyan-100 to-cyan-500">
                                PROJECT
                            </span>
                        </h1>
                        <div className="flex gap-4 mt-6 text-slate-400 text-xs tracking-widest font-mono">
                            <span className="border border-slate-700 px-2 py-1 rounded">DINH THAI THIEN</span>
                            <span className="border border-slate-700 px-2 py-1 rounded">419H0054</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex-1 h-full flex flex-col justify-center">
                <div className='w-full flex flex-col gap-10 sm:gap-20 items-center p-5 sm:p-10'>
                    <h2 className='text-3xl md:text-5xl font-semibold text-(--color-primary)'>
                        DESIGN OF A SMART HVAC CONTROL AND MONITORING SYSTEM USING PLC AND IOT
                    </h2>
                    <div className='max-w-full overflow-y-auto no-scrollbar'>
                        <div className='
                            flex gap-3 sm:gap-5 [&_div]:w-25 [&_div]:h-25 [&_div]:flex [&_div]:flex-col [&_div]:justify-between [&_div]:items-center [&_div]:border-2 [&_div]:transition-all
                            [&_div]:border-(--color-primary) [&_div]:rounded-2xl [&_p]:text-(--color-primary) [&_div]:gap-2 [&_div]:p-3 [&_div]:hover:scale-105
                        '>
                            <div>
                                <HVACIcon className='text-5xl'/>
                                <p>HVAC</p>
                            </div>
                            <div>
                                <EmbeddedIcon className='text-5xl'/>
                                <p>Embedded</p>
                            </div>
                            <div>
                                <PLCIcon className='text-4xl'/>
                                <p>PLC</p>
                            </div>
                            <div>
                                <IotIcon className='text-4xl'/>
                                <p>Iot</p>
                            </div>
                        </div>
                    </div>
                    <button 
                        className="
                            group relative inline-flex px-4.5 py-2.5 items-center justify-center overflow-hidden rounded-2xl
                            bg-(--color-primary) font-medium text-neutral-200 transition hover:scale-110"
                        onClick={()=>navigate('/monitor')}
                    >
                        <span>Open Dashboard</span>
                        <div 
                            className="
                                absolute inset-0 flex h-full w-full justify-center transform-[skew(-12deg)_translateX(-100%)] 
                                group-hover:duration-1000 group-hover:transform-[skew(-12deg)_translateX(100%)]
                            "
                        >
                            <div className="relative h-full w-8 bg-white/20"></div>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Login