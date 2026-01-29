import {useState,useLayoutEffect} from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './Datepicker.css';
import { FaCalendarAlt } from "react-icons/fa";

function DatepickerMonth({setMonth, callback}) {
    const [startDate, setStartDate] = useState(new Date());
    const handleChangeMonth=(date)=>{
      setStartDate(date);
      callback(date.getMonth()+1);
    }
    useLayoutEffect(()=>{
      if(setMonth){
        setStartDate(setMonth);
      }
    },[setMonth]);
    return (
      <div className='my-datepicker-container'>
        <DatePicker
          selected={startDate}
          onChange={(date) => handleChangeMonth(date)}
          dateFormat="MM/yyyy"
          showMonthYearPicker
        />
        <div className='my-datepicker-icon-container'>
          <FaCalendarAlt className='my-datepicker-icon'/>
        </div>
      </div>
    )
}

export default DatepickerMonth