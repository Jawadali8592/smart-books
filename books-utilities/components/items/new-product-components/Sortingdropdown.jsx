'use client';
import React, { useState } from 'react';

export default function Sortingdropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const [sortBy, setSortBy] = useState('Product ID');
    const [order, setOrder] = useState('Ascending');

    const toggleDropdown = () => setIsOpen(!isOpen);

    const handleSortBy = (field) => {
        setSortBy(field);
        setIsOpen(false);
    };

    const handleOrder = (selectedOrder) => {
        setOrder(selectedOrder);
        setIsOpen(false);
    };

    return (
        <div className="relative inline-block text-left">
            {/* Dropdown Trigger */}
            <button onClick={toggleDropdown} className="flex items-center justify-between rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow-sm hover:bg-gray-50">
                {`${sortBy}, ${order}`}
                <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                    <div className="mx-2 py-1 ">
                        {/* Sort By Section */}
                        <div className="px-4 py-2 font-semibold text-gray-900">Sort by</div>
                        <button
                            onClick={() => handleSortBy('Product ID')}
                            className={`block w-full px-4 py-2 text-start text-sm ${
                                sortBy === 'Product ID' ? 'rounded-[6px] bg-primary text-white' : 'text-gray-700'
                            } rounded-[6px] hover:bg-primary hover:text-white`}
                        >
                            Product ID
                        </button>
                        <button
                            onClick={() => handleSortBy('Product Name')}
                            className={`block w-full px-4 py-2 text-start text-sm ${
                                sortBy === 'Product Name' ? 'rounded-[6px] bg-primary text-white' : 'text-gray-700'
                            } rounded-[6px] hover:bg-primary hover:text-white`}
                        >
                            Product Name
                        </button>
                        <button
                            onClick={() => handleSortBy('EAN')}
                            className={`block w-full px-4 py-2 text-start text-sm ${
                                sortBy === 'EAN' ? 'bbg-primary rounded-[6px] text-white' : 'text-gray-700'
                            } rounded-[6px] hover:bg-primary hover:text-white`}
                        >
                            EAN
                        </button>
                        <button
                            onClick={() => handleSortBy('SKU')}
                            className={`block w-full px-4 py-2 text-start text-sm ${
                                sortBy === 'SKU' ? 'rounded-[6px] bg-primary text-white' : 'text-gray-700'
                            } rounded-[6px] hover:bg-primary hover:text-white`}
                        >
                            SKU
                        </button>

                        {/* Order Section */}
                        <div className="px-4 py-2 font-semibold text-gray-900">Order</div>
                        <button
                            onClick={() => handleOrder('Descending')}
                            className={`block w-full px-4 py-2 text-start text-sm ${
                                order === 'Descending' ? 'rounded-[6px] bg-primary text-white' : 'text-gray-700'
                            } rounded-[6px] hover:bg-primary hover:text-white`}
                        >
                            <div className="flex gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path
                                        d="M11.25 13.75L12.1337 12.8663L14.375 15.1075V2.5H15.625V15.1075L17.8663 12.8663L18.75 13.75L15 17.5L11.25 13.75ZM1.25 11.25H10V12.5H1.25V11.25ZM3.75 7.5H10V8.75H3.75V7.5ZM6.25 3.75H10V5H6.25V3.75Z"
                                        fill="currentColor"
                                    />
                                </svg>
                                Descending
                            </div>
                        </button>
                        <button
                            onClick={() => handleOrder('Ascending')}
                            className={`block w-full px-4 py-2 text-start text-sm ${
                                order === 'Ascending' ? 'rounded-[6px] bg-primary text-white' : 'text-gray-700'
                            } rounded-[6px] hover:bg-primary hover:text-white`}
                        >
                            <div className="flex gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path
                                        d="M11.25 6.25L12.1337 7.13375L14.375 4.8925V17.5H15.625V4.8925L17.8663 7.13375L18.75 6.25L15 2.5L11.25 6.25ZM1.25 8.75H10V7.5H1.25V8.75ZM3.75 12.5H10V11.25H3.75V12.5ZM6.25 16.25H10V15H6.25V16.25Z"
                                        fill="currentColor"
                                    />
                                </svg>
                                Ascending
                            </div>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
