import React, { useState, useEffect, useRef } from 'react';
import { DropDownDownArrow, searchIcon } from '../../books-utilities/components/global/SVGS/AllSvgs';
import OutsideClickHandler from 'react-outside-click-handler';
import { org_chart_of_accounts_state } from '@/books-utilities/context/store';
import get_org_chart_of_accounts_hook from '@/books-utilities/context/Get_org_chart_of_accounts_states';
import IconX from '../icon/icon-x';
import CrossButtonsOfDropdowns from '@/books-utilities/components/custom_dropdowns/others/CrossButtonsOfDropdowns';

export default function GlobalDropdown({
    register,
    name,
    getValues,
    label,
    validation,
    placeholder,
    errors,
    options,
    className,
    defaultValue,
    watch,
    errormsg,
    searching,
    setValue,
    label_style,
    disabled,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    // const { org_chartofaccounts } = get_org_chart_of_accounts_hook();
    // console.log(org_chartofaccounts)
    var searchref = useRef(null);
    var divref = useRef(null);
    var divref2 = useRef(null);

    useEffect(() => {
        if (watch && watch(name) && !selectedOption) {
            let selected_val = watch(name);
            setSelectedOption(selected_val);
            setValue(name, selected_val);
            return;
        }
        if (defaultValue) {
            setSelectedOption(defaultValue);
            setValue(name, defaultValue);
        }
    }, [defaultValue, setValue, name, watch]);

    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : `${label ? label : 'This field'} is required`}` }) : {};

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    const handleOptionClick = (option) => {
        // console.log(option)
        setSelectedOption(option.toLowerCase());
        setIsOpen(false);
        setValue(name, option.toLowerCase());
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const removeValue = () => {
        setSelectedOption('');
        setValue(name, '');
    };

    const filteredOptions = options.filter((option) => option.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <>
            <div className="relative flex flex-col">
                {label && (
                    <label htmlFor={name} className={label_style ? label_style : 'text-[14px] font-[600]  dark:!text-dark-light' + ' ' + (validation ? 'text-danger' : '')}>
                        {label}
                    </label>
                )}
                <div className="relative">
                    <div ref={divref} className="flex items-center  justify-between">
                        <button
                            type="button"
                            id={name}
                            disabled={disabled ? disabled : false}
                            className={`${
                                className
                                    ? className
                                    : 'form-input mt-[5px] flex w-full items-center justify-between rounded-lg px-4 py-2 text-start text-[14px]  font-[400] transition duration-200 hover:border-primary dark:border-dark dark:text-dark-light'
                            } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${
                                errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-white dark:bg-black dark:text-white'
                            } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            onClick={toggleDropdown}
                        >
                            <span className="overflow-hidden whitespace-nowrap capitalize">
                                {selectedOption ? (
                                    <>
                                        <p>{selectedOption}</p>
                                    </>
                                ) : (
                                    <>
                                        <span className="text-slate-400 dark:text-dark-light">{placeholder}</span>
                                    </>
                                )}
                            </span>
                            <span className="flex items-center">
                                {selectedOption && (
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
                    </div>
                    {isOpen && (
                        <div className="absolute z-10 mt-1 w-full overflow-y-auto rounded-md bg-white p-[10px] py-1 shadow-lg dark:bg-black">
                            {searching && (
                                <div className="mb-[10px] mt-[10px] flex items-center justify-start gap-[10px] rounded-[7px] border p-[6px] text-[16px] font-[400] text-[#837E86] dark:text-white">
                                    <span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path
                                                d="M17.3866 19.0187C17.7747 19.4068 18.3737 18.8078 17.9856 18.4281L14.8218 15.2558C15.9319 14.028 16.5454 12.4311 16.5429 10.7758C16.5429 7.07204 13.5309 4.06006 9.82711 4.06006C6.12331 4.06006 3.11133 7.07204 3.11133 10.7758C3.11133 14.4797 6.12331 17.4916 9.82711 17.4916C11.4976 17.4916 13.0416 16.8757 14.2227 15.8549L17.3866 19.0187ZM3.95418 10.7758C3.95418 7.53607 6.59493 4.90375 9.82627 4.90375C13.066 4.90375 15.6984 7.53607 15.6984 10.7758C15.6984 14.0156 13.066 16.6479 9.82627 16.6479C6.59493 16.6479 3.95418 14.0156 3.95418 10.7758Z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                    </span>
                                    <input type="search" ref={searchref} className="w-full outline-none dark:bg-black" placeholder="Search" value={searchQuery} onChange={handleSearchChange} />
                                </div>
                            )}
                            <div ref={divref2} className="max-h-[300px] overflow-auto">
                                {filteredOptions.map((option, index) => (
                                    <span
                                        key={index}
                                        id="option"
                                        className="block cursor-pointer rounded-[7px] p-[10px] text-[12px] capitalize text-[#2D2D63] hover:bg-primary hover:text-white dark:text-danger-light dark:hover:text-white "
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleOptionClick(option);
                                        }}
                                    >
                                        {option}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                <input
                    type="text"
                    className="absolute bottom-0 right-0  z-[-100] w-0 cursor-pointer bg-transparent text-transparent outline-none"
                    {...register(name, settings)}
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                />
                {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
            </div>

            <OutsideClickHandler
                onOutsideClick={(event) => {
                    if (isOpen == true && searchref.current != event.target && divref2.current != event.target && event.target.id != 'option' && !divref.current.contains(event.target)) {
                        setIsOpen(false);
                    }
                }}
            ></OutsideClickHandler>
        </>
    );
}
