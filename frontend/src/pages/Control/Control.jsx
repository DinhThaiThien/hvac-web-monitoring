import { FaMinus } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";

const Control = () => {
    return (
        <div className="w-full min-h-[calc(100vh-80px)] flex justify-center items-center">
            <div className="bg-(--fill-primary) rounded-2xl border border-(--border-primary) min-w-100">
                <div className="flex justify-center p-4 border-b border-(--border-primary)">
                    Control setpoint
                </div>
                <div className="w-full p-4 flex flex-col gap-2.5 [&>div]:w-full [&>div]:flex [&>div]:flex-col [&>div]:gap-1">
                    <div className="border-b border-(--border-primary)">
                        <div><p>PID tuning</p></div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="kp">Kp</label>
                                <p className="bg-[#EFF2F7] p-1">12.6</p>
                            </div>
                            <input
                                id="kp"
                                type="range"
                                className="w-full"
                                min={0}
                                max={30}
                                step={1}
                            />
                        </div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="ki">Ki</label>
                                <p className="bg-[#EFF2F7] p-1">12.6</p>
                            </div>
                            <input
                                id="ki"
                                type="range"
                                className="w-full"
                                min={0}
                                max={30}
                                step={1}
                            />
                        </div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="kd">Kd</label>
                                <p className="bg-[#EFF2F7] p-1">12.6</p>
                            </div>
                            <input
                                id="kd"
                                type="range"
                                className="w-full"
                                min={0}
                                max={30}
                                step={1}
                            />
                        </div>
                    </div>
                    <div className="">
                        <div><p>Setpoint setting</p></div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="temp-sp">Temp SP</label>
                                <div className="flex items-center gap-1.5">
                                    <button className="p-1"><FaMinus/></button>
                                    <p className="bg-[#EFF2F7] p-1">12.6</p>
                                    <button className="p-1"><IoMdAdd/></button>
                                </div>
                            </div>
                            <input
                                id="temp-sp"
                                type="range"
                                className="w-full"
                                min={0}
                                max={30}
                                step={1}
                            />
                        </div>
                        <div> 
                            <div className="flex items-center justify-between">
                                <label htmlFor="humid-sp">Humid SP</label>
                                <div className="flex items-center gap-1.5">
                                    <button className="p-1"><FaMinus/></button>
                                    <p className="bg-[#EFF2F7] p-1">12.6</p>
                                    <button className="p-1"><IoMdAdd/></button>
                                </div>
                            </div>
                            <input
                                id="humid-sp"
                                type="range"
                                className="w-full"
                                min={0}
                                max={30}
                                step={1}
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