import React, { useState, useEffect, useRef } from 'react';

import OutsideClickHandler from 'react-outside-click-handler';
import { DropDownDownArrow, searchIcon } from '../../global/SVGS/AllSvgs';
import { console_create_orgs_page_path } from '@/books-utilities/links/ALL_links';
import IconPlus from '@/components/icon/icon-plus';
import Link from 'next/link';
import DynamicLinkCover from '../../global/Link_component/DynamicLinkCover';

export default function ConsoleOrgsDropdowns({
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
    show_add_new_btn,
    // fields_to_select,
}) {
    // console.log(defaultValue)

    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null); // Default is null initially
    const [searchQuery, setSearchQuery] = useState('');

    const searchref = useRef(null);
    const divref = useRef(null);
    const divref2 = useRef(null);

    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : `${label ? label : 'This field'} is required`}` }) : {};

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };
    // [{ id: '234567', name: 'org1' }, { id: '234567', name: 'org1' }];
    const handleOptionClick = (option) => {
        setSelectedOption(option); // Store the selected option
        setIsOpen(false);
        setValue(name, option?.key || option?.id); // Update form state with the option's key
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const filteredOptions = options?.filter((option) => option?.name?.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <div className="flex w-full flex-col">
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
                                : 'form-input mt-[5px] flex w-full cursor-pointer items-center  justify-between rounded-lg px-4 py-2 text-start  text-[14px] font-[400] transition duration-200 hover:border-primary'
                        } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-white dark:bg-black dark:text-white'}`}
                        onClick={toggleDropdown}
                    >
                        <span>
                            {selectedOption ? (
                                selectedOption.name // Only render the name
                            ) : (
                                <span className="font-helvetica text-[13px] text-light_grey">{placeholder}</span>
                            )}
                        </span>
                        <span>{DropDownDownArrow}</span>
                    </button>
                </div>
                {isOpen && (
                    <div className="absolute z-10 mt-1 w-full overflow-y-auto rounded-md border border-slate-50 bg-white p-[10px] py-1 shadow-lg dark:bg-dark">
                        {searching && (
                            <div className="search-form-overlay mb-[10px] mt-[10px] flex items-center justify-start gap-[10px] rounded-[7px] border p-[5px] text-[16px] font-[400]">
                                <span>{searchIcon}</span>
                                <input
                                    ref={searchref}
                                    autoFocus={true}
                                    type="search.."
                                    className="w-full outline-none dark:bg-dark"
                                    placeholder="Search.."
                                    value={searchQuery}
                                    onChange={handleSearchChange}
                                />
                            </div>
                        )}
                       
                        <div ref={divref2} className="max-h-[300px] overflow-auto">
                        <div id="option" className="border-b ">
                            <DynamicLinkCover id="option" className="flex w-full items-center justify-start p-2 text-center" link={console_create_orgs_page_path}>
                                <IconPlus id="option" className="h-3 w-3 text-primary" />
                                <span id="option" className="mx-2 text-primary">
                                    Add New Organisation
                                </span>
                            </DynamicLinkCover>
                        </div>
                            {filteredOptions?.length > 0 ? (
                                filteredOptions.map((option, index) => (
                                    <span
                                        key={index}
                                        id="option"
                                        className="block cursor-pointer rounded-[7px] border border-white p-[10px] text-[14px] font-semibold text-[#2D2D63] hover:border-primary hover:text-primary dark:text-white"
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
                className="hidden"
                {...register(name, settings)}
                value={selectedOption ? selectedOption.id : ''} // Set only the key as value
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
