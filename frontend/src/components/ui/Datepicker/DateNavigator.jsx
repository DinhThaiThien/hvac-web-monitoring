import { useState,useLayoutEffect } from 'react';
import DatePicker from 'react-datepicker';
import './Datepicker.css';
import 'react-datepicker/dist/react-datepicker.css';
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { addDays, subDays, isAfter, isBefore, isEqual} from 'date-fns';

function DatepickerMultiMode({setDate,callback,minDate,maxDate,disable = false,step=1,style}) {
    const [selectedDate, setSelectedDate] = useState(null);
    const handleDateChange=(date)=>{
        setSelectedDate(date);
        callback(date);
    }
    const handleAddDate = ()=>{
        if (!selectedDate) return; 
        const newDate = addDays(selectedDate, step);
        handleDateChange(newDate);
    }
    const handleSubDate = ()=>{
        if (!selectedDate) return; 
        const newDate = subDays(selectedDate, step);
        handleDateChange(newDate);
    }
    const isPrevDisabled = 
        disable || (
            minDate && selectedDate && (isBefore(selectedDate, addDays(minDate,1)) 
            || isEqual(selectedDate, minDate))
        );

    const isNextDisabled = 
        disable  || (
            maxDate && selectedDate && (isAfter(selectedDate, subDays(maxDate,1)) 
            || isEqual(selectedDate, maxDate))
        );
    useLayoutEffect(()=>{
        if(setDate){
            setSelectedDate(setDate);
        }
    },[setDate])
  return (
    <div 
        className='
            date-picker-with-button w-full max-w-75 flex items-center 
            gap-1 bg-(--fill-secondary) px-2 py-1 rounded-xl
        ' 
        style={style}
    >
        <button 
            className={`${isPrevDisabled&&'text-(--border-primary)'}`}
            disabled={isPrevDisabled}
            onClick={()=>handleSubDate()}
        >
            <IoIosArrowBack/>
        </button>
        <DatePicker
            selected={selectedDate}
            onChange={date => handleDateChange(date)} 
            dateFormat="dd/MM/yyyy" 
            placeholderText="Select a date" 
            minDate={minDate?minDate:null}
            maxDate={maxDate?maxDate:null}
            disabled = {disable}
            style={{width: '100%'}}
        />
        <button 
            className={`${isNextDisabled&&'text-(--border-primary)'}`}
            disabled={isNextDisabled}
            onClick={()=>handleAddDate()}
        >
            <IoIosArrowForward/>
        </button>
    </div>
  )
}

export default DatepickerMultiMode