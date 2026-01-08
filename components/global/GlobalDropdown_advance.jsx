import React, { useState, useEffect, useRef } from 'react';
import { DropDownDownArrow, searchIcon } from '../../books-utilities/components/global/SVGS/AllSvgs';
import OutsideClickHandler from 'react-outside-click-handler';
import IconSearch from '../icon/icon-search';
import CrossButtonsOfDropdowns from '@/books-utilities/components/custom_dropdowns/others/CrossButtonsOfDropdowns';

export default function GlobalDropdown_advance({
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
    watch,
    // fields_to_select,
}) {
    // console.log(defaultValue)

    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null); // Default is null initially
    const [searchQuery, setSearchQuery] = useState('');

    const searchref = useRef(null);
    const divref = useRef(null);
    const divref2 = useRef(null);
    // console.log(selectedOption)

    // Automatically set default value if no option is manually selected
    useEffect(() => {
        if (watch && watch(name) && !selectedOption) {
            let selected_val = watch(name);
            setSelectedOption(selected_val);

            setValue(name, selected_val?.key || selected_val?.id);

            const defaultOption = options.find((option) => (option?.key || option?.id) === selected_val);
            if (defaultOption) {
                setSelectedOption(defaultOption);
                setValue(name, defaultOption?.key || defaultOption?.id); // Set form value to the key, not the entire object
            }
            return;
        }
        if (defaultValue && !selectedOption) {
            setSelectedOption(defaultValue);

            setValue(name, defaultValue?.key || defaultValue?.id);

            const defaultOption = options.find((option) => (option?.key || option?.id) === defaultValue);
            if (defaultOption) {
                setSelectedOption(defaultOption);
                setValue(name, defaultOption?.key || defaultOption?.id); // Set form value to the key, not the entire object
            }
        }
    }, [defaultValue, setValue, name, selectedOption, options, watch]);

    // This effect ensures that if no option is selected, the default option will be set
    // useEffect(() => {
    //     if (!selectedOption && defaultValue) {
    //         const defaultOption = options.find((option) => (option?.key || option?.id) === defaultValue);
    //         if (defaultOption) {
    //             setSelectedOption(defaultOption);
    //             setValue(name, defaultOption?.key || defaultOption?.id);
    //         }
    //     }
    // }, [defaultValue, setValue, name, options, selectedOption]);

    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : `${label ? label : 'This field'} is required`}` }) : {};

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    const handleOptionClick = (option) => {
        setSelectedOption(option); // Store the selected option
        setIsOpen(false);

        setValue(name, option?.key || option?.id); // Update form state with the option's key
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const removeValue = () => {
        setSelectedOption(null);
        setValue(name, null);
    };

    const truncateText = (text, wordLimit = 3) => {
        if (!text) return '';
        const words = text.split(' ');
        if (words.length <= wordLimit) return text;
        return words.slice(0, wordLimit).join(' ') + '...';
    };

    const filteredOptions = options?.filter((option) => option?.name?.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <div className="relative flex w-full flex-col">
            {label && (
                <label htmlFor={name} className={label_style ? label_style : 'text-[14px] font-[600] dark:text-white' + ' ' + (validation ? 'text-danger' : '')}>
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
                                : 'form-input mt-[5px] flex w-full cursor-pointer items-center  justify-between rounded-lg px-4 py-2 text-start  text-[14px] font-[400] transition duration-200 hover:border-primary dark:border-dark'
                        } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-white dark:bg-black dark:text-white'}`}
                        onClick={toggleDropdown}
                    >
                        <span className="flex-1 truncate text-left">
                            {selectedOption ? (
                                <span title={selectedOption.name} className="truncate">
                                    {truncateText(selectedOption.name, 3)}
                                </span>
                            ) : (
                                <span className="font-helvetica text-[13px] text-light_grey">{placeholder}</span>
                            )}
                        </span>
                        <span className="flex items-center">
                            {selectedOption?.name && (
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
                    <div className="absolute z-10 mt-1 w-full overflow-y-auto rounded-md border border-slate-50 bg-white p-[10px] py-1 shadow-lg dark:border-black dark:bg-black">
                        {searching && (
                            <div className="search-form-overlay mb-[10px] mt-[10px] flex items-center justify-start gap-[10px] rounded-[7px] border p-[5px] text-[16px] font-[400]">
                                <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M17.3866 19.0187C17.7747 19.4068 18.3737 18.8078 17.9856 18.4281L14.8218 15.2558C15.9319 14.028 16.5454 12.4311 16.5429 10.7758C16.5429 7.07204 13.5309 4.06006 9.82711 4.06006C6.12331 4.06006 3.11133 7.07204 3.11133 10.7758C3.11133 14.4797 6.12331 17.4916 9.82711 17.4916C11.4976 17.4916 13.0416 16.8757 14.2227 15.8549L17.3866 19.0187ZM3.95418 10.7758C3.95418 7.53607 6.59493 4.90375 9.82627 4.90375C13.066 4.90375 15.6984 7.53607 15.6984 10.7758C15.6984 14.0156 13.066 16.6479 9.82627 16.6479C6.59493 16.6479 3.95418 14.0156 3.95418 10.7758Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                </span>
                                <input
                                    ref={searchref}
                                    autoFocus={true}
                                    type="search.."
                                    className="w-full outline-none dark:bg-black"
                                    placeholder="Search.."
                                    value={searchQuery}
                                    onChange={handleSearchChange}
                                />
                            </div>
                        )}
                        <div ref={divref2} className="max-h-[300px] overflow-auto">
                            {filteredOptions?.length > 0 ? (
                                filteredOptions.map((option, index) => (
                                    <span
                                        key={index}
                                        id="option"
                                        className="block cursor-pointer rounded-[7px] border border-white p-[10px] text-[12px] text-[#2D2D63] hover:bg-primary hover:text-white dark:border-none dark:text-white"
                                        onClick={() => handleOptionClick(option)}
                                    >
                                        {option?.name || option?.title}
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
                className="absolute bottom-0 right-0  z-[-100] w-0 cursor-pointer bg-transparent text-transparent outline-none"
                {...register(name, settings)}
                value={selectedOption ? selectedOption.key : ''} // Set only the key as value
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
