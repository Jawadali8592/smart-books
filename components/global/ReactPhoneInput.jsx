'use client';
import axios from 'axios';
import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const ReactPhoneInput = ({ register, name, type, watch, errors, validation, placeholder, label, label_style, setValue, className, errorClassName, disabled }) => {
    const [countryCode, setCountryCode] = useState('');
    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${label ? label : 'This field'} is required` }) : {};

    useEffect(() => {
        const fetchLocation = async () => {
            try {
                const responseIp = await axios.get('https://api.ipify.org?format=json');
                const ip = responseIp.data.ip;

                const response = await axios.get(`https://ipapi.co/${ip}/json/`);
                const countryCode = response.data.country_code.toLowerCase();
                if (watch(name) === undefined || watch(name) === null || watch(name) === '') {
                    setCountryCode(countryCode);
                    console.log(countryCode);
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchLocation();
    }, [watch, name]);
    return (
        <div className="flex w-full flex-col justify-start">
            <label className={label_style ? label_style : 'block text-[14px] dark:text-dark-light font-medium text-black lg:text-[16px] '} htmlFor={name}>
                {label}
            </label>
            <div>
                <PhoneInput
                    country={countryCode}
                    value={watch(name) || ''}
                    disabled={disabled ? disabled : false}
                    inputProps={{
                        enableSearch: true,
                        autoFormat: true,
                        className: className
                            ? className
                            : `w-[calc(100%_-_2.25rem)] focus:bg-[rgba(235,255,251,0.25)] overflow-hidden  ml-9 px-4 py-2 focus:border-black-500 focus:outline-none bg-transparent placeholder-gray-400 text-gray-700 transition duration-300 ease-in-out dark:bg-black dark:text-white ${
                                  errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : ' dark:bg-black dark:text-white'
                              }`,
                    }}
                    buttonStyle={{
                        backgroundColor: 'transparent', // This makes the button background transparent
                        border: 'none',
                    }}
                    className={`form-input mt-[5px] flex w-full cursor-pointer items-center justify-between  rounded-lg p-[0px] text-start  text-[14px] font-[400] transition duration-200  hover:border-primary ${
                        errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : ' dark:bg-black dark:text-white'
                    }`}
                    {...register(name, settings)}
                    onChange={(value) => {
                        setValue(name, value.replace(/\D/g, ''), true);
                    }}
                    onBlur={(e) => {
                        const value = e.target.value;
                        setValue(name, value.startsWith('+') ? value.replace(/\D/g, '') : `+1${value.replace(/\D/g, '')}`, true);
                    }}
                />
            </div>
            {errors[name] && <span className="text-red-500">{errors[name].message}</span>}
        </div>
    );
};

export default ReactPhoneInput;
