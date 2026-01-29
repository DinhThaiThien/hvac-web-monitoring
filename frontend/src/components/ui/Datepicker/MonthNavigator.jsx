import { useState,useLayoutEffect } from 'react';
import DatePicker from 'react-datepicker';
import './Datepicker.css';
import 'react-datepicker/dist/react-datepicker.css';
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { addMonths,subMonths,isAfter, isBefore, startOfMonth, } from 'date-fns';

const MonthNavigator = ({setMonth,callback,minMonth,maxMonth,disable = false,style}) => {
    const [selectedMonth, setSelectedMonth] = useState(null);
    const handleMonthChange=(date)=>{
        setSelectedMonth(date);
        callback(date);
    }
    const handleAddMonth = ()=>{
        if (!selectedMonth) return; 
        const newDate = addMonths(selectedMonth, 1);
        handleMonthChange(newDate);
    }
    const handleSubMonth = ()=>{
        if (!selectedMonth) return; 
        const newDate = subMonths(selectedMonth, 1);
        handleMonthChange(newDate);
    }
    const isPrevDisabled = 
        disable || (
            minMonth && selectedMonth && (isBefore(startOfMonth(subMonths(selectedMonth,1)), startOfMonth(minMonth))) 
        );

    const isNextDisabled = 
        disable  || (
            maxMonth && selectedMonth && (isAfter(startOfMonth(addMonths(selectedMonth, 1)), startOfMonth(maxMonth)))
        );
    useLayoutEffect(()=>{
        if(setMonth){
            setSelectedMonth(setMonth);
        }
    },[setMonth])
    return (
        <div 
            className='
                date-picker-with-button w-full max-w-[300px] flex items-center 
                gap-1 bg-(--gps-fill-secondary) px-2 py-1 rounded-xl
            ' 
            style={style}
        >
            <button 
                className={`${isPrevDisabled&&'text-(--gps-border-primary)'}`}
                disabled={isPrevDisabled}
                onClick={()=>handleSubMonth()}
            >
                <IoIosArrowBack/>
            </button>
            <DatePicker
                selected={selectedMonth}
                onChange={date => handleMonthChange(date)} 
                placeholderText="Select a month" 
                minDate={minMonth?minMonth:null}
                maxDate={maxMonth?maxMonth:null}
                disabled = {disable}
                style={{width: '100%'}}
                dateFormat="MM/yyyy"
                showMonthYearPicker
            />
            <button 
                className={`${isNextDisabled&&'text-(--gps-border-primary)'}`}
                disabled={isNextDisabled}
                onClick={()=>handleAddMonth()}
            >
                <IoIosArrowForward/>
            </button>
        </div>
    )
}

export default MonthNavigator