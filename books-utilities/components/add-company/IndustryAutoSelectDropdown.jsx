'use client';

import React, { useEffect, useState } from 'react';
import { industries, sicCodes } from '@/app/constants/dropdowns';

import { searchIcon, DropDownDownArrow } from '../global/SVGS/AllSvgs';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import IconPlus from '@/components/icon/icon-plus';

const IndustryDropdown = ({ sic_codes_from_company_house, sicCode, register, setValue, errors, name, label, label_style, validation, errormsg }) => {
    const [isOpen, setIsOpen] = useState(null); // Track open dropdown index
    const [selectedOptions, setSelectedOptions] = useState([]); // Store selected values
    const [searchQueries, setSearchQueries] = useState({}); // Store search queries for each dropdown
    const [dropdowns, setDropdowns] = useState([{}]); // Start with one dropdown by default

    useEffect(() => {
        if (Array.isArray(sicCode) && sicCode.length > 0 && selectedOptions?.length == 0) {
            let sicCodesArray = Array.isArray(sicCode) ? sicCode : [sicCode];
            // if (sicCode == [''] && Array.isArray(sic_codes_from_company_house) && sic_codes_from_company_house?.length > 0) {
            //     sicCodesArray = sic_codes_from_company_house;
            // }

            const initializedOptions = sicCodesArray
                .map((code) => {
                    const Industries = sicCodes.map((item) => {
                        return `${item.sic_code + '-' + item.industry}`;
                    });

                    const foundIndustry = Industries.find((item) => item.includes(code));

                    // return foundIndustry ? `${foundIndustry.sic_code}-${foundIndustry.industry}` : null;
                    return foundIndustry ? `${foundIndustry}` : null;
                })
                .filter(Boolean);

            setSelectedOptions(initializedOptions.length > 0 ? initializedOptions : ['']);
            setDropdowns(new Array(initializedOptions.length || 1).fill({}));
            setValue(name, initializedOptions.length > 0 ? initializedOptions : [''], { shouldValidate: true });
        }
    }, [sicCode, setValue, name]);

    useEffect(() => {
        if (selectedOptions?.length == 0 && Array.isArray(sic_codes_from_company_house) && sic_codes_from_company_house?.length > 0) {
            if (Array.isArray(sicCode) && sicCode?.length > 0) {
                return;
            }

            let sicCodesArray = Array.isArray(sic_codes_from_company_house) ? sic_codes_from_company_house : [sic_codes_from_company_house];

            const initializedOptions = sicCodesArray
                .map((code) => {
                    const Industries = sicCodes.map((item) => {
                        return `${item.sic_code + '-' + item.industry}`;
                    });

                    const foundIndustry = Industries.find((item) => item.includes(code));

                    // return foundIndustry ? `${foundIndustry.sic_code}-${foundIndustry.industry}` : null;
                    return foundIndustry ? `${foundIndustry}` : null;
                })
                .filter(Boolean);

            setSelectedOptions(initializedOptions.length > 0 ? initializedOptions : ['']);
            setDropdowns(new Array(initializedOptions.length || 1).fill({}));
            setValue(name, initializedOptions.length > 0 ? initializedOptions : [''], { shouldValidate: true });
            // }
        }
    }, [sic_codes_from_company_house, setValue, name, sicCode]);

    const settings = validation ? (typeof validation === 'object' ? validation : { required: errormsg || 'This field is required' }) : {};

    const toggleDropdown = (index) => {
        setIsOpen((prevIndex) => (prevIndex === index ? null : index));
    };

    const handleOptionClick = (index, option) => {
        const formattedValue = `${option.sic_code}-${option.industry}`;
        const updatedOptions = [...selectedOptions];
        updatedOptions[index] = formattedValue;

        setSelectedOptions(updatedOptions);
        setValue(name, updatedOptions, { shouldValidate: true });
        setIsOpen(null);
    };

    const handleSearchChange = (index, e) => {
        setSearchQueries((prev) => ({ ...prev, [index]: e.target.value }));
    };

    const handleAddDropdown = () => {
        setDropdowns((prev) => [...prev, {}]);
        setSelectedOptions((prev) => [...prev, '']);
    };

    const handleRemoveDropdown = (index) => {
        if (dropdowns.length === 1) return;

        const updatedDropdowns = dropdowns.filter((_, i) => i !== index);
        const updatedOptions = selectedOptions.filter((_, i) => i !== index);

        setDropdowns(updatedDropdowns);
        setSelectedOptions(updatedOptions);

        if (updatedOptions.length === 0 || updatedOptions.every((option) => !option)) {
            setValue(name, [], { shouldValidate: true }); // Trigger error when empty
        } else {
            setValue(name, updatedOptions, { shouldValidate: true });
        }
    };

    const validatefn = (value) => {
        if (value && Array.isArray(value) && value?.length > 0) {
            if (value?.some((option) => option)) {
                return null;
            } else {
                return 'At least one industry must be selected';
            }
        } else {
            return 'At least one industry must be selected';
        }
    };

    return (
        <div className="flex w-full flex-col">
            {label && (
                <label htmlFor={name} className={`${label_style || 'text-[14px] font-[600] dark:text-white'} ${validation ? 'text-danger' : ''}`}>
                    {label}
                </label>
            )}

            {dropdowns.map((_, index) => {
                const filteredOptions = sicCodes.filter((option) => option.industry.toLowerCase().includes((searchQueries[index] || '').toLowerCase()));

                return (
                    <div key={index} className="relative">
                        <div className="flex items-center justify-between">
                            <button
                                type="button"
                                id={`${name}-${index}`}
                                className="mt-1 flex w-full cursor-pointer items-center justify-between rounded-[8px] border dark:border-dark border-slate-200 bg-white p-[8px] dark:bg-transparent  px-[10px] text-start text-[14px] font-[400] text-[#252525] outline-none transition duration-200 hover:border-slate-400  dark:text-dark-light"
                                onClick={() => toggleDropdown(index)}
                            >
                                <span>{selectedOptions[index] || <span className="font-helvatica text-[13px] text-light_grey dark:text-dark-light">Select an industry</span>}</span>
                                <span>{DropDownDownArrow}</span>
                            </button>
                            {index !== 0 && (
                                <button type="button" onClick={() => handleRemoveDropdown(index)} className="ml-2">
                                    <IconTrashLines className="h-6 w-6 text-danger" />
                                </button>
                            )}
                        </div>
                        {isOpen === index && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setIsOpen(null)}></div>
                                <div className="absolute z-10 mt-1 w-full rounded-md bg-white p-[10px] shadow-lg dark:bg-dark">
                                    <div className="mb-[10px] flex items-center gap-[10px] border p-[5px] text-[16px] font-[400] text-[#837E86]">
                                        <span>{searchIcon}</span>
                                        <input
                                            type="search"
                                            className="w-full outline-none dark:bg-dark dark:text-dark-light"
                                            placeholder="Search"
                                            value={searchQueries[index] || ''}
                                            onChange={(e) => handleSearchChange(index, e)}
                                            autoFocus
                                        />
                                    </div>
                                    <div className="max-h-[300px] overflow-auto">
                                        {filteredOptions.length > 0 ? (
                                            filteredOptions.map((option, idx) => (
                                                <span
                                                    key={idx}
                                                    className="block cursor-pointer rounded-[7px] border border-white p-[10px] text-[12px] text-[#2D2D63] hover:bg-primary hover:text-white dark:border-none dark:text-dark-light dark:hover:bg-primary"
                                                    onClick={() => handleOptionClick(index, option)}
                                                >
                                                    {option.sic_code}-{option.industry}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-gray-500">No options found</span>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                );
            })}

            <button type="button" onClick={handleAddDropdown} className="flex w-fit items-center gap-2  py-2 text-primary">
                <IconPlus className="h-6 w-6 text-primary" /> <span className="text-primary">Add more</span>
            </button>

            <input
                type="hidden"
                {...register(name, {
                    validate: (value) => validatefn(value),
                })}
                value={JSON.stringify(selectedOptions)}
            />

            {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
        </div>
    );
};

export default IndustryDropdown;
