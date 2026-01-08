'use client';

import React, { useState } from 'react';
import InventoryPopup5 from '../InventoryEditPopup-utils/InventoryPopup5';

export default function InventoryView5() {
    const [variants, setVariants] = useState([]);

    const addVariant = () => {
        setVariants([
            ...variants,
            {
                id: Date.now(),
                name: '',
                sku: '',
                ean: '',
                qty: 0,
                price: 0.0,
            },
        ]);
    };

    const removeVariant = (id) => {
        setVariants(variants.filter((variant) => variant.id !== id));
    };

    const [isPopupOpen, setIsPopupOpen] = useState(false);

    // Function to toggle the popup visibility
    const togglePopup = () => {
        setIsPopupOpen(!isPopupOpen);
    };

    const handleChange = (id, field, value) => {
        setVariants(variants.map((variant) => (variant.id === id ? { ...variant, [field]: value } : variant)));
    };

    return (
        <div className="w-full p-4">
            <h3 className="mb-2 text-[14px] font-bold">Variants</h3>

            {/* Add Variant Button */}
            <button onClick={addVariant} className="w-full items-center rounded-[6px] border px-3 py-2  text-left hover:bg-gray-100 md:flex md:justify-between">
                <div className="flex gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M15 10H10M10 10H5M10 10V5M10 10V15" stroke="#888EA8" stroke-width="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <h2 className="text-[14px] text-[#888EA8]">Add a variant</h2>
                </div>
                <span className="mt-6 text-[14px] md:mt-0">
                    Each variant can be a different <span className="font-bold">size, color of</span> the same product.
                </span>
            </button>

            {/* Variants List */}
            <div className="mt-4 space-y-4">
                {variants.map((variant, index) => (
                    <div key={variant.id} className="relative rounded-lg border bg-white p-4 shadow-sm">
                        {/* Product Name and ID */}
                        <div className="mb-2 mt-6 flex items-center gap-3 ">
                            <label className="flex w-full items-center  gap-2">
                                <span className="mt-6 rounded-lg bg-gray-200 p-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path
                                            d="M3.33317 3.33317H5.83317L7.49984 1.6665H12.4998L14.1665 3.33317H16.6665C17.1085 3.33317 17.5325 3.50877 17.845 3.82133C18.1576 4.13389 18.3332 4.55781 18.3332 4.99984V14.9998C18.3332 15.4419 18.1576 15.8658 17.845 16.1783C17.5325 16.4909 17.1085 16.6665 16.6665 16.6665H3.33317C2.89114 16.6665 2.46722 16.4909 2.15466 16.1783C1.8421 15.8658 1.6665 15.4419 1.6665 14.9998V4.99984C1.6665 4.55781 1.8421 4.13389 2.15466 3.82133C2.46722 3.50877 2.89114 3.33317 3.33317 3.33317ZM9.99984 5.83317C8.89477 5.83317 7.83496 6.27216 7.05356 7.05356C6.27216 7.83496 5.83317 8.89477 5.83317 9.99984C5.83317 11.1049 6.27216 12.1647 7.05356 12.9461C7.83496 13.7275 8.89477 14.1665 9.99984 14.1665C11.1049 14.1665 12.1647 13.7275 12.9461 12.9461C13.7275 12.1647 14.1665 11.1049 14.1665 9.99984C14.1665 8.89477 13.7275 7.83496 12.9461 7.05356C12.1647 6.27216 11.1049 5.83317 9.99984 5.83317ZM9.99984 7.49984C10.6629 7.49984 11.2988 7.76323 11.7676 8.23207C12.2364 8.70091 12.4998 9.3368 12.4998 9.99984C12.4998 10.6629 12.2364 11.2988 11.7676 11.7676C11.2988 12.2364 10.6629 12.4998 9.99984 12.4998C9.3368 12.4998 8.70091 12.2364 8.23207 11.7676C7.76323 11.2988 7.49984 10.6629 7.49984 9.99984C7.49984 9.3368 7.76323 8.70091 8.23207 8.23207C8.70091 7.76323 9.3368 7.49984 9.99984 7.49984Z"
                                            fill="#888EA8"
                                        />
                                    </svg>
                                </span>
                                <div className="w-full max-w-[450px] ">
                                    <label>Product name</label>
                                    <div className="flex items-center gap-4">
                                        <h2 className="w-[300px] text-[14px] font-semibold  text-[#888EA8]">Name</h2>

                                        <span className="text-[14px] font-semibold">ID:</span>
                                    </div>
                                </div>
                            </label>
                        </div>

                        {/* SKU and EAN Fields */}
                        <div className="mb-2 mt-5 grid max-w-[900px]  gap-4 lg:grid-cols-2">
                            <div className="max-w-[450px] lg:max-w-none">
                                <label>SKU</label>
                                <h2 className="text-[14px] font-semibold text-[#888EA8]  ">SKU</h2>
                            </div>
                            <div className="max-w-[450px] lg:max-w-none">
                                <label>EAN</label>
                                <h2 className="text-[14px] font-semibold text-[#888EA8]  ">EAN</h2>
                            </div>
                        </div>

                        {/* Quantity and Price Fields */}
                        <div className="mb-2 mt-5">
                            <div className="max-w-[440px]">
                                <label>Default (Qty)</label>
                                <h2 className="w-[300px] text-[14px] font-semibold  text-[#888EA8]">12</h2>
                            </div>
                            <div className="mt-5 max-w-[440px]">
                                <label>Default (GBP)</label>
                                <h2 className="w-[300px] text-[14px] font-semibold  text-[#888EA8]">0.00</h2>
                            </div>
                        </div>

                        {/* Delete Button */}
                        <button onClick={() => removeVariant(variant.id)} className="btn btn-outline-danger absolute right-2 top-4">
                            Delete
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-10 flex justify-end">
                <button onClick={togglePopup} className="btn btn-primary items-end gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                        <path
                            d="M17.6809 2.92695C17.4074 2.63933 17.0791 2.40934 16.7153 2.25055C16.3516 2.09175 15.9597 2.00735 15.5628 2.00231C15.1659 1.99728 14.7721 2.07172 14.4044 2.22124C14.0367 2.37077 13.7027 2.59236 13.4219 2.87295L4.04693 12.248C3.71934 12.5756 3.4918 12.9897 3.39093 13.442L2.51393 17.392C2.49563 17.474 2.49833 17.5594 2.52179 17.6402C2.54524 17.7209 2.58868 17.7945 2.6481 17.854C2.70752 17.9135 2.78099 17.9571 2.86172 17.9807C2.94245 18.0043 3.02782 18.0071 3.10993 17.989L7.03693 17.116C7.50473 17.0128 7.93305 16.7775 8.27093 16.438L17.6289 7.07995C18.1774 6.53119 18.4899 5.78986 18.4996 5.01403C18.5093 4.2382 18.2155 3.48928 17.6809 2.92695ZM14.1289 3.57995C14.3118 3.3944 14.5297 3.24687 14.7698 3.14587C15.01 3.04487 15.2678 2.99239 15.5284 2.99145C15.7889 2.99052 16.0471 3.04115 16.288 3.14043C16.5289 3.23971 16.7477 3.38567 16.932 3.56991C17.1162 3.75414 17.2622 3.97302 17.3615 4.21391C17.4607 4.45481 17.5114 4.71297 17.5104 4.97352C17.5095 5.23407 17.457 5.49186 17.356 5.73204C17.255 5.97222 17.1075 6.19004 16.9219 6.37295L16.2509 7.04395L13.4579 4.25195L14.1289 3.57995ZM12.7509 4.95995L15.5439 7.75195L7.56393 15.732C7.3605 15.9371 7.10215 16.0791 6.81993 16.141L3.65993 16.843L4.36793 13.66C4.42693 13.393 4.56093 13.149 4.75393 12.956L12.7509 4.95995Z"
                            fill="white"
                        />
                    </svg>
                    Edit Product
                </button>
            </div>

            {isPopupOpen && <InventoryPopup5 setIsPopupOpen={setIsPopupOpen} />}
        </div>
    );
}
