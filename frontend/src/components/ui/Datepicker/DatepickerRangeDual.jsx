import {useState,useLayoutEffect} from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './Datepicker.css';
import './DatepickerRangeDual.css';
import { LuCalendarRange } from "react-icons/lu";

function DatepickerRangeDual({setStart, setEnd, callback}) {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const handleChange = (dates) => {
        const [start, end] = dates;
        setStartDate(start);
        setEndDate(end);
        if (start && end) {
            callback({ start, end }); 
        }
    };
    useLayoutEffect(()=>{
        if(setStart){
            setStartDate(setStart);
            if(setEnd){
                setEndDate(setEnd);
            }
        }
    },[setStart,setEnd])
  return (
    <div className="my-datepicker-container date-picker-range-dual">
        <DatePicker
            selected={startDate}
            onChange={handleChange}
            startDate={startDate}
            endDate={endDate}
            selectsRange
            dateFormat="dd/MM/yyyy" 
            // inline
            monthsShown={2}
            shouldCloseOnSelect={true}
        />
        <div className='my-datepicker-icon-container'>
            <LuCalendarRange className='my-datepicker-icon' />
        </div>
    </div>
  )
}

export default DatepickerRangeDual