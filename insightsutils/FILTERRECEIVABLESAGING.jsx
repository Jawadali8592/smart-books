'use client';

import React, { useState } from 'react';

import { useSelector } from 'react-redux';
import CUSTOMIZEREPORTSCOLOUM from './CUSTOMIZEREPORTSCOLOUM';
import Select, { components } from 'react-select';
import { aerow } from './SVG';

export default function FILTERRECEIVABLESAGING() {
    const options = [
        { value: 'outstandingInvoice', label: 'Outstanding Invoice Amount' },
        { value: 'invoiceCount', label: 'Invoice Count' },
        { value: 'totalRevenue', label: 'Total Revenue' },
    ];

    const options1 = [
        { value: 'invoice', label: 'Invoice' },
        { value: 'creditNote', label: 'Credit Note' },
        { value: 'journal', label: 'Journal' },
    ];

    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    const [selectedOption, setSelectedOption] = useState(options[0]);

    const [selectedOption1, setSelectedOption1] = useState(options[0]);

    const [isOpen, setIsOpen] = useState(false);
    const [interval, setInterval] = useState('4');
    const [quantity, setQuantity] = useState('15');
    const [timeUnit, setTimeUnit] = useState('days');

    const handleApply1 = () => {
        setIsOpen(false);
        // Add apply logic if needed
    };

    const handleCancel1 = () => {
        setIsOpen(false);
    };

    return (
        <div className="px-5">
            <div className="flex w-full justify-end gap-8 border-y text-[14px] font-medium">
                <div className="border-r py-3">
                    <Select
                        options={options1}
                        placeholder="Ageing By:" // Placeholder text
                        isSearchable={true} // Enables the search input
                        styles={customStyles3}
                        value={selectedOption1}
                        onChange={setSelectedOption1}
                        components={{
                            SingleValue: CustomSingleValue2,
                            IndicatorSeparator: () => null, // Hide separator line
                        }}
                    />
                </div>
                <div className="w-full max-w-xs border-r py-3">
                    {/* Trigger for the dropdown */}
                    <Select
                        options={options}
                        value={selectedOption}
                        onChange={setSelectedOption}
                        styles={customStyles2}
                        isSearchable={false} // Disable search functionality
                        isClearable={false} // Disable clear button
                        placeholder="Show By: Outstanding Invoice Amount"
                        classNamePrefix="react-select"
                        components={{ SingleValue: CustomSingleValue }}
                    />
                </div>

                <div className="relative">
                    {/* Trigger to open the dropdown */}
                    <div onClick={() => setIsOpen(!isOpen)} className="flex min-w-[220px] cursor-pointer items-center gap-2    border-r px-4 py-4 text-gray-700 ">
                        Aging Interval:{' '}
                        <strong>
                            {interval} x {quantity} {timeUnit.charAt(0).toUpperCase() + timeUnit.slice(1)}
                        </strong>
                        {aerow}
                    </div>

                    {/* Dropdown content */}
                    {isOpen && (
                        <div className="absolute -left-6 top-full z-10  mt-2 w-64 bg-white p-4 shadow-lg">
                            <div className="mb-2 text-[14px] font-semibold">Aging Intervals </div>
                            <div className="h-[1px] w-full max-w-[300px] bg-[#E0E6ED]"></div>

                            {/* Interval Select */}

                            <Select
                                options={intervalOptions}
                                value={intervalOptions.find((option) => option.value === interval)}
                                onChange={(option) => setInterval(option.value)}
                                styles={customStyles}
                                isSearchable={true}
                                className="mb-4 mt-4"
                            />

                            {/* Quantity and Time Unit */}
                            <label className="mb-1 block text-gray-600">Intervals of</label>
                            <div className="flex items-center gap-2">
                                <Select
                                    options={quantityOptions}
                                    value={quantityOptions.find((option) => option.value === quantity)}
                                    onChange={(option) => setQuantity(option.value)}
                                    styles={customStyles}
                                    isSearchable={false}
                                    className="w-1/2"
                                />
                                <Select
                                    options={timeUnitOptions}
                                    value={timeUnitOptions.find((option) => option.value === timeUnit)}
                                    onChange={(option) => setTimeUnit(option.value)}
                                    styles={customStyles}
                                    isSearchable={false}
                                    className="w-1/2"
                                />
                            </div>
                            <div className="mt-5 h-[1px] w-full max-w-[300px] bg-[#E0E6ED]"></div>
                            {/* Buttons */}
                            <div className="mt-4 flex gap-3">
                                <button onClick={handleApply1} className="hover:bg-blue-600 rounded-[6px] bg-primary px-4 py-2 text-white">
                                    Apply
                                </button>
                                <button onClick={handleCancel1} className="rounded-[6px] bg-[#D25747] px-4 py-2 text-white hover:bg-red-600">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                <button onClick={toggleModal} className="p-4">
                    Customize Report Columns
                </button>

                <CUSTOMIZEREPORTSCOLOUM isModalOpen={isModalOpen} toggleModal={toggleModal} />
            </div>
        </div>
    );
}

// Options for the select dropdowns
const intervalOptions = Array.from({ length: 20 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString(),
}));

const quantityOptions = Array.from({ length: 30 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString(),
}));

const timeUnitOptions = [
    { value: 'days', label: 'Days' },
    { value: 'weeks', label: 'Weeks' },
];

// Custom styles for React Select to use Tailwind
const customStyles = {
    control: (provided) => ({
        ...provided,
        borderRadius: '0.375rem', // 6px rounded
        borderColor: '#d1d5db', // Tailwind's gray-300 color
        minHeight: '30px',
        boxShadow: 'none',
        padding: '0.1rem',
        '&:hover': {
            borderColor: '#4b5563', // Tailwind's gray-600 color on hover
        },
    }),
    menu: (provided) => ({
        ...provided,
        borderRadius: '0.375rem',
    }),
};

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

const customStyles3 = {
    control: (provided) => ({
        ...provided,
        minWidth: '200px',
        borderRadius: '8px',
        borderColor: '#ccc',
        boxShadow: 'none',
        padding: '4px 8px',
        borderRadius: '6px',
        border: 'none',
    }),
    placeholder: (provided) => ({
        ...provided,
        color: '#333',
        fontWeight: 'normal',
    }),
    singleValue: (provided) => ({
        ...provided,
        color: '#333',
        fontWeight: 'normal',
    }),
    menu: (provided) => ({
        ...provided,
        borderRadius: '8px',
        marginTop: '0px',
    }),
    option: (provided, { isFocused, isSelected }) => ({
        ...provided,
        padding: '8px 12px',
        backgroundColor: isSelected ? '#e6f7ff' : isFocused ? '#4361EE' : 'white',
        color: isSelected ? 'black' : isFocused ? 'white' : 'black',
        cursor: 'pointer',
        ':hover': {
            backgroundColor: '#4361EE', // Changes background on hover
            color: 'white', // Changes text to white on hover
        },
    }),
};

const CustomSingleValue = ({ children, ...props }) => (
    <components.SingleValue {...props}>
        <span className="text-gray-500">Show By: </span>
        {children}
    </components.SingleValue>
);

const CustomSingleValue2 = ({ children, ...props }) => (
    <components.SingleValue {...props}>
        <span className="text-gray-500">Ageing By: </span>
        {children}
    </components.SingleValue>
);
