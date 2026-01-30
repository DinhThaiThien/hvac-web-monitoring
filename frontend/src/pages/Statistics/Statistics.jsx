import { useState, useEffect } from 'react';
import TableWrapper from '../../components/ui/TableWrapper/TableWrapper';
import DateNavigator from '../../components/ui/Datepicker/DateNavigator';
import { format } from 'date-fns';
import formatToast from '../../components/ui/Toast/Toast';
import { exportArrayToCsv } from '../../utils/exportFileFromData.utl';
import Paginate from '../../components/ui/Paginate/Paginate';
const MAX_ITEM_PER_PAGE = 50;

const Statistics = () => {
    const today = new Date();
    const [data,setData] = useState([]);
    const [date,setDate] = useState(today);
    const [currentPage,setCurrentPage] = useState(1);
    const [totalItems,setTotalItem] = useState(MAX_ITEM_PER_PAGE);

    const countData = ()=>{
        const dateFormatted = format(date,'yyyy-MM-dd');
        fetch(`/api/monitor/count?date=${dateFormatted}`)
        .then(res => res.json())
        .then(payload => {
            if (payload.success) {
                setTotalItem(payload.data);            
            }else{
                formatToast.requestFailed();
            }
        })
        .catch(e => {
            console.log(e);
            formatToast.requestError();
        })
    }
    const getDateData = ()=>{
        const dateFormatted = format(date,'yyyy-MM-dd');
        fetch(`/api/monitor/date?date=${dateFormatted}&page=${currentPage}`)
        .then(res => res.json())
        .then(payload => {
            if (payload.success) {
                setData(payload.data);            
            }else{
                formatToast.requestFailed();
            }
        })
        .catch(e => {
            console.log(e);
            formatToast.requestError();
        })
    }
    const handleExport = ()=>{
        if(data.length === 0){
            formatToast.error('No data to export');
            return
        }
        exportArrayToCsv(data);
    }
    useEffect(() => {
        countData();
        //eslint-disable-next-line
    }, [date]);
    useEffect(()=>{
        getDateData();
        //eslint-disable-next-line
    },[date,currentPage])
    return (
        <div className="flex flex-col-reverse lg:flex-row gap-5">
            <div className="flex-1 bg-(--fill-primary) rounded-2xl border border-(--border-primary)">
                <div className='p-4 border-b border-(--border-primary) flex justify-center items-center'>
                    Data table
                </div>
                <div className='w-full p-4 max-h-180 overflow-y-auto'>
                    <TableWrapper>
                        <table>
                            <thead>
                                <tr>
                                    <th>Time</th>
                                    <th>Kp</th>
                                    <th>Ki</th>
                                    <th>Kd</th>
                                    <th>Temp SP</th>
                                    <th>Humid SP</th>
                                    <th>Temp PV</th>
                                    <th>Humid PV</th>
                                    <th>CO2 PV</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    data.length > 0
                                    ?data.map((item) => (
                                        <tr 
                                            key={item.time}
                                        >
                                            <td>{item.time}</td>
                                            <td>{item.kp}</td>
                                            <td>{item.ki}</td>
                                            <td>{item.kd}</td>
                                            <td>{item.tempSp}</td>
                                            <td>{item.humidSp}</td>
                                            <td>{item.temp}</td>
                                            <td>{item.humid}</td>
                                            <td>{item.co2}</td>
                                        </tr>
                                    ))
                                    :<tr>
                                        <td colSpan={9}>
                                            <p className='w-full text-center'>
                                                No data was found
                                            </p>
                                        </td>
                                    </tr>
                                }
                            </tbody>
                            </table>
                    </TableWrapper>
                </div>
                <div>
                    <Paginate
                        totalItems={totalItems}
                        itemsPerPage={MAX_ITEM_PER_PAGE}
                        onPageChange={(page)=>setCurrentPage(page)}
                    />
                </div>
            </div>
            <div className="w-full md:w-100 bg-(--fill-primary) rounded-2xl border border-(--border-primary) p-4 flex flex-col items-center gap-3">
                <DateNavigator
                    setDate={date}
                    callback={(date)=>setDate(date)}
                    maxDate={today}
                />
                <div className='flex flex-col gap-2'>
                    <p className='text-sm'>*Export data in the current date to csv file format</p>
                    <button 
                        className='w-full px-4 py-2.5 bg-(--color-primary) rounded-xl text-white'
                        onClick={()=>handleExport()}
                    >
                        Export table
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Statistics