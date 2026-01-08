'use client';
import React, { useState, useEffect, useRef, memo } from 'react';
import Fetch_main_accounts from './Fetch_main_accounts';
import { DropDownDownArrow } from '@/books-utilities/components/global/SVGS/AllSvgs';
import CrossButtonsOfDropdowns from '@/books-utilities/components/custom_dropdowns/others/CrossButtonsOfDropdowns';

const Advance_main_accounts_dropdown = ({ register, name, label, validation, placeholder, errors, options, className, defaultValue, errormsg, searching, label_style, setValue, disabled }) => {
    const [selectedOption, setSelectedOption] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    var divref = useRef(null);

    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : 'This field is required'}` }) : {};

    useEffect(() => {
        if (defaultValue) {
            // setSelectedOption(defaultValue?.name);
            setValue(name, defaultValue?.key || defaultValue?.id);
        }
    }, [defaultValue]);

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };
    // console.log(isOpen);

    const onAccountSelect = (acc) => {
        setSelectedOption(acc?.name || '');
        setValue(name, acc?.id || '');
    };

    const removeValue = () => {
        setSelectedOption(null);
        setValue(name, null);
    };


    return (
        <>
            <div className="flex w-full flex-col relative">
                {label && (
                    <label htmlFor={name} className={label_style ? label_style : 'text-[13px] font-[400] '}>
                        {label}
                    </label>
                )}
                <div className="relative">
                    <div ref={divref} className="flex items-center justify-between">
                        <button
                            type="button"
                            id={name}
                            disabled={disabled ? disabled : false}
                            className={`${
                                className
                                    ? className
                                    : 'mt-[3px] flex w-full cursor-pointer items-center justify-between rounded-[8px] border border-slate-200 p-[8px] px-[10px] text-start text-[14px] font-[400] outline-none transition duration-200 hover:border-slate-400 dark:text-white '
                            } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            onClick={() => toggleDropdown()}
                        >
                            <span>
                                {selectedOption ? (
                                    selectedOption // Only render the name
                                ) : (
                                    <span className="font-helvetica text-[13px]">{placeholder}</span>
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
                    {isOpen === true ? (
                        <>
                            <Fetch_main_accounts isOpen={isOpen} setIsOpen={setIsOpen} onAccountSelect={onAccountSelect} />
                        </>
                    ) : null}
                </div>

                {/* Hidden input to submit the selected key */}
                <input
                    type="text"
                    className="absolute bottom-0 right-0  z-[-100] cursor-pointer bg-transparent text-transparent outline-none w-0"
                    {...register(name, settings)}
                    defaultValue={selectedOption ? selectedOption : ''} // Set only the key as value
                    readOnly
                />

                {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
            </div>
        </>
    );
};

export default memo(Advance_main_accounts_dropdown);
