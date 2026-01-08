'use client';
// import { dropsv, ticksvg } from '@/signutils/utils/SVG'; // Import your tick SVG here
import React, { useState } from 'react';
import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';
import CUSTOMIZEREPORTSCOLOUM from './CUSTOMIZEREPORTSCOLOUM';

export default function FILTER() {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const filterAccounts = [
        { head: 'Accounts Without Zero Balance', para: 'Filter every account except the ones with zero-balance.' },
        { head: 'Accounts With Transactions', para: 'Filter the accounts with transactions that were created during the specified period.' },
    ];

    // State to keep track of the selected filter item
    const [selectedFilter, setSelectedFilter] = useState(null);

    const handleSelect = (index) => {
        setSelectedFilter(index); // Update the selected filter
    };

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('None');

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleApply = () => {
        // Handle apply action (e.g., submitting the selected option)
        setIsDropdownOpen(false);
    };

    const handleCancel = () => {
        // Handle cancel action
        setIsDropdownOpen(false);
    };

    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    const onSubmit = (data) => {
        console.log('Submitted Form Data:', data);
    };

    return (
        <div className="px-5">
            <div className="flex w-full justify-end gap-8 dark:text-dark-light border-y text-[14px] lg:font-medium text-center">
                <div className="dropdown flex border-r p-4">
                    <Dropdown
                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                        btnClassName="z-0"
                        button={
                            <>
                                Filter Accounts : {selectedFilter !== null ? filterAccounts[selectedFilter].head : 'Accounts Without Zero Balance'}
                                {/* <span>{dropsv}</span> */}
                            </>
                        }
                    >
                        <ul className="!min-w-[170px]">
                            {filterAccounts.map((item, index) => (
                                <div
                                    key={index}
                                    className="max-w-[280px] p-2"
                                    // Change bg color if selected
                                    onClick={() => handleSelect(index)}
                                >
                                    <div className={` cursor-pointer rounded-[6px] dark:text-dark-light border p-2 hover:bg-primary hover:text-white ${selectedFilter === index ? 'bg-primary text-white' : ''}`}>
                                        <div className="flex items-center">
                                            <div className="text-[14px] font-bold">{item.head}</div>
                                            {selectedFilter === index && (
                                                <span className="ml-2"></span> // Show tick icon if selected
                                            )}
                                        </div>
                                        <div className={`mt-1 text-[12px] text-[#888EA8] ${selectedFilter === index ? 'bg-primary text-white' : ''} `}>{item.para}</div>
                                    </div>
                                </div>
                            ))}
                        </ul>
                    </Dropdown>
                </div>

                <div className="relative border-r dark:text-dark-light p-4">
                    {/* Button to trigger dropdown */}
                    <div className="">
                        <button onClick={toggleDropdown} className="   bg-blue-500 flex gap-2 rounded">
                            Compare With
                            {/* {dropsv} */}
                        </button>
                    </div>

                    {/* Dropdown Content */}
                    {isDropdownOpen && (
                        <div className="absolute -right-6 top-10 z-0 mt-2 w-64 rounded border dark:border-none bg-white dark:bg-dark  p-4 shadow-lg">
                            <h3 className="mb-4 text-[14px] lg:font-semibold">Compare</h3>
                            <div className="h-[1px] w-full bg-[#E0E6ED]"></div>
                            <div className="mb-4">
                                <label className="mb-1 mt-3 block text-[14px] lg:font-bold">Compare Based on Period/Year</label>
                                <select className="w-full dark:bg-dark rounded-[6px] border p-2" value={selectedOption} onChange={(e) => setSelectedOption(e.target.value)}>
                                    <option value="None">None</option>
                                    <option value="Quarter">Quarter</option>
                                    <option value="Year">Year</option>
                                    {/* Add more options as needed */}
                                </select>
                            </div>

                            <div className="flex  space-x-2">
                                <button onClick={handleApply} className="bg-blue-500 rounded-[6px] bg-primary px-3 py-2 text-white">
                                    Apply
                                </button>
                                <button onClick={handleCancel} className="rounded-[6px] bg-[#D25747] px-3 py-2 text-white">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                <button onClick={toggleModal} className="p-4 text-center">
                    Customize Report Columns
                </button>

                <CUSTOMIZEREPORTSCOLOUM isModalOpen={isModalOpen} toggleModal={toggleModal} />
            </div>
        </div>
    );
}
