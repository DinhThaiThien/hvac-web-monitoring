import { useState, useLayoutEffect } from 'react';
import DatePicker from 'react-datepicker';
import './Datepicker.css';
import 'react-datepicker/dist/react-datepicker.css';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { addYears, subYears, isAfter, isBefore, isEqual } from 'date-fns';

const YearNavigator = ({ setYear, callback, minYear, maxYear, disable = false, style }) => {
    const [selectedYear, setSelectedYear] = useState(null);

    const handleYearChange = (date) => {
        setSelectedYear(date);
        callback(date);
    };

    const handleAddYear = () => {
        if (!selectedYear) return;
        const newDate = addYears(selectedYear, 1);
        handleYearChange(newDate);
    };

    const handleSubYear = () => {
        if (!selectedYear) return;
        const newDate = subYears(selectedYear, 1);
        handleYearChange(newDate);
    };

    const isPrevDisabled =
        disable || (
            minYear && selectedYear && (
                isBefore(selectedYear, addYears(minYear, 1)) || isEqual(selectedYear, minYear)
            )
        );

    const isNextDisabled =
        disable || (
            maxYear && selectedYear && (
                isAfter(selectedYear, subYears(maxYear, 1)) || isEqual(selectedYear, maxYear)
            )
        );

    useLayoutEffect(() => {
        if (setYear) {
            setSelectedYear(setYear);
        }
    }, [setYear]);

    return (
        <div
            className='
                date-picker-with-button w-full max-w-[300px] flex items-center 
                gap-1 bg-(--gps-fill-secondary) px-2 py-1 rounded-xl
            '
            style={style}
        >
            <button
                className={`${isPrevDisabled && 'text-(--gps-border-primary)'}`}
                disabled={isPrevDisabled}
                onClick={handleSubYear}
            >
                <IoIosArrowBack />
            </button>
            <DatePicker
                selected={selectedYear}
                onChange={(date) => handleYearChange(date)}
                placeholderText="Select a year"
                minDate={minYear || null}
                maxDate={maxYear || null}
                disabled={disable}
                style={{ width: '100%' }}
                dateFormat="yyyy"
                showYearPicker
            />
            <button
                className={`${isNextDisabled && 'text-(--gps-border-primary)'}`}
                disabled={isNextDisabled}
                onClick={handleAddYear}
            >
                <IoIosArrowForward />
            </button>
        </div>
    );
};

export default YearNavigator;
