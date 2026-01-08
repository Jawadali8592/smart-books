'use client';
import React, { useState } from 'react';
import { cameraa, drrr, plu, serach } from '@/books-utilities/components/global/SVGS/AllSvgs';
import AnimateHeight from 'react-animate-height';
import Sortingdropdown from '../Sortingdropdown';
import { useForm } from 'react-hook-form';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import { number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
export default function Section8() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm(); // Ensure useForm is correctly imported and functional

    const [showRelationships, setShowRelationships] = useState(false);
    const [relatedProducts, setRelatedProducts] = useState([]);

    const sampleProduct = {
        id: 173924392,
        name: 'Laptop',
        sku: 'AHSHS',
        ean: '154151',
    };

    const addRelationship = () => {
        setRelatedProducts([...relatedProducts, sampleProduct]);
    };

    const [active2, setActive2] = useState('1');
    const togglePara2 = (value) => {
        setActive2((oldValue) => (oldValue === value ? '' : value));
    };

    const supply = ['Office'];

    return (
        <div className="p-4 ">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex gap-6">
                    {cameraa}
                    <h2 className="text-[14px] ">ID</h2>
                    <h2 className="text-[14px]  ">Product</h2>
                </div>
                <div className="text-[14px]">Relation Type</div>
            </div>
            <div className="mt-3 w-full border-t"></div>

            {!showRelationships ? (
                <>
                    <h2 className="mt-7 text-[14px] text-gray-500">
                        No related products. This table lists products from one variant group, sets that include the product, and relationships added manually.
                    </h2>
                    <div className="flex justify-end">
                        <button onClick={() => setShowRelationships(true)} className="btn btn-primary mt-4 ">
                            {plu} Add Relationships
                        </button>
                    </div>
                </>
            ) : (
                <div className="mt-4">
                    <div className="flex justify-end pb-4">
                        <button onClick={() => setShowRelationships(false)} className="btn btn-danger ">
                            Close
                        </button>
                    </div>

                    {/* Collapsible Section */}
                    <div className="mb-5">
                        <div className="space-y-2 font-semibold">
                            <div className="rounded border border-[#d3d3d3]">
                                <button
                                    type="button"
                                    className={`flex w-full items-center rounded-[6px] bg-gray-50 p-3 text-gray-700 ${active2 === '1' ? 'text-primary' : ''}`}
                                    onClick={() => togglePara2('1')}
                                >
                                    <div className="flex gap-1">
                                        {serach}
                                        Filtering the list of products
                                    </div>
                                    <div className={`ltr:ml-auto rtl:mr-auto ${active2 === '1' ? 'rotate-180' : ''}`}>{drrr}</div>
                                </button>
                                <AnimateHeight duration={300} height={active2 === '1' ? 'auto' : 0}>
                                    <div className="space-y-2 border-t border-[#d3d3d3] p-4 text-[13px] text-gray-600">
                                        <div className="grid max-w-[800px] items-center gap-4 lg:grid-cols-2">
                                            <div className="">
                                                <GlobalDropdown
                                                    label={'Category'}
                                                    label_style={' text-[14px] font-[600]'}
                                                    name={'Supplier'}
                                                    register={register}
                                                    errors={errors}
                                                    validation={false}
                                                    placeholder={'.'}
                                                    setValue={setValue}
                                                    options={supply}
                                                    defaultValue={supply[0]}
                                                    searching={false}
                                                />
                                            </div>
                                            <div className=" h-fit  ">
                                                <GlobalTextInput
                                                    label={'Product name'}
                                                    label_style={' text-[14px] font-[600]'}
                                                    name={'Product Code'}
                                                    register={register}
                                                    validation={false}
                                                    errors={errors}
                                                    placeholder={'.'}
                                                    isFullWidth={true}
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-10 grid max-w-[800px] gap-6 lg:grid-cols-2">
                                            <div className="grid grid-cols-2">
                                                <div>
                                                    <GlobalTextInput
                                                        label={'ID number'}
                                                        label_style={' text-[14px] font-[600]'}
                                                        name={'Product Code'}
                                                        register={register}
                                                        validation={number_validation_required}
                                                        errors={errors}
                                                        placeholder={'.'}
                                                        isFullWidth={true}
                                                    />
                                                </div>
                                                <div>
                                                    <h2 className=" pb-2 text-[14px] font-semibold">Tax</h2>
                                                    <div className="flex">
                                                        <input
                                                            id="iconRight"
                                                            type="text"
                                                            placeholder="0"
                                                            {...register('price', number_validation_required)} // Register the input field
                                                            className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                                        />
                                                        <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                                            <h2 className="whitespace-nowrap text-[#888EA8]">%</h2>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2">
                                                <div>
                                                    <GlobalTextInput
                                                        label={'SKU number'}
                                                        label_style={' text-[14px] font-[600]'}
                                                        name={'Product Code'}
                                                        register={register}
                                                        validation={number_validation_required}
                                                        errors={errors}
                                                        placeholder={'.'}
                                                        isFullWidth={true}
                                                    />
                                                </div>
                                                <div>
                                                    <GlobalTextInput
                                                        label={'EAN'}
                                                        label_style={' text-[14px] font-[600]'}
                                                        name={'Product Code'}
                                                        register={register}
                                                        validation={number_validation_required}
                                                        errors={errors}
                                                        placeholder={'.'}
                                                        isFullWidth={true}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </AnimateHeight>
                            </div>
                        </div>
                    </div>

                    {/* Add Relationships Section */}
                    <div className="mt-4 rounded-lg border p-4">
                        <h3 className="mb-2 font-bold">Add Relationships</h3>
                        <div className="mb-4 flex items-center justify-between">
                            <div className="mx-2 mt-4 flex items-center gap-20">
                                {cameraa}
                                <h2 className="text-[14px] font-semibold">ID</h2>

                                <h2 className="text-[14px] font-semibold">Name,Ean,Sku</h2>
                            </div>
                        </div>
                        <div className="flex items-center justify-between border-y">
                            <div className="flex items-center gap-10   rounded-lg p-2">
                                <span className=" rounded-lg bg-gray-200 p-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path
                                            d="M3.33317 3.33317H5.83317L7.49984 1.6665H12.4998L14.1665 3.33317H16.6665C17.1085 3.33317 17.5325 3.50877 17.845 3.82133C18.1576 4.13389 18.3332 4.55781 18.3332 4.99984V14.9998C18.3332 15.4419 18.1576 15.8658 17.845 16.1783C17.5325 16.4909 17.1085 16.6665 16.6665 16.6665H3.33317C2.89114 16.6665 2.46722 16.4909 2.15466 16.1783C1.8421 15.8658 1.6665 15.4419 1.6665 14.9998V4.99984C1.6665 4.55781 1.8421 4.13389 2.15466 3.82133C2.46722 3.50877 2.89114 3.33317 3.33317 3.33317ZM9.99984 5.83317C8.89477 5.83317 7.83496 6.27216 7.05356 7.05356C6.27216 7.83496 5.83317 8.89477 5.83317 9.99984C5.83317 11.1049 6.27216 12.1647 7.05356 12.9461C7.83496 13.7275 8.89477 14.1665 9.99984 14.1665C11.1049 14.1665 12.1647 13.7275 12.9461 12.9461C13.7275 12.1647 14.1665 11.1049 14.1665 9.99984C14.1665 8.89477 13.7275 7.83496 12.9461 7.05356C12.1647 6.27216 11.1049 5.83317 9.99984 5.83317ZM9.99984 7.49984C10.6629 7.49984 11.2988 7.76323 11.7676 8.23207C12.2364 8.70091 12.4998 9.3368 12.4998 9.99984C12.4998 10.6629 12.2364 11.2988 11.7676 11.7676C11.2988 12.2364 10.6629 12.4998 9.99984 12.4998C9.3368 12.4998 8.70091 12.2364 8.23207 11.7676C7.76323 11.2988 7.49984 10.6629 7.49984 9.99984C7.49984 9.3368 7.76323 8.70091 8.23207 8.23207C8.70091 7.76323 9.3368 7.49984 9.99984 7.49984Z"
                                            fill="#888EA8"
                                        />
                                    </svg>
                                </span>
                                <span className="text-gray-700 ">{sampleProduct.id}</span>
                                <div>
                                    <h4 className="font-semibold ">{sampleProduct.name}</h4>
                                    <p className="text-sm text-gray-500">
                                        SKU {sampleProduct?.sku} | EAN {sampleProduct.ean}
                                    </p>
                                </div>
                            </div>

                            <button
                                // onClick={addRelationship}

                                className="btn shadow-none"
                            >
                                {
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M15 10H10M10 10H5M10 10V5M10 10V15" stroke="#888EA8" stroke-width="1.25" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                }
                                <h2>Add</h2>
                            </button>
                        </div>
                        <div className="mt-6 flex justify-between">
                            <div className="">
                                <Sortingdropdown />
                            </div>

                            <h2 className="w-fit rounded-[6px] bg-[#4361EE1A] p-2 font-semibold text-primary">1</h2>
                        </div>
                    </div>

                    {/* Display Added Relationships */}
                    {/* {relatedProducts.length > 0 && (
                        <div className="mt-4">
                            <h3 className="font-bold">Related Products</h3>
                            <div className="mt-2 border-t"></div>
                            {relatedProducts.map((product, index) => (
                                <div key={index} className="mt-2 flex items-center justify-between rounded-lg border p-2">
                                    <span>{product.id}</span>
                                    <div>
                                        <h4 className="font-semibold">{product.name}</h4>
                                        <p className="text-sm text-gray-500">
                                            SKU {product?.sku} | EAN {product.ean}
                                        </p>
                                    </div>
                                    <button onClick={() => setRelatedProducts(relatedProducts.filter((_, i) => i !== index))} className="rounded-md bg-red-500 px-2 py-1 text-white">
                                        ✕ Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                    )} */}
                </div>
            )}
        </div>
    );
}
