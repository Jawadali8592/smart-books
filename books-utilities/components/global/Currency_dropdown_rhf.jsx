import React, { useState, useEffect, useRef } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';
import ClickAwayListener from 'react-click-away-listener';
import get_currency from '@/books-utilities/utils/actions/get_currencies';
import { down_arrow, DropDownDownArrow, searchIcon } from './SVGS/AllSvgs';
import Fetch_currencies from './Fetch_currencies';
import CrossButtonsOfDropdowns from '../custom_dropdowns/others/CrossButtonsOfDropdowns';

export default function Currency_dropdown_rhf({
    register,
    name,
    label,
    validation,
    placeholder,
    errors,
    options,
    className,
    defaultValue,
    errormsg,
    searching,
    label_style,
    watch,
    setValue,
    disabled,
    input,
    isSimpleInput, // Prop to control the dropdown style
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [currencies, setCurrencies] = useState([]);

    var searchref = useRef(null);
    var divref = useRef(null);
    var divref2 = useRef(null);

    useEffect(() => {
        getdata();
    }, [defaultValue]);

    async function getdata() {
        if (defaultValue && !selectedOption) {
            setValue(name, defaultValue);
        }
    }

    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : 'This field is required'}` }) : {};

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    const handleOptionClick = (option) => {
        // console.log(option)
        setSelectedOption(option?.key || option?.id);
        setIsOpen(false);
        setValue(name, option?.key || option?.id);
    };

    const dropdown_click_away_listener = (e) => {
        if (e.target.id == name) {
            return;
        }
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const removeValue = () => {
        setSelectedOption('');
        setValue(name, '');
    };

    return (
        <>
            <div className="relative flex w-full flex-col dark:bg-black">
                {/* Conditionally render based on isSimpleInput */}
                <div className="relative">
                    {isSimpleInput ? (
                        // Simple dropdown with border and icon
                        <div
                            className={`flex cursor-pointer items-center justify-between rounded-md border border-slate-300 px-3 py-2 text-black dark:border-dark dark:bg-black dark:text-white ${
                                disabled ? 'cursor-not-allowed' : ''
                            }`}
                            onClick={toggleDropdown}
                            ref={divref}
                        >
                            <span>{watch(name) ? watch(name) : <span className="text-light_grey">{placeholder || ''}</span>}</span>
                            <span className="flex items-center">
                                {watch(name) && (
                                    <>
                                        <CrossButtonsOfDropdowns
                                            disabled={disabled}
                                            onRemove={() => {
                                                removeValue();
                                            }}
                                        />
                                    </>
                                )}

                                {DropDownDownArrow}
                            </span>
                        </div>
                    ) : (
                        // Full dropdown design with dropdown button and more features
                        <div ref={divref} className="flex items-center justify-between">
                            {input === true ? (
                                <button
                                    type="button"
                                    id={name}
                                    disabled={disabled ? disabled : false}
                                    className={`${
                                        className
                                            ? className
                                            : 'form-input mt-[5px] flex w-full cursor-pointer items-center  justify-between rounded-lg px-2 py-2 text-start  text-[14px] font-[400] transition duration-200 hover:border-primary dark:border-dark'
                                    } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${
                                        errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-white dark:bg-black dark:text-white'
                                    }`}
                                    onClick={toggleDropdown}
                                >
                                    <span>{watch(name) ? watch(name) : <span className="text-light_grey">{placeholder || ''}</span>}</span>
                                    <span className="flex items-center">
                                        {watch(name) && (
                                            <>
                                                <CrossButtonsOfDropdowns
                                                    disabled={disabled}
                                                    onRemove={() => {
                                                        removeValue();
                                                    }}
                                                />
                                            </>
                                        )}

                                        {DropDownDownArrow}
                                    </span>
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    id={name}
                                    disabled={disabled ? disabled : false}
                                    onClick={toggleDropdown}
                                    className="flex items-center rounded-md border bg-white px-2 dark:bg-black"
                                >
                                    <p className=" px-3 py-2 text-[14px] text-black dark:bg-black dark:text-white ">{watch(name) ? watch(name) : placeholder}</p>
                                    <i className="text-black dark:text-white">
                                        <svg height="17" width="17" fill="none" viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_7900_3293)">
                                                <path d="M4.14844 6.30762L8.14844 10.3076L12.1484 6.30762" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_7900_3293">
                                                    <rect height="16" width="16" fill="white" transform="translate(0.148438 0.307617)" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                    </i>
                                </button>
                            )}
                        </div>
                    )}
                    {isOpen && (
                        <>
                            {/* <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}> */}
                            <Fetch_currencies isOpen={isOpen} setIsOpen={setIsOpen} onSelect={handleOptionClick} toggle_id={name} />
                            {/* </ClickAwayListener> */}
                        </>
                    )}
                </div>
                {/* Hidden input for form registration */}
                <input type="text" className="absolute bottom-0 right-0  z-[-100] w-0 cursor-pointer bg-transparent text-transparent outline-none" {...register(name, settings)} />
                {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
            </div>
        </>
    );
}
