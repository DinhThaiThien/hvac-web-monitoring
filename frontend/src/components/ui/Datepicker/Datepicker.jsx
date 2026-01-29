import {useState,useLayoutEffect} from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './Datepicker.css';
import { FaCalendarAlt } from "react-icons/fa";

function Datepicker({setDate,callback,highlight=true,rounded=false}) {
    const [selectedDate, setSelectedDate] = useState(null);
    const handleDateChange=(date)=>{
        setSelectedDate(date);
        callback(date);
    }
    const roundstyle = rounded ?'[&_input]:rounded-lg':'';
    const highlightStyle = highlight ?'': 'no-highlight';

    useLayoutEffect(()=>{
        if(setDate){
            setSelectedDate(setDate);
        }
    },[setDate])
  return (
    <div className={`my-datepicker-container ${roundstyle}`}>
        <DatePicker
            selected={selectedDate}
            onChange={date => handleDateChange(date)} 
            dateFormat="dd/MM/yyyy" 
            placeholderText="Select a date" 
        />
        <div className={`my-datepicker-icon-container ${highlightStyle}`}>
            <FaCalendarAlt className='my-datepicker-icon'/>
        </div>
    </div>
  )
}

export default Datepicker