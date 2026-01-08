'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';

import InventoryPopup1 from '../InventoryEditPopup-utils/InventoryPopup1';

export default function InventoryView1() {
    const {
        register,

        setValue,

        formState: { errors },
    } = useForm();

    const [selectedStar, setSelectedStar] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    // Function to toggle the popup visibility
    const togglePopup = () => {
        setIsPopupOpen(!isPopupOpen);
    };
    const stars = [
        { id: 1, color: 'text-[#98B4DF]' },
        { id: 2, color: 'text-[#98505E]' },
        { id: 3, color: 'text-[#147042]' },
        { id: 4, color: 'text-[#DF6335]' },
        { id: 5, color: 'text-[#D54839]' },
    ];

    const manufac = ['Select manufacturer', 'Bryxo'];

    const catagory = ['Not Selected', 'office'];

    const handleSelect = (id) => {
        setSelectedStar(id);
        setIsOpen(false); // Close the dropdown after selection
    };

    const handleOutsideClick = (e) => {
        if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setIsOpen(false); // Close the dropdown if clicked outside
        }
    };

    useEffect(() => {
        document.addEventListener('click', handleOutsideClick);
        return () => {
            document.removeEventListener('click', handleOutsideClick);
        };
    }, []);

    return (
        <div>
            <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-bold">New Product</h2>

                <div className="relative inline-block text-left" ref={dropdownRef}>
                    {/* Dropdown button */}
                    <button
                        onClick={() => setIsOpen((prev) => !prev)} // Toggle dropdown
                        className="flex items-center rounded-md border bg-white px-4 py-2 shadow-sm hover:bg-gray-100"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill={selectedStar ? stars[selectedStar - 1]?.color.split('-')[1] : 'none'}
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className={`h-6 w-6 ${selectedStar ? stars[selectedStar - 1].color : 'text-gray-400'}`}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 17.25L8.11 19.697c-.45.273-1.024-.14-.936-.672l.73-4.256-3.072-2.994c-.39-.38-.177-1.053.35-1.126l4.264-.62 1.902-3.855c.262-.53 1.053-.53 1.315 0l1.902 3.855 4.264.62c.526.073.74.745.35 1.126l-3.072 2.994.73 4.256c.088.532-.487.945-.936.672L12 17.25z"
                            />
                        </svg>
                        <span className="ml-2">Star {selectedStar || '...'}</span>
                    </button>

                    {/* Dropdown menu */}
                    {isOpen && (
                        <div className="absolute z-10 mt-2 w-20 rounded-md border bg-white shadow-lg">
                            {stars.map((star) => (
                                <button key={star.id} onClick={() => handleSelect(star.id)} className={`flex justify-center p-2 hover:bg-gray-100 ${selectedStar === star.id ? 'bg-gray-200' : ''}`}>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill={selectedStar === star.id ? star.color.split('-')[1] : 'none'}
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className={`h-6 w-6 ${star.color}`}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 17.25L8.11 19.697c-.45.273-1.024-.14-.936-.672l.73-4.256-3.072-2.994c-.39-.38-.177-1.053.35-1.126l4.264-.62 1.902-3.855c.262-.53 1.053-.53 1.315 0l1.902 3.855 4.264.62c.526.073.74.745.35 1.126l-3.072 2.994.73 4.256c.088.532-.487.945-.936.672L12 17.25z"
                                        />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/*right*/}

            <div className="mt-5">
                <h2 className="text-[14px] font-semibold">Product name</h2>

                <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Product name</h2>
            </div>

            <div className="mt-8 grid max-w-[950px] items-center gap-5 md:grid-cols-2 lg:grid-cols-3">
                <div>
                    <h2 className="text-[14px] font-semibold">Category</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Select category</h2>
                </div>

                <div>
                    <h2 className="text-[14px] font-semibold">Manufacturer</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Select manufacturer</h2>
                </div>

                <div className="h-fit">
                    <div>
                        <h2 className="text-[14px] font-semibold">Tags</h2>

                        <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Product tags</h2>
                    </div>
                </div>
            </div>

            <div className="mt-8 grid max-w-[950px] items-center gap-5 md:grid-cols-2 lg:grid-cols-3">
                <div className="h-fit">
                    <h2 className="text-[14px] font-semibold">SKU</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">SKU</h2>
                </div>

                <div className="h-fit">
                    <h2 className="text-[14px] font-semibold">EAN</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">EAN</h2>
                </div>

                <div className="h-fit">
                    <h2 className="text-[14px] font-semibold">ASIN</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">ASIN</h2>
                </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                <div className="h-fit">
                    <h2 className="text-[14px] font-semibold">Weight</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Weight</h2>
                </div>

                <div className="h-fit">
                    <h2 className="text-[14px] font-semibold">Height</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Height</h2>
                </div>

                <div className="h-fit">
                    <h2 className="text-[14px] font-semibold">Width</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Width</h2>
                </div>

                <div className="h-fit">
                    <h2 className="text-[14px] font-semibold">Length</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Length</h2>
                </div>
            </div>

            <h2 className="mt-6">
                {' '}
                You have not created any short additional fields.<span className="text-[14px] font-bold text-primary"> Add a new field.</span>
            </h2>

            <div className="mt-20 flex justify-end">
                <button onClick={togglePopup} className="btn btn-primary gap-1 items-end">
                    <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                        <path
                            d="M17.6809 2.92695C17.4074 2.63933 17.0791 2.40934 16.7153 2.25055C16.3516 2.09175 15.9597 2.00735 15.5628 2.00231C15.1659 1.99728 14.7721 2.07172 14.4044 2.22124C14.0367 2.37077 13.7027 2.59236 13.4219 2.87295L4.04693 12.248C3.71934 12.5756 3.4918 12.9897 3.39093 13.442L2.51393 17.392C2.49563 17.474 2.49833 17.5594 2.52179 17.6402C2.54524 17.7209 2.58868 17.7945 2.6481 17.854C2.70752 17.9135 2.78099 17.9571 2.86172 17.9807C2.94245 18.0043 3.02782 18.0071 3.10993 17.989L7.03693 17.116C7.50473 17.0128 7.93305 16.7775 8.27093 16.438L17.6289 7.07995C18.1774 6.53119 18.4899 5.78986 18.4996 5.01403C18.5093 4.2382 18.2155 3.48928 17.6809 2.92695ZM14.1289 3.57995C14.3118 3.3944 14.5297 3.24687 14.7698 3.14587C15.01 3.04487 15.2678 2.99239 15.5284 2.99145C15.7889 2.99052 16.0471 3.04115 16.288 3.14043C16.5289 3.23971 16.7477 3.38567 16.932 3.56991C17.1162 3.75414 17.2622 3.97302 17.3615 4.21391C17.4607 4.45481 17.5114 4.71297 17.5104 4.97352C17.5095 5.23407 17.457 5.49186 17.356 5.73204C17.255 5.97222 17.1075 6.19004 16.9219 6.37295L16.2509 7.04395L13.4579 4.25195L14.1289 3.57995ZM12.7509 4.95995L15.5439 7.75195L7.56393 15.732C7.3605 15.9371 7.10215 16.0791 6.81993 16.141L3.65993 16.843L4.36793 13.66C4.42693 13.393 4.56093 13.149 4.75393 12.956L12.7509 4.95995Z"
                            fill="white"
                        />
                    </svg>
                    Edit Product
                </button>
            </div>

            {isPopupOpen && <InventoryPopup1 setIsPopupOpen={setIsPopupOpen} />}


        </div>
    );
}
