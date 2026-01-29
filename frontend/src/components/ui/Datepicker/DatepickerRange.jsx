import { useState,useLayoutEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './Datepicker.css';
import { LuCalendarRange } from "react-icons/lu";

function DatepickerRange({setStart,setEnd,callback,highlight=true,rounded=false}) {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    const roundstyle = rounded ?'[&_input]:rounded-lg':'';
    const highlightStyle = highlight ?'': 'no-highlight';

    useLayoutEffect(()=>{
        if(setStart){
            setStartDate(setStart);
            if(setEnd){
                setEndDate(setEnd);
            }
        }
    },[setStart,setEnd])
    const handleDateChange = (dates) => {
        const [start, end] = dates;
        setStartDate(start);
        setEndDate(end);
        if (start && end) {
            callback({ start, end });
        }
    };
  return (
    <div className={`my-datepicker-container ${roundstyle}`}>
        <DatePicker
            selected={startDate}
            onChange={handleDateChange}
            startDate={startDate}
            endDate={endDate}
            selectsRange
            dateFormat="dd/MM/yyyy"
            placeholderText="Select a date range"
        />
        <div className={`my-datepicker-icon-container ${highlightStyle}`}>
            <LuCalendarRange className='my-datepicker-icon' />
        </div>
    </div>
  )
}

export default DatepickerRange