import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { crosss, elispe, exportt, importt, mailto, manage, mesageto, online, pref, refresh, resret, threedot, whitesv } from '@/books-utilities/components/global/SVGS/AllSvgs';
export default function AllInoicesheader() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for first dropdown visibility
    const [isThreeDotDropdownOpen, setIsThreeDotDropdownOpen] = useState(false); // State for three dots dropdown visibility
    const [selectedOption, setSelectedOption] = useState('All'); // Track selected option
    const dropdownRef = useRef(null); // Reference for detecting outside clicks for the first dropdown
    const threeDotDropdownRef = useRef(null); // Reference for detecting outside clicks for the three-dot dropdown



    const { setValue } = useForm(); // Initialize react-hook-form
    // Dropdown options for the first dropdown
    const options = ['All', 'Draft', 'Locked', 'Pending Approval', 'Approved', 'Customer Viewed', 'Partially Paid', 'Unpaid', 'Overdue', 'Payment Initiated', 'Paid', 'Void', 'Write Off'];

    // Dropdown options for the three dots dropdown
    const threeDotOptions = [
        { label: 'Imported Invoice', icon: importt }, // Replace with your SVG icons
        { label: 'Export Invoice', icon: exportt },
        { label: 'Export Current View', icon: exportt },
        { label: 'Preferences', icon: pref },
        { label: 'Manage Custom Fields', icon: manage },
        { label: 'Online Payments', icon: online },
        { label: 'Refresh List', icon: refresh },
        { label: 'Reset Column Width', icon: resret },
    ];

    // Handle outside clicks for both dropdowns
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target) && threeDotDropdownRef.current && !threeDotDropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
                setIsThreeDotDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    // Handle option selection for the first dropdown
    const handleOptionClick = (option) => {
        setSelectedOption(option); // Update the selected option
        setValue('selectedOption', option); // Update react-hook-form value
        setIsDropdownOpen(false); // Close dropdown
        console.log('Selected Option:', option); // Log to console
    };

    // Handle option selection for the three dots dropdown
    const handleThreeDotOptionClick = (option) => {
        setIsThreeDotDropdownOpen(false); // Close three dots dropdown
        console.log('Three Dot Selected Option:', option.label); // Log to console
    };

    return (
        <div>



 <div className="flex items-center justify-end gap-4">
                    {/* Dropdown Toggle */}
                    <div onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="btn btn-primary flex w-fit cursor-pointer items-center justify-end gap-2">
                        <h2>{selectedOption}</h2>
                        {whitesv}
                    </div>

                    {/* Three Dots Icon */}
                    <div onClick={() => setIsThreeDotDropdownOpen(!isThreeDotDropdownOpen)} className="cursor-pointer">
                        {threedot}
                    </div>
                </div>



            <div className="relative mt-4 flex items-center justify-end gap-4">
                {/* Dropdown Toggle Button */}

                {/* Dropdown Options */}
                {isDropdownOpen && (
                    <div ref={dropdownRef} className="dropdown-container absolute right-0 top-0 w-64 rounded-md border border-gray-300 bg-white p-3 shadow-lg">
                        {/* Search Field */}
                        <input type="text" placeholder="Search" className="mb-2 w-full rounded-md border px-3 py-2 focus:outline-none" />

                        {/* Options List */}
                        <div className="options-list max-h-64 overflow-y-auto">
                            {options.map((option, index) => (
                                <div
                                    key={index}
                                    onClick={() => handleOptionClick(option)}
                                    className={`option-item hover:bg-blue-100 flex cursor-pointer items-center justify-between rounded-md px-3 py-2 hover:bg-primary hover:text-white ${
                                        selectedOption === option ? 'bg-primary text-white' : ''
                                    }`}
                                >
                                    <span>{option}</span>
                                </div>
                            ))}
                        </div>

                        {/* New Custom View Button */}
                        <div className="mt-3">
                            <button className="btn btn-primary bg-blue-500 w-full rounded-md py-2 text-white">+ New Custom View</button>
                        </div>
                    </div>
                )}

                {/* Three Dots Icon */}

                {/* Three Dot Dropdown */}
                {isThreeDotDropdownOpen && (
                    <div ref={threeDotDropdownRef} className="dropdown-container absolute right-0 top-0 w-64 rounded-md border border-gray-300 bg-white shadow-lg">
                        {/* Header */}
                        <div className=" rounded-t-md px-3 py-2 font-medium">Sort by</div>

                        {/* Options List */}
                        <div className="options-list max-h-64 overflow-y-auto p-2">
                            {threeDotOptions.map((option, index) => (
                                <div
                                    key={index}
                                    onClick={() => handleThreeDotOptionClick(option)}
                                    className="option-item flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 hover:bg-primary hover:text-white"
                                >
                                    {/* Icon */}
                                    <span>{option.icon}</span>
                                    {/* Label */}
                                    <span>{option.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
