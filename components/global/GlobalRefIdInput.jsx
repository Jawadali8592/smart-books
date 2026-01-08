'use client';
import React, { useEffect, useState } from 'react';
import { Calender, CalenderWhite } from '../../books-utilities/components/global/SVGS/AllSvgs';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useSelector } from 'react-redux';

import IconSettings from '../icon/icon-settings';
import Prefix_modal from '@/books-utilities/components/global/global_modals/Prefix_modal';

export default function GlobalRefIdInput({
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
    ref_id,
    watch,
}) {
    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : `${label ? label : 'This field'} is required`}` }) : {};

    useEffect(() => {
        // if (watch && watch(name)) {
        //     let selected_val = watch(name);
        //     setValue(name, selected_val);
        //     return;
        // }
        if (defaultValue && setValue) {
            setValue(name, defaultValue);
        }
    }, [defaultValue, setValue, name]);

    const [modal, setModal] = useState(false);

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
                    className={`${
                        className ? className : 'form-input mt-[2px] w-full cursor-pointer rounded-md dark:border-dark  border  px-3 py-2 text-[14px]    font-[400] transition duration-200 hover:border-primary'
                    } ${isFullWidth && 'w-full'} ${disabled ? '' : ''} ${errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : ' dark:bg-black dark:text-white'}`}
                    placeholder={placeholder ? placeholder : 'Enter text here...'}
                    {...register(name, settings)}
                />
                {type == 'date' ? <></> : <></>}

                {isSVG && (
                    <i onClick={SVG_function} className="absolute right-[10px] top-[5px] block cursor-pointer">
                        {SVG_value}
                    </i>
                )}
                {ref_id && (
                    <>
                        <div
                            onClick={() => {
                                setModal(true);
                            }}
                            className="absolute right-[2%] top-[20%] block cursor-pointer"
                        >
                            <IconSettings className=" h-6 w-6 " />
                        </div>
                    </>
                )}
                {modal && (
                    <>
                        <Prefix_modal
                            modal={modal}
                            setModal={setModal}
                            fieldname={name}
                            defaultValue={defaultValue}
                            changedefaultvalue={(name, val) => {
                                setValue(name, val);
                            }}
                        />
                    </>
                )}
            </div>

            {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
        </div>
    );
}
