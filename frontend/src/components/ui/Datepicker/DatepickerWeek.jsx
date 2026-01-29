import {useState} from 'react';
import DatePicker from 'react-datepicker';
import './Datepicker.css'
import 'react-datepicker/dist/react-datepicker.css';
import { FaCalendarAlt } from "react-icons/fa";

function DatepickerWeek({callback}) {
    const [startDate, setStartDate] = useState(new Date());
    const getWeekNumber = (d) => {
        const startDate = new Date(d.getFullYear(), 0, 1);
        const days = Math.floor((d - startDate) / (24 * 60 * 60 * 1000));
        const weekNumber = Math.ceil((days + startDate.getDay() + 1) / 7)-1;
        return weekNumber;
    };
    const handleWeekChange=(date)=>{
        setStartDate(date);
        callback(getWeekNumber(date));
    }
    return (
        <div className='my-datepicker-container'>
            <DatePicker
                selected={startDate}
                onChange={(date) => handleWeekChange(date)}
                dateFormat="I/R"
                // locale="en-GB"
                showWeekNumbers
                showWeekPicker
            />
            <div className='my-datepicker-icon-container'>
                <FaCalendarAlt className='my-datepicker-icon'/>
            </div>
        </div>
    );
}

export default DatepickerWeek