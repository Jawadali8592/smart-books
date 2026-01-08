'use client';
import React, { useEffect, useState } from 'react';
import { Calender, CalenderWhite } from '../../books-utilities/components/global/SVGS/AllSvgs';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useSelector } from 'react-redux';

export default function GlobalTextInput({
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

    useEffect(() => {
        if (defaultValue && setValue) {
            setValue(name, defaultValue);
        }
    }, [defaultValue, setValue, name]);

    // console.log(name, ":", required);
    return (
        <div className="flex flex-col ">
            {label && (
                <label htmlFor={name} className={label_style ? label_style : 'text-[14px] font-[600] text-black dark:text-white' + ' ' + (validation ? 'text-danger' : '')}>
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    id={name}
                    defaultValue={defaultValue ? defaultValue : ''}
                    type={type ? type : 'text'}
                    disabled={disabled ? disabled : false}
                    className={`${className ? className : 'form-input mt-[2px] w-full  rounded-md  border   px-3 py-2 text-[14px]    font-[400] transition duration-200 dark:border-dark hover:border-primary'} ${
                        isFullWidth && 'w-full'
                    }  ${errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : ' dark:bg-black dark:text-white'} ${
                        disabled ? 'cursor-not-allowed bg-gray-200' : 'cursor-pointer'
                    }`}
                    placeholder={placeholder ? placeholder : 'Enter text here...'}
                    {...register(name, settings)}
                />
                {type == 'date' ? <></> : <></>}

                {isSVG && (
                    // <div className="w-fit relative">
                    <i onClick={SVG_function} className="absolute right-[5px] top-[5px] block cursor-pointer">
                        {SVG_value}
                    </i>
                    // </div>
                )}
            </div>

            {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
        </div>
    );
}
