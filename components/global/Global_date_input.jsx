'use client';
import React, { useEffect } from 'react';
import { useState } from 'react';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useDispatch, useSelector } from 'react-redux';
import { Calender, CalenderWhite } from '../../books-utilities/components/global/SVGS/AllSvgs';
import IconCalendar from '../icon/icon-calendar';
import moment from 'moment';

export default function Global_date_input({
    register,
    name,
    label,
    validation,
    placeholder,
    setValue,
    label_style,
    errors,
    type,
    disabled,
    className,
    defaultValue,
    errormsg,
    isFullWidth,
    isSVG,
    SVG_value,
    SVG_function,
}) {
    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : `${label ? label : 'This field'} is required`}` }) : {};

    const dispatch = useDispatch();
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const [date1, setDate1] = useState(() => defaultValue);

    // useEffect(() => {
    //     if (date1 && setValue) {
    //         setValue(name, date1);
    //     }
    // }, [setValue, name, date1]);

    // const onselect = (date) => {
    //     setDate1(date);
    // };

    useEffect(() => {
        if (defaultValue && setValue) {
            setValue(name, defaultValue);
        }
    }, [defaultValue, setValue, name]);
    // console.log(name, ":", required);

    return (
        <div className="flex flex-col ">
            {label && (
                <label htmlFor={name} className={label_style ? label_style : 'text-[13px] font-[400] dark:text-white' + ' ' + (validation ? 'text-danger' : '')}>
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    id={name}
                    defaultValue={defaultValue ? moment(defaultValue).format('YYYY-MM-DD') : ''}
                    type={type ? type : 'date'}
                    disabled={disabled ? disabled : false}
                    className={`${className ? className : `form-input mt-[2px]  w-full rounded-md  border dark:border-dark px-3 py-2 text-[14px]    font-[400] transition duration-200 hover:border-primary`} ${
                        isFullWidth && 'w-full'
                    } ${errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-white dark:bg-black dark:text-white'} ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    placeholder={placeholder ? placeholder : 'Enter text here...'}
                    {...register(name, settings)}
                />
                {type == 'date' ? <></> : <></>}

                <div className="w-fit">
                    <i className="absolute right-3 top-3 block cursor-pointer">
                        {' '}
                        <svg height="20" width="19" fill="none" viewBox="0 0 19 20" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1.58398 10.263C1.58398 7.27765 1.58398 5.78456 2.51182 4.85752C3.43886 3.92969 4.93194 3.92969 7.91732 3.92969H11.084C14.0694 3.92969 15.5624 3.92969 16.4895 4.85752C17.4173 5.78456 17.4173 7.27765 17.4173 10.263V11.8464C17.4173 14.8317 17.4173 16.3248 16.4895 17.2519C15.5624 18.1797 14.0694 18.1797 11.084 18.1797H7.91732C4.93194 18.1797 3.43886 18.1797 2.51182 17.2519C1.58398 16.3248 1.58398 14.8317 1.58398 11.8464V10.263Z"
                                stroke="currentColor"
                                strokeWidth="0.5"
                            />
                            <path d="M5.54297 3.92969V2.74219M13.4596 3.92969V2.74219M1.98047 7.88802H17.0221" stroke="currentColor" strokeLinecap="round" />
                            <path
                                d="M14.25 14.221C14.25 14.431 14.1666 14.6324 14.0181 14.7808C13.8697 14.9293 13.6683 15.0127 13.4583 15.0127C13.2484 15.0127 13.047 14.9293 12.8985 14.7808C12.7501 14.6324 12.6667 14.431 12.6667 14.221C12.6667 14.0111 12.7501 13.8097 12.8985 13.6612C13.047 13.5128 13.2484 13.4294 13.4583 13.4294C13.6683 13.4294 13.8697 13.5128 14.0181 13.6612C14.1666 13.8097 14.25 14.0111 14.25 14.221ZM14.25 11.0544C14.25 11.2643 14.1666 11.4657 14.0181 11.6142C13.8697 11.7626 13.6683 11.846 13.4583 11.846C13.2484 11.846 13.047 11.7626 12.8985 11.6142C12.7501 11.4657 12.6667 11.2643 12.6667 11.0544C12.6667 10.8444 12.7501 10.643 12.8985 10.4946C13.047 10.3461 13.2484 10.2627 13.4583 10.2627C13.6683 10.2627 13.8697 10.3461 14.0181 10.4946C14.1666 10.643 14.25 10.8444 14.25 11.0544ZM10.2917 14.221C10.2917 14.431 10.2083 14.6324 10.0598 14.7808C9.91133 14.9293 9.70996 15.0127 9.5 15.0127C9.29004 15.0127 9.08867 14.9293 8.94021 14.7808C8.79174 14.6324 8.70833 14.431 8.70833 14.221C8.70833 14.0111 8.79174 13.8097 8.94021 13.6612C9.08867 13.5128 9.29004 13.4294 9.5 13.4294C9.70996 13.4294 9.91133 13.5128 10.0598 13.6612C10.2083 13.8097 10.2917 14.0111 10.2917 14.221ZM10.2917 11.0544C10.2917 11.2643 10.2083 11.4657 10.0598 11.6142C9.91133 11.7626 9.70996 11.846 9.5 11.846C9.29004 11.846 9.08867 11.7626 8.94021 11.6142C8.79174 11.4657 8.70833 11.2643 8.70833 11.0544C8.70833 10.8444 8.79174 10.643 8.94021 10.4946C9.08867 10.3461 9.29004 10.2627 9.5 10.2627C9.70996 10.2627 9.91133 10.3461 10.0598 10.4946C10.2083 10.643 10.2917 10.8444 10.2917 11.0544ZM6.33333 14.221C6.33333 14.431 6.24993 14.6324 6.10146 14.7808C5.95299 14.9293 5.75163 15.0127 5.54167 15.0127C5.3317 15.0127 5.13034 14.9293 4.98187 14.7808C4.83341 14.6324 4.75 14.431 4.75 14.221C4.75 14.0111 4.83341 13.8097 4.98187 13.6612C5.13034 13.5128 5.3317 13.4294 5.54167 13.4294C5.75163 13.4294 5.95299 13.5128 6.10146 13.6612C6.24993 13.8097 6.33333 14.0111 6.33333 14.221ZM6.33333 11.0544C6.33333 11.2643 6.24993 11.4657 6.10146 11.6142C5.95299 11.7626 5.75163 11.846 5.54167 11.846C5.3317 11.846 5.13034 11.7626 4.98187 11.6142C4.83341 11.4657 4.75 11.2643 4.75 11.0544C4.75 10.8444 4.83341 10.643 4.98187 10.4946C5.13034 10.3461 5.3317 10.2627 5.54167 10.2627C5.75163 10.2627 5.95299 10.3461 6.10146 10.4946C6.24993 10.643 6.33333 10.8444 6.33333 11.0544Z"
                                fill="currentColor"
                            />
                        </svg>
                        {/* <IconCalendar className="h-4 w-4" /> */}
                    </i>
                </div>
            </div>

            {/* <Flatpickr value={date1} options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }} className="form-input" onChange={(date) => onselect(date)} /> */}

            {/* <input id={name} defaultValue={defaultValue ? defaultValue : ''} value={date1} type={type ? type : 'text'} className="hidden" {...register(name, settings)} /> */}

            {errors[name] && <span className="absolute text-[12px] text-red-500">{errors[name].message}</span>}
        </div>
    );
}
