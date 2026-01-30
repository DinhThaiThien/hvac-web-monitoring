import { useState, useEffect } from "react";
import { FaMinus } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";
import formatToast from "../../components/ui/Toast/Toast";

const MIN_KP = 1;
const MAX_KP = 30;
const MIN_KI = 0;
const MAX_KI = 5;
const MIN_KD = 0;
const MAX_KD = 5;
const MIN_TEMP = 20;
const MAX_TEMP = 40;
const MIN_HM= 60;
const MAX_HM = 80;

const Control = () => {
    const [currentValue,setCurrentValue] = useState({
        kp : 3,
        ki : 4,
        kd : 1,
        tempSp: 30,
        humidSp: 67
    })
    const handleAdjust = (feild,operate)=>{
        const step = 1;
        setCurrentValue(p=>{
            const feildOldValue = p[feild];
            let feildNewValue;
            if(operate=='inc'){
                feildNewValue = feildOldValue + step;
            }else{
                feildNewValue = feildOldValue - step;
            }
            return {
                ...p,
                [feild]: feildNewValue
            }

        })
    }
    const getLiveData = ()=>{
        fetch('/api/monitor/live')
        .then(res => res.json())
        .then(payload => {
            if (payload.success) {
                const data = payload.data;
                const formattedData = {
                    kp : data.kp,
                    ki : data.ki,
                    kd : data.kd,
                    tempSp: data.tempSp,
                    humidSp: data.humidSp
                }
                setCurrentValue(formattedData);
            }else{
                formatToast.requestFailed();
            }
        })
        .catch(e => {
            console.log(e);
            formatToast.requestError();
        })
    }
    useEffect(() => {
        getLiveData();
    }, []);
    return (
        <div className="w-full min-h-[calc(100vh-80px)] flex justify-center items-center">
            <div className="bg-(--fill-primary) rounded-2xl border border-(--border-primary) w-[95%]  md:w-auto min-w-auto md:min-w-100">
                <div className="flex justify-center p-4 border-b border-(--border-primary)">
                    Control setpoint
                </div>
                <div className="w-full p-4 flex flex-col gap-2.5 [&>div]:w-full [&>div]:flex [&>div]:flex-col [&>div]:gap-1">
                    <div className="border-b border-(--border-primary)">
                        <div><p>PID tuning</p></div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="kp">Kp</label>
                                <p className="bg-[#EFF2F7] p-1">{currentValue.kp}</p>
                            </div>
                            <input
                                id="kp"
                                type="range"
                                className="w-full"
                                min={MIN_KP}
                                max={MAX_KP}
                                step={0.1}
                                value={currentValue.kp}
                                onChange={(e)=>setCurrentValue(p=>({...p,kp: e.target.value}))}
                            />
                        </div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="ki">Ki</label>
                                <p className="bg-[#EFF2F7] p-1">{currentValue.ki}</p>
                            </div>
                            <input
                                id="ki"
                                type="range"
                                className="w-full"
                                min={MIN_KI}
                                max={MAX_KI}
                                step={0.1}
                                value={currentValue.ki}
                                onChange={(e)=>setCurrentValue(p=>({...p,ki: e.target.value}))}
                            />
                        </div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="kd">Kd</label>
                                <p className="bg-[#EFF2F7] p-1">{currentValue.kd}</p>
                            </div>
                            <input
                                id="kd"
                                type="range"
                                className="w-full"
                                min={MIN_KD}
                                max={MAX_KD}
                                step={0.1}
                                value={currentValue.kd}
                                onChange={(e)=>setCurrentValue(p=>({...p,kd: e.target.value}))}
                            />
                        </div>
                    </div>
                    <div className="">
                        <div><p>Setpoint setting</p></div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="temp-sp">Temp SP</label>
                                <div className="flex items-center gap-1.5">
                                    <button 
                                        className="p-1"
                                        onClick={()=>handleAdjust('tempSp','dec')}
                                    >
                                        <FaMinus/>
                                    </button>
                                    <p className="bg-[#EFF2F7] p-1">{currentValue.tempSp}</p>
                                    <button 
                                        className="p-1"
                                        onClick={()=>handleAdjust('tempSp','inc')}
                                    >
                                        <IoMdAdd/>
                                    </button>
                                </div>
                            </div>
                            <input
                                id="temp-sp"
                                type="range"
                                className="w-full"
                                min={MIN_TEMP}
                                max={MAX_TEMP}
                                step={1}
                                value={currentValue.tempSp}
                                onChange={(e)=>setCurrentValue(p=>({...p,tempSp: e.target.value}))}
                            />
                        </div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="humid-sp">Humid SP</label>
                                <div className="flex items-center gap-1.5">
                                    <button 
                                        className="p-1"
                                        onClick={()=>handleAdjust('humidSp','dec')}
                                    >
                                        <FaMinus/>
                                    </button>
                                    <p className="bg-[#EFF2F7] p-1">{currentValue.humidSp}</p>
                                    <button 
                                        className="p-1"
                                        onClick={()=>handleAdjust('humidSp','inc')}
                                    >
                                        <IoMdAdd/>
                                    </button>
                                </div>
                            </div>
                            <input
                                id="humid-sp"
                                type="range"
                                className="w-full"
                                min={MIN_HM}
                                max={MAX_HM}
                                step={1}
                                value={currentValue.humidSp}
                                onChange={(e)=>setCurrentValue(p=>({...p,humidSp: e.target.value}))}
                            />
                        </div>
                    </div>
                </div>
                <div className="p-4">
                    <button className="w-full px-4 py-2.5 bg-(--color-primary) rounded-xl text-white">
                        Apply change
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Control