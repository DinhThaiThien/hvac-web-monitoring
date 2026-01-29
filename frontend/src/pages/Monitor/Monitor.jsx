import { useState, useRef, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,ReferenceLine } from 'recharts';
import { LiaTemperatureHighSolid as TempIcon} from "react-icons/lia";
import { WiHumidity as HumidIcon} from "react-icons/wi";
import { MdCo2 as CO2Icon} from "react-icons/md";
import { BsFan } from "react-icons/bs";
import { BsThermometerSnow } from "react-icons/bs";
import { FaWind } from "react-icons/fa6";
import ToggleButton from '../../components/ui/ToggleButton/ToggleButton';
import formatToast from '../../components/ui/Toast/Toast';

const data = [
    { time: '08:00', temp: 24, humid: 55, co2: 400 },
    { time: '09:00', temp: 26, humid: 52, co2: 450 },
    { time: '10:00', temp: 28, humid: 48, co2: 600 },
    { time: '11:00', temp: 27, humid: 50, co2: 550 },
    { time: '12:00', temp: 25, humid: 58, co2: 420 },
    { time: '13:00', temp: 24, humid: 60, co2: 410 },
];
const exportFormats = [
    {name : '.png', value: 'png'},
    {name : '.csv', value: 'csv'},
    {name : '.xlsx', value: 'xlsx'},
]
const liveDataInit = {
    time : '',
    kp: '-',
    ki: '-',
    kd: '-',
    tempSp: '-',
    humidSp: '-',
    temp: '-',
    humid: '-',
    co2 : '-',
    actuator: {
        tec : false,
        humid: false,
        fanL : false,
        fanR: false
    }
}
const Monitor = () => {
    const mountedRef = useRef(true);
    const [display,setDisplay] = useState({
        temp: true,
        humid: true,
        co2: true,
        tempSp: false,
        humidSp: false,
        legend: true,
        label: true
    })
    const [exportType,setExportType] = useState(null);
    const [liveData,setLiveData] = useState(liveDataInit);
    const [dateData,setDateData] = useState([]);
    const handleToggleButton=(field)=>{
        setDisplay(p=>({
            ...p,
            [field] : !p[field]
        }))
    }
    console.log(liveData);
    const getLiveData = ()=>{
        fetch('/api/monitor/live')
        .then(res => res.json())
        .then(payload => {
            if (payload.success) {
                const data = payload.data;
                console.log(data);
                const formattedActuator = {
                    tec:   Boolean(data.actuator & (1 << 0)),
                    humid: Boolean(data.actuator & (1 << 1)),
                    fanL: Boolean(data.actuator & (1 << 2)),
                    fanR: Boolean(data.actuator & (1 << 3)),
                }
                const formattedData = {
                    ...data,
                    actuator: {
                        ...formattedActuator
                    }
                }
                setLiveData(formattedData);
            }else{
                formatToast.requestFailed();
            }
            // if (timeoutRef.current) {
            //     clearTimeout(timeoutRef.current);
            // }
            // timeoutRef.current = setTimeout(getLiveData, interval);
        })
        .catch(e => {
            console.log(e);
            formatToast.requestError();
        })
    }
    useEffect(() => {
        mountedRef.current = true;
        getLiveData();
        return () => {
            mountedRef.current = false;
            // if (timeoutRef.current) {
            //     clearTimeout(timeoutRef.current);
            // }
        }
        // eslint-disable-next-line
    }, []);
    return (
        <div className='flex gap-5 p-5'>
            <div className='flex-1 flex flex-col gap-2'>
                <div className='rounded-2xl border border-(--border-primary) bg-(--fill-primary)'>
                    <div className='px-3 pt-6 pb-3'>
                        <div className='flex items-center justify-between bg-[#29323F] px-5 py-2.5 rounded-3xl'>
                            <div className='bg-[#0AC907] px-4 py-1 rounded-[22px]'>
                                Room 1
                            </div>
                            <div className='flex items-center gap-4'>
                                <div className='flex items-center gap-2'> 
                                    <p className='text-(--text-primary)'>Temp setpoint: </p> 
                                    <p className='text-white'>{liveData.tempSp} &deg;C</p>
                                </div>
                                <div className='flex items-center gap-2'> 
                                    <p className='text-(--text-primary)'>Humid setpoint: </p> 
                                    <p className='text-white'>{liveData.humidSp} %</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='w-full h-120  flex items-center '>
                        <div className='
                            relative [&>div]:absolute [&>div]:flex [&>div]:flex-col [&>div]:justify-center [&>div]:items-center 
                            [&>div]:border-3 [&>div]:bg-[#F5F1EE] h-80 min-w-200 w-full [&>div]:gap-2
                        '>
                            <div className={`w-[45%] left-[5%] top-[20%] h-0 bg-(--border-primary) ${liveData.actuator.fanL?'border-blue-500':'border-(--border-primary)'}`}/>
                            <div className={`w-[45%] left-[5%] bottom-[20%] h-0 bg-(--border-primary) ${liveData.actuator.fanR?'border-red-500':'border-(--border-primary)'}`}/>
                            <div className={`w-[45%] left-[50%] top-[50%] h-0 bg-(--border-primary) ${liveData.actuator.fanR||liveData.actuator.fanL?'border-green-500':'border-(--border-primary)'}`}/>
                            
                            <div className={`w-30 h-full rounded-2xl left-[5%] ${liveData.actuator.tec?'border-green-500':'border-(--border-primary)'}`}>
                                <p>TEC</p>
                                <BsThermometerSnow className='text-3xl'/>
                            </div>
                            <div className={`size-30 rounded-full top-[20%] left-[27.5%] -translate-y-1/2 -translate-x-1/2 ${liveData.actuator.fanL?'border-green-500':'border-(--border-primary)'}`}>
                                <p className='text-sm'>Fan left</p>
                                <BsFan className='text-3xl'/>
                            </div>
                            <div className={`size-30 rounded-full bottom-[20%] left-[27.5%] translate-y-1/2 -translate-x-1/2 ${liveData.actuator.fanR?'border-green-500':'border-(--border-primary)'}`}>
                                <p className='text-sm'>Fan right</p>
                                <BsFan className='text-3xl'/>
                            </div>
                            <div className={`w-30 h-full border-green-500 rounded-2xl left-[50%] -translate-x-1/2 ${liveData.actuator.fanL||liveData.actuator.fanR?'border-green-500':'border-(--border-primary)'}`}>
                                <p className='text-sm'>Mixing chamber</p>
                                <FaWind className='text-3xl'/>
                            </div>
                            <div className={`size-30 rounded-full top-1/2 left-[72.5%] -translate-x-1/2 -translate-y-1/2 ${liveData.actuator.humid?'border-green-500':'border-(--border-primary)'}`}>
                                <p className='text-sm'>Humidifier</p>
                                <HumidIcon className='text-4xl'/>
                            </div>
                            <div className={`w-30 h-full border-green-500 rounded-2xl right-[5%]`}>
                                <p className='text-sm text-center'>Simulation chamber</p>
                                <div className='flex items-center gap-1'>
                                    <TempIcon className='text-xl'/>
                                    <p className='text-xl'>{liveData.temp} <span className='text-sm'>&deg;C</span></p>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <HumidIcon className='text-2xl'/>
                                    <p className='text-xl'>{liveData.humid} <span className='text-sm'>%</span></p>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <CO2Icon className='text-4xl'/>
                                    <p className='text-xl'>{liveData.co2} <span className='text-sm'>ppm</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='w-full h-120 rounded-2xl p-5 border border-(--border-primary) bg-(--fill-primary)'>
                    {
                        dateData.length > 0
                        ?<ResponsiveContainer width="100%" height="100%">
                            <LineChart data={dateData} margin={{ top: 15, right: 5, left: 5, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis 
                                    dataKey="time" 
                                    stroke="#94a3b8" 
                                    tick={{ fill: '#94a3b8' }} 
                                    tickLine={false}
                                />
                                <YAxis 
                                    yAxisId="left" 
                                    orientation="left" 
                                    stroke="#3b82f6" 
                                    label={display.label?{ value: '°C / %', angle: -90, position: 'insideLeft', fill: '#3b82f6' }:{}}
                                />
                                <YAxis 
                                    yAxisId="right" 
                                    orientation="right" 
                                    stroke="#10b981" 
                                    label={display.label?{ value: 'ppm', angle: 90, position: 'insideRight', fill: '#10b981' }:{}}
                                />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ fontSize: '12px' }}
                                />
                                {
                                    display.legend &&
                                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                }
                                {
                                    display.temp &&
                                    <Line 
                                        yAxisId="left"
                                        type="monotone" 
                                        dataKey="temp" 
                                        name="Temp (°C)" 
                                        stroke="#f97316" 
                                        strokeWidth={3}
                                        dot={{ r: 4 }}
                                        activeDot={{ r: 8 }} 
                                    />
                                }
                                {
                                    display.humid &&
                                    <Line 
                                        yAxisId="left"
                                        type="monotone" 
                                        dataKey="humid" 
                                        name="Humid (%)" 
                                        stroke="#3b82f6" 
                                        strokeWidth={3}
                                        dot={{ r: 4 }} 
                                    />
                                }
                                {
                                    display.co2 &&
                                    <Line 
                                        yAxisId="right"
                                        type="monotone" 
                                        dataKey="co2" 
                                        name="CO2 (ppm)" 
                                        stroke="#10b981" 
                                        strokeWidth={3}
                                        dot={{ r: 4 }} 
                                    />
                                }
                                {
                                    display.tempSp &&
                                    <ReferenceLine 
                                        yAxisId="left" 
                                        y={30} 
                                        stroke="red" 
                                        label={{ value: 'Temp setpoint', fill: 'red', position: 'top' }} 
                                        strokeDasharray="3 3" 
                                    />
                                }
                                {
                                    display.humidSp &&
                                    <ReferenceLine 
                                        yAxisId="left" 
                                        y={30} 
                                        stroke="blue" 
                                        label={{ value: 'Humid setpoint', fill: 'blue', position: 'top' }} 
                                        strokeDasharray="3 3" 
                                    />
                                }
                            </LineChart>
                        </ResponsiveContainer>
                        :<div className='w-full h-full flex justify-center items-center'>
                            <p>No data was found</p>
                        </div>
                    }
                </div>
            </div>
            <div className='w-100 bg-(--fill-primary) rounded-2xl border border-(--border-primary)'>
                <div className='border-b border-(--border-primary) p-4'>
                    <p>Display options</p>
                </div>
                <div className='p-4 [&>div]:flex [&>div]:flex-col [&>div]:gap-3 [&>div]:py-2.5'>
                    <div className='border-b border-(--border-primary)'>
                        <div className='flex items-center justify-between'>
                            <p>Temperature</p>
                            <ToggleButton
                                state={display.temp}
                                switchId={'temp-line'}
                                width={40}
                                handleToggle={()=>handleToggleButton('temp')}
                            />
                        </div>
                        <div className='flex items-center justify-between'>
                            <p>Humidity</p>
                            <ToggleButton
                                state={display.humid}
                                switchId={'humid-line'}
                                width={40}
                                handleToggle={()=>handleToggleButton('humid')}
                            />
                        </div>
                        <div className='flex items-center justify-between'>
                            <p>CO2</p>
                            <ToggleButton
                                state={display.co2}
                                switchId={'co2-line'}
                                width={40}
                                handleToggle={()=>handleToggleButton('co2')}
                            />
                        </div>
                    </div>
                    <div className='border-b border-(--border-primary)'>
                        <div className='flex items-center justify-between'>
                            <p>Temperature SP</p>
                            <ToggleButton
                                state={display.tempSp}
                                switchId={'temp-line-sp'}
                                width={40}
                                handleToggle={()=>handleToggleButton('tempSp')}
                            />
                        </div>
                        <div className='flex items-center justify-between'>
                            <p>Humidity SP</p>
                            <ToggleButton
                                state={display.humidSp}
                                switchId={'humid-line-sp'}
                                width={40}
                                handleToggle={()=>handleToggleButton('humidSp')}
                            />
                        </div>
                    </div>
                    <div className='border-b border-(--border-primary)'>
                        <div className='flex items-center justify-between'>
                            <p>Chart legend</p>
                            <ToggleButton
                                state={display.legend}
                                switchId={'legend'}
                                width={40}
                                handleToggle={()=>handleToggleButton('legend')}
                            />
                        </div>
                        <div className='flex items-center justify-between'>
                            <p>Chart labels</p>
                            <ToggleButton
                                state={display.label}
                                switchId={'labels'}
                                width={40}
                                handleToggle={()=>handleToggleButton('label')}
                            />
                        </div>
                    </div>
                    <div className=''>
                        <p>Chart export</p>
                        <div className='flex justify-around items-center [&_button]:p-5 [&_button]:border [&_button]:border-(--border-primary) [&_button]:rounded-xl'>
                            {
                                exportFormats.map((type,index)=>(
                                    <button 
                                        key={index}
                                        onClick={()=>setExportType(type.value)}
                                        className={type.value === exportType ?'border-(--color-primary)!':''}
                                    >
                                        {type.name}
                                    </button>
                                ))
                            }
                        </div>
                        <button className='w-full px-4 py-2.5 bg-(--color-primary) rounded-xl text-white'>
                            Export
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Monitor