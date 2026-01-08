import React, { useState, useEffect, useRef } from 'react';
import { DropDownDownArrow, searchIcon } from '../../books-utilities/components/global/SVGS/AllSvgs';
import OutsideClickHandler from 'react-outside-click-handler';
import CrossButtonsOfDropdowns from '@/books-utilities/components/custom_dropdowns/others/CrossButtonsOfDropdowns';

export default function GlobalDopdown_ultra({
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
    defaultOption,
    field_to_show,
    fields_to_select,
}) {
    // console.log(defaultValue)

    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null); // Default is null initially
    const [searchQuery, setSearchQuery] = useState('');

    const searchref = useRef(null);
    const divref = useRef(null);
    const divref2 = useRef(null);

    // This effect ensures that if no option is selected, the default option will be set
    useEffect(() => {
        if (!selectedOption && defaultValue) {
            // const defaultOption = options.find((option) => (option?.key || option?.id) === defaultValue);
            // const defaultOption = options.find((option) => (option?.key || option?.id) === defaultValue);
            if (defaultValue) {
                setSelectedOption(defaultValue);
                // setValue(name, defaultOption?.key || defaultOption?.id);
                // fields_to_select?.forEach((element) => {
                //     setValue(element?.name, defaultOption[element?.field]);
                // });
                setValue(name, defaultValue); // Update form state with the option's key
            }
        }
    }, [defaultValue, setValue, name, options, selectedOption]);

    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : `${label ? label : 'This field'} is required`}` }) : {};

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    const handleOptionClick = (option) => {
        setSelectedOption(option); // Store the selected option
        setIsOpen(false);
        setValue(name, option); // Update form state with the option's key
        // fields_to_select?.forEach((element) => {
        //     setValue(element?.name, option[element?.field]);
        // });
        // setValue(name, option?.key || option?.id); // Update form state with the option's key
    };

    const removeValue = () => {
        setSelectedOption(null);
        setValue(name, null);
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const filteredOptions = options?.filter((option) => option[field_to_show]?.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <div className="flex w-full flex-col">
            {label && (
                <label htmlFor={name} className={label_style ? label_style : 'text-[13px] font-[400] text-[#837E86]'}>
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
                                : 'mt-[5px] flex w-full cursor-pointer items-center justify-between rounded-[8px] border border-slate-200 bg-white p-[8px] px-[10px] text-start text-[14px] font-[400] text-[#252525] outline-none transition duration-200 hover:border-slate-400 dark:border-dark dark:bg-black dark:text-white '
                        } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        onClick={toggleDropdown}
                    >
                        <span>
                            {selectedOption ? (
                                selectedOption[field_to_show] // Only render the name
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
                    <div className="absolute z-10 mt-1 w-full overflow-y-auto rounded-md bg-white p-[10px] py-1 shadow-lg dark:bg-black">
                        {searching && (
                            <div className="border-low mb-[10px] mt-[10px] flex items-center justify-start gap-[10px] rounded-[7px] p-[5px] text-[16px] font-[400] text-[#837E86]">
                                <span>{searchIcon}</span>
                                <input ref={searchref} type="search" className="w-full outline-none" placeholder="Search" value={searchQuery} onChange={handleSearchChange} />
                            </div>
                        )}
                        <div ref={divref2} className="max-h-[300px] overflow-auto">
                            {filteredOptions?.length > 0 ? (
                                filteredOptions.map((option, index) => (
                                    <span
                                        key={index}
                                        id="option"
                                        className="block cursor-pointer rounded-[7px] p-[10px] text-[12px] text-[#2D2D63] hover:bg-primary hover:text-white dark:text-white"
                                        onClick={() => handleOptionClick(option)}
                                    >
                                        {/* {option?.name || option?.title} */}
                                        {option[field_to_show]}
                                    </span>
                                ))
                            ) : (
                                <div>No options found</div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Hidden input to submit the selected key */}
            <input
                type="text"
                className="hidden"
                {...register(name, settings)}
                value={selectedOption ?? ''} // Set only the key as value
                readOnly
            />

            {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}

            <OutsideClickHandler
                onOutsideClick={(event) => {
                    if (isOpen && searchref.current !== event.target && divref2.current !== event.target && event.target.id !== 'option' && !divref.current.contains(event.target)) {
                        setIsOpen(false);
                    }
                }}
            />
        </div>
    );
}
