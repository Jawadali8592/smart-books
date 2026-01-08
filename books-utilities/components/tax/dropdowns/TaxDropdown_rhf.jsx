'use client';
import React, { useEffect, useRef, useState } from 'react';
import FetchTaxes from './FetchTaxes';
import { DropDownDownArrow } from '../../global/SVGS/AllSvgs';
import CrossButtonsOfDropdowns from '../../custom_dropdowns/others/CrossButtonsOfDropdowns';

const TaxDropdown_rhf = ({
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
    watch,
    fieldstoselect,
    fieldtoshow,
}) => {
    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : 'This field is required'}` }) : {};
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(() => watch(name));

    useEffect(() => {
        if (selectedOption) {
            if (fieldstoselect) {
                setValue(name, selectedOption[fieldstoselect]);
            } else {
                setValue(name, selectedOption);
            }
        }
    }, [selectedOption]);

    useEffect(() => {
        // Handle default value setup
        if (defaultValue && !selectedOption) {
            setSelectedOption(defaultValue);
        }
    }, [defaultValue, selectedOption, setValue, name]);

    var searchref = useRef(null);
    var divref = useRef(null);
    var optionref = useRef(null);

    const onSelect = (obj) => {
        if (obj) {
            setSelectedOption(obj);
        }
        // set_selected_chart_of_account(acc);
    };

    const removeValue = () => {
        setSelectedOption(null);
        setValue(name, null);
    };

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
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
                    <div ref={divref} className="flex items-center justify-between">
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
                                    selectedOption[fieldtoshow] // Only render the name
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
                            <FetchTaxes isOpen={isOpen} setIsOpen={setIsOpen} onSelect={onSelect} toggle_id={name} />
                        </>
                    )}
                </div>

                {/* Hidden input to submit the selected key */}
                <input
                    type="text"
                    className="absolute bottom-0 right-0  z-[-100] w-0 cursor-pointer bg-transparent text-transparent outline-none"
                    {...register(name, settings)}
                    defaultValue={selectedOption ? selectedOption[fieldtoshow] : ''} // Set only the key as value
                    readOnly
                />

                {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
            </div>
        </>
    );
};

export default TaxDropdown_rhf;
