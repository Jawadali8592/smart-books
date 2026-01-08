'use client';
import { DropDownDownArrow, searchIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import selectedOption_hook from '@/books-utilities/context/chart_of_accounts_states';
import React, { memo, useEffect, useRef, useState } from 'react';
import AddNewEmployeeBtn from './AddNewEmployeeBtn';
import FetchEmployees from './FetchEmployees';
import ClickAwayListener from 'react-click-away-listener';
import CrossButtonsOfDropdowns from '@/books-utilities/components/custom_dropdowns/others/CrossButtonsOfDropdowns';

const AdvanceEmployeeDropdown = ({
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
    setValue,
    disabled,
    fieldstoselect,
    fieldstoshow,
    filter_accounts,
    watch,
    hideCustom,
}) => {
    // console.log(defaultValue)

    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // console.log(selectedOption);
    const [selectedOption, setSelectedOption] = useState(() => watch(name));

    // console.log(selectedOption)

    var searchref = useRef(null);
    var divref = useRef(null);
    var optionref = useRef(null);

    useEffect(() => {
        setValue(name, selectedOption);
    }, [selectedOption]);

    useEffect(() => {
        // Handle default value setup
        if (defaultValue && !selectedOption) {
            setSelectedOption(defaultValue);
        }
    }, [defaultValue, selectedOption, setValue, name]); // Adde

    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : 'This field is required'}` }) : {};

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    const onSelect = (obj) => {
        // console.log(obj)
        if (obj) {
            setSelectedOption(obj);
            setIsOpen(false);
        }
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
        setSelectedOption(null);
        setValue(name, null);
    };

    return (
        <>
            <div className="relative flex w-full flex-col">
                {label && (
                    <label htmlFor={name} className={label_style ? label_style : 'text-[13px] font-[400] '}>
                        {label}
                    </label>
                )}
                <div className="relative">
                    <div ref={divref} id={name} className="flex items-center justify-between">
                        <button
                            type="button"
                            id={name}
                            disabled={disabled ? disabled : false}
                            className={`${
                                className
                                    ? className
                                    : 'form-input mt-[5px] flex w-full cursor-pointer items-center  justify-between rounded-lg px-4 py-2 text-start  text-[14px] font-[400] transition duration-200 hover:border-primary'
                            } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${
                                errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-white dark:bg-black dark:text-white'
                            }`}
                            onClick={() => toggleDropdown()}
                        >
                            <span>
                                {selectedOption ? (
                                    selectedOption[fieldstoshow] // Only render the name
                                ) : (
                                    <span className="font-helvetica text-[13px] text-light_grey">{placeholder}</span>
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
                        <>
                            <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                                <div className="absolute z-10 mt-1 w-full rounded-lg border border-gray-300 bg-white p-1 dark:bg-black">
                                    <div className='pb-4'>
                                        <FetchEmployees isOpen={isOpen} setIsOpen={setIsOpen} onSelect={onSelect} toggle_id={name} />
                                    </div>
                                    <div id={name}>
                                        <AddNewEmployeeBtn
                                            onCreate={(obj) => {
                                                onSelect(obj);
                                            }}
                                        />
                                    </div>
                                </div>
                            </ClickAwayListener>
                        </>
                    )}
                </div>

                {/* Hidden input to submit the selected key */}
                <input
                    type="text"
                    className="absolute bottom-0 right-0  z-[-100] cursor-pointer bg-transparent text-transparent outline-none"
                    {...register(name, settings)}
                    defaultValue={selectedOption ? selectedOption[fieldstoshow] : ''} // Set only the key as value
                    readOnly
                />

                {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
            </div>
        </>
    );
};

export default memo(AdvanceEmployeeDropdown);
