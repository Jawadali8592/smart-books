'use client';
import React, { useEffect } from 'react';
import { Calender, CalenderWhite } from '../../books-utilities/components/global/SVGS/AllSvgs';
import useDisableNumberInputScroll from '@/books-utilities/utils/hooks/disable_number_scroll';

export default function Global_number_input({ register, name, label, validation, placeholder, setValue, label_style, readOnly, errors, type, disabled, className, defaultValue, errormsg, step }) {
    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : `${label ? label : 'This field'} is required`}` }) : {};

    useEffect(() => {
        if (defaultValue) {
            setValue(name, defaultValue);
        }
    }, [defaultValue, setValue, name]);

    useDisableNumberInputScroll();
    // console.log(name, ":", required);
    return (
        <div className="relative flex flex-col">
            {label && (
                <label htmlFor={name} className={label_style ? label_style : 'text-[14px] font-[600] text-black dark:text-white' + ' ' + (validation ? 'text-danger' : '')}>
                    {label}
                </label>
            )}
            {/* <div className="relative"> */}
            <input
                id={name}
                defaultValue={defaultValue ? defaultValue : ''}
                type={type ? type : 'number'}
                step={step ?? 'any'}
                disabled={disabled ? disabled : false}
                readOnly={readOnly ? readOnly : false}
                className={`${className ? className : 'form-input mt-[5px]  w-full rounded-md   border px-3  py-2  text-[14px]  font-[400] transition duration-200  '} ${
                    errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-white dark:bg-black dark:text-white'
                } ${readOnly || disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                placeholder={placeholder ? placeholder : 'Enter number here...'}
                {...register(name, settings)}
            />
            {/* {type == "date" ? (
        <>
          <i className="w-[10px] h-[20px] absolute right-[20px] bottom-[20%]">
            {Calender}
          </i>
        </>
      ) : (
        <></>
      )} */}
            {/* </div> */}

            {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
        </div>
    );
}
