'use client';
import React from 'react';
import { Calender, CalenderWhite } from '../../books-utilities/components/global/SVGS/AllSvgs';

export default function Global_textarea_input({ register, name, label, validation, placeholder, label_style, errors, type, disabled, className, defaultValue, rows, cols, errormsg }) {
    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : `${label ? label : 'This field'} is required`}` }) : {};
    // console.log(name, ":", required);
    return (
        <div className="relative flex flex-col">
            {label && (
                <label htmlFor={name} className={label_style ? label_style : 'text-[14px] dark:text-dark-light font-[400] ' + ' ' + (validation ? 'text-danger' : '')}>
                    {label}
                </label>
            )}
            {/* <div className="relative"> */}
            <textarea
                name=""
                id={name}
                defaultValue={defaultValue ? defaultValue : ''}
                type={type ? type : 'text'}
                disabled={disabled ? disabled : false}
                rows={rows ?? '5'}
                cols={cols ?? '30'}
                className={`${
                    className
                        ? className
                        : 'form-input mt-[10px] block w-full cursor-pointer rounded-[8px] p-[12px] text-[12px] border font-[400] text-[#252525]  transition duration-200  hover:border-primary '
                } ${errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-transparent dark:bg-black dark:text-white'}`}
                placeholder={placeholder ? placeholder : 'Enter text here...'}
                {...register(name, settings)}
            ></textarea>

            {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
        </div>
    );
}
