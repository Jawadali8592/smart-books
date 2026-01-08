'use client';
import { number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
export default function Section6() {
    const [variants, setVariants] = useState([]);
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm(); 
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
                                        <input
                                            type="text"
                                            placeholder="Name"
                                            className="form-input w-full rounded-[6px] border px-3 py-2"
                                            value={variant.name}
                                            onChange={(e) => handleChange(variant.id, 'name', e.target.value)}
                                        />

                                        <span className="text-[14px] font-semibold">ID:</span>
                                    </div>
                                </div>
                            </label>
                        </div>

                        {/* SKU and EAN Fields */}
                        <div className="mb-2 grid max-w-[900px] gap-4  lg:grid-cols-2">
                            <div className="max-w-[450px] lg:max-w-none">
                                <label>SKU</label>
                                <input
                                    type="text"
                                    placeholder="SKU"
                                    {...register('sku', number_validation_required)}
                                    className="form-input w-full rounded-lg border px-3 py-2"
                                    value={variant?.sku}
                                    onChange={(e) => handleChange(variant.id, 'sku', e.target.value)}
                                />
                            </div>
                            <div className="max-w-[450px] lg:max-w-none">
                                <label>EAN</label>
                                <input
                                    type="text"
                                    placeholder="EAN"
                                    {...register('ean', number_validation_required)}
                                    className="form-input w-full rounded-lg border px-3 py-2"
                                    value={variant.ean}
                                    onChange={(e) => handleChange(variant.id, 'ean', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Quantity and Price Fields */}
                        <div className="mb-2">
                            <div className="max-w-[440px]">
                                <label>Default (Qty)</label>
                                <input
                                    type="number"
                                    placeholder="0"
                                    {...register('quantity', number_validation_required)}
                                    className="form-input w-full rounded-lg border px-3 py-2"
                                    value={variant.quantity}
                                    onChange={(e) => handleChange(variant.id, 'quantity', e.target.value)}
                                />
                            </div>
                            <div className="mt-2 max-w-[440px]">
                                <label>Default (GBP)</label>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    {...register('gbp', number_validation_required)}
                                    className="form-input w-full rounded-lg border px-3 py-2"
                                    value={variant.price}
                                    onChange={(e) => handleChange(variant.id, 'price', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Delete Button */}
                        <button onClick={() => removeVariant(variant.id)} className="btn btn-outline-danger absolute right-2 top-4">
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
