'use client';
import Dropdown from '@/components/dropdown';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import { bordersvg, filter } from './SVG';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import React, { useState } from 'react';
import Select, { components } from 'react-select';

export default function VATACCURAL() {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const [selectedYear, setSelectedYear] = useState(new Date());

    const customStyles = {
        control: (provided) => ({
            ...provided,
            minWidth: '200px',
            borderRadius: '6px',
            borderColor: '#ccc',
            outline: 'none',
            opacity: '0.6',
            display: 'flex',
            flexWrap: 'nowrap',
            paddingTop: '4px',
            paddingBottom: '4px',
            backgroundColor: 'transparent', // ✅ Make the control transparent
            boxShadow: 'none', // ✅ Remove box shadow if any
        }),
        option: (provided, { isSelected }) => ({
            ...provided,
            display: 'flex',
            alignItems: 'center',
            backgroundColor: isSelected ? 'rgba(255,255,255,0.1)' : 'transparent', // ✅ Transparent bg
            color: 'inherit', // Use default text color
            padding: '8px',
            paddingTop: '5px',
            paddingBottom: '5px',
        }),
        multiValueLabel: (provided) => ({
            ...provided,
            color: 'inherit', // Or any specific color you want
            backgroundColor: 'transparent', // ✅ If needed
        }),
        multiValue: (provided) => ({
            ...provided,
            backgroundColor: 'transparent', // ✅ Remove background from chips
        }),
        menu: (provided) => ({
            ...provided,
            backgroundColor: 'transparent', // ✅ Transparent dropdown
            boxShadow: 'none', // Optional: remove shadow
        }),
    };

    const options = [{ value: 'December - 2024', label: 'December - 2024' }];

    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    const onSubmit = (data) => {
        console.log('Submitted Form Data:', data);
        // You can also process or send the data here
    };

    const [selectedOption, setSelectedOption] = useState(0);

    return (
        <div>
            <div className="flex flex-wrap items-center gap-6 p-8">
                <div className="flex gap-1">
                    {filter}
                    <h3>Filters :</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[14px] font-medium xl:flex-nowrap ">
                    <div className="w-full min-w-[200px]  p-2 px-4 py-3 xl:mx-auto  ">
                        <div className="relative  flex">
                            <label className="mr-2 font-semibold text-gray-700 dark:text-dark-light">Year Range:</label>
                            <DatePicker
                                selected={selectedYear}
                                onChange={(date) => setSelectedYear(date)}
                                showYearPicker
                                dateFormat="yyyy"
                                className="cursor-pointer rounded-[6px] border-[1px] border-black border-opacity-[0.2] bg-white px-4 py-3 text-gray-700 focus:outline-none dark:border-dark dark:bg-black dark:text-dark-light"
                            />
                        </div>
                    </div>

                    <div className="w-full max-w-[320px]  cursor-pointer rounded-[6px] p-2 px-4  xl:mx-auto ">
                        <Select
                            options={options}
                            value={selectedOption}
                            onChange={setSelectedOption}
                            styles={customStyles}
                            isSearchable={false} // Disable search functionality
                            isClearable={false} // Disable clear button
                            placeholder="VAT Period:"
                            classNamePrefix="react-select"
                            components={{ SingleValue: CustomSingleValue }}
                        />
                    </div>

                    <div className="dropdown flex  xl:p-4">
                        <Dropdown
                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                            btnClassName="z-0 "
                            button={
                                <button className="flex gap-2  whitespace-nowrap rounded-[6px] border bg-primary p-2 px-4 text-white">
                                    <h3>Run Report</h3>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M5.83398 8.33398L10.0007 12.5007L14.1673 8.33398" stroke="currentColor" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            }
                        >
                            <ul className="absolute -right-8  !min-w-[200px]">
                                {/* <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"> */}
                                <div className="mx-2 py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                    <a
                                        href="#"
                                        className="block rounded-[6px] px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:font-medium hover:text-white dark:text-dark-light"
                                        role="menuitem"
                                    >
                                        Save as custom report
                                    </a>
                                    <a
                                        href="#"
                                        className="block rounded-[6px] px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:font-medium hover:text-white dark:text-dark-light"
                                        role="menuitem"
                                    >
                                        Accrual
                                    </a>
                                    <a
                                        href="#"
                                        className="block rounded-[6px] px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:font-medium hover:text-white dark:text-dark-light"
                                        role="menuitem"
                                    >
                                        Cash
                                    </a>
                                </div>
                                {/* </div> */}
                            </ul>
                        </Dropdown>
                    </div>
                </div>
            </div>
        </div>
    );
}

const customStyles2 = {
    control: (provided) => ({
        ...provided,
        borderRadius: '0.375rem', // 6px rounded
        borderColor: '#d1d5db', // Tailwind's gray-300 color
        minHeight: '30px',
        border: 'none', // Removes the border
        boxShadow: 'none', // Removes any box shadow
        padding: '0.5rem',
        '&:hover': {
            borderColor: '#4b5563', // Tailwind's gray-600 color on hover
        },
    }),
    menu: (provided) => ({
        ...provided,
        borderRadius: '0.375rem',
    }),
    option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isSelected ? '#4361EE' : 'white', // Blue background when selected
        color: state.isSelected ? 'white' : 'black', // White text if selected
        padding: '8px',
        '&:hover': {
            backgroundColor: state.isSelected ? '#4361EE' : '#f0f0f0', // Light gray on hover if not selected
            color: state.isSelected ? 'white' : 'black',
        },
    }),
    singleValue: (provided) => ({
        ...provided,
        color: '#111827', // Tailwind's gray-900 color for the selected option
    }),
    placeholder: (provided) => ({
        ...provided,
        color: '#6B7280', // Tailwind's gray-500 color
    }),
    indicatorSeparator: (provided) => ({
        display: 'none', // Removes the vertical separator line
    }),
};

const CustomSingleValue = ({ children, ...props }) => (
    <components.SingleValue {...props}>
        <span className="text-[14px] font-semibold">VAT Period: </span>
        {children}
    </components.SingleValue>
);
