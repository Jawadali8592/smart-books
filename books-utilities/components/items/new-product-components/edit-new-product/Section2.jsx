'use client';
import { number_validation_required, number_validation_required_no_decimal_point } from '@/books-utilities/utils/validations/input_vaildations';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import PopUp from '@/components/PopUp';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function Section2() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    // Ensure useForm is correctly imported and functional

    const onSubmit = (data) => {
        console.log('Form Data:', data);
    };

    const [modal, setModal] = useState(false);

    const pen = (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
            <path
                d="M14.1157 6.73028L14.1357 6.75028C14.3965 7.01111 14.6215 7.23611 14.7773 7.44028C14.9448 7.65944 15.0715 7.90361 15.0715 8.20361C15.0715 8.50361 14.944 8.74778 14.7773 8.96694C14.6215 9.17111 14.3965 9.39611 14.1357 9.65694L14.1157 9.67694L8.12067 15.6719L8.09317 15.6994C7.95817 15.8344 7.839 15.9536 7.68983 16.0386C7.54067 16.1236 7.3765 16.1644 7.19067 16.2111L7.15317 16.2194L4.959 16.7678L4.9415 16.7728C4.8071 16.8109 4.67006 16.839 4.5315 16.8569C4.40234 16.8703 4.18484 16.8678 4.01067 16.6928C3.8365 16.5178 3.83317 16.3003 3.84567 16.1711C3.8644 16.0408 3.89083 15.9117 3.92484 15.7844L3.93067 15.7619L4.484 13.5503L4.49317 13.5136C4.53984 13.3269 4.57984 13.1636 4.66484 13.0136C4.749 12.8644 4.869 12.7453 5.004 12.6094L5.0315 12.5828L11.0265 6.58778L11.0465 6.56778C11.3073 6.30694 11.5323 6.08194 11.7365 5.92611C11.9557 5.75861 12.1998 5.63194 12.4998 5.63194C12.7998 5.63194 13.044 5.75944 13.2632 5.92611C13.4673 6.08194 13.6923 6.30694 13.9532 6.56778L13.9732 6.58778L14.1157 6.73028ZM14.1157 6.73028L13.8215 7.02528"
                stroke="#4361EE"
                stroke-width="0.833333"
            />
            <path d="M10.4165 6.95361L12.9165 5.28694L15.4165 7.78694L13.7498 10.2869L10.4165 6.95361Z" fill="#4361EE" />
        </svg>
    );

    const supply = ['Rajoka Ltd'];

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <h2 className="text-[14px] font-bold">Sales and warehouse</h2>

                <div className="max-w-[200px]">
                    <h2 className="mt-4 pb-1 text-[14px] font-semibold">Price Default (GBP)</h2>
                    <div className="flex">
                        <input
                            id="iconRight"
                            type="text"
                            placeholder="0.00"
                            {...register('price', number_validation_required)} // Register the input field
                            className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                        />
                        <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                            <h2 className="whitespace-nowrap text-[#888EA8]">GBP</h2>
                        </div>
                    </div>
                </div>

                <div className="mt-3 h-fit max-w-[300px]">
                    <GlobalTextInput
                        label={'VAT rate'}
                        label_style={'text-[14px] font-[600]'} // Label style
                        name={'vatRate'} // Field name
                        register={register} // React Hook Form register function
                        validation={number_validation_required} // Validation rule
                        errors={errors} // Pass errors object
                        placeholder={'20'} // Placeholder value
                        isFullWidth={true} // Full width style for input field
                    />
                </div>

                <div className="mt-6 text-[14px] font-bold">Location in the warehouse / Quantity in warehouse</div>

                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {/* Stock Field */}
                    <div>
                        <h2 className="mt-4 pb-1 text-[14px] font-semibold">Stock</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="0"
                                {...register('stock', number_validation_required_no_decimal_point)} // Register the stock input field
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">pcs.</h2>
                            </div>
                        </div>
                    </div>

                    {/* Reservation Field */}
                    <div>
                        <h2 className="mt-4 pb-1 text-[14px] font-semibold">Reservation</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="0"
                                {...register('reservation', number_validation_required_no_decimal_point)} // Register the reservation input field
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">pcs.</h2>
                            </div>
                        </div>
                    </div>

                    {/* Stock - Incoming Field */}
                    <div>
                        <h2 className="mt-4 pb-1 text-[14px] font-semibold">Stock - Incoming</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="0"
                                {...register('stockIncoming', number_validation_required_no_decimal_point)} // Register the stock incoming input field
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">pcs.</h2>
                            </div>
                        </div>
                    </div>

                    {/* Stock - Threshold Field */}
                    <div>
                        <h2 className="mt-4 pb-1 text-[14px] font-semibold">Stock - Threshold</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="0"
                                {...register('stockThreshold', number_validation_required_no_decimal_point)} // Register the stock threshold input field
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">pcs.</h2>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-4 h-fit max-w-[300px]">
                    <GlobalTextInput
                        label={'Location'}
                        label_style={' text-[14px] font-[600]'}
                        name={'Location'} // Name for the field
                        register={register} // Register the input field with React Hook Form
                        validation={false} // No validation for this field
                        errors={errors} // Handle errors
                        placeholder={'Location'} // Placeholder text
                        isFullWidth={true} // Full width for the input field
                    />
                </div>

                <h2 className="mt-7 text-[14px] font-bold">Suppliers</h2>

                <div className="mt-6 grid max-w-[950px] grid-cols-1 items-center gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {/* Supplier Dropdown */}
                    <div className="">
                        <GlobalDropdown
                            label={'Supplier'}
                            label_style={' text-[14px] font-[600]'}
                            name={'Supplier'}
                            register={register}
                            errors={errors}
                            validation={false} // No validation needed for this field
                            placeholder={'.'}
                            setValue={setValue}
                            options={supply}
                            defaultValue={supply[0]}
                            searching={false}
                        />
                    </div>

                    {/* Product Code Input */}
                    <div className="h-fit">
                        <GlobalTextInput
                            label={'Product Code'}
                            label_style={' text-[14px] font-[600]'}
                            name={'Product Code'}
                            register={register}
                            validation={number_validation_required_no_decimal_point} // Validation for this field
                            errors={errors}
                            placeholder={'.'}
                            isFullWidth={true}
                        />
                    </div>

                    {/* Product Cost Input */}
                    <div>
                        <h2 className="pb-1 text-[14px] font-semibold">Product Cost</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="0"
                                {...register('price', number_validation_required)} // Register the input field
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">GBP</h2>
                            </div>
                        </div>
                    </div>
                </div>

                <button className="btn btn-outline-primary mt-6">Add next supplier</button>

                <div className="mt-6 text-[14px] font-bold">Costs</div>

                <div className="grid max-w-[630px] grid-cols-1 gap-6 lg:grid-cols-2">
                    <div>
                        <div onClick={() => setModal(true)} className="flex items-center justify-between">
                            <h2 className="mt-4 pb-1 text-[14px] font-semibold">Cost (average)</h2>
                            <div className="flex cursor-pointer gap-2 text-primary">{pen}Change</div>
                        </div>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="0"
                                {...register('cost', number_validation_required)} // Register the input field
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                            />
                            <div className="flex items-center justify-center border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">GBP</h2>
                            </div>
                        </div>
                    </div>

                    {/* Additional Cost (average) field */}
                    <div>
                        <div onClick={() => setModal(true)} className="flex items-center justify-between">
                            <h2 className="mt-4 pb-1 text-[14px] font-semibold">Additional Cost (average)</h2>
                            <div className="flex cursor-pointer gap-2 text-primary">{pen}Change</div>
                        </div>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="0"
                                {...register('additionalCost', number_validation_required)} // Register the input field
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">GBP</h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div className="mt-6 flex justify-end">
                    <button type="submit" className="btn btn-primary">
                        Submit
                    </button>
                </div> */}
            </form>
            <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[650px]">
                <div className="h-auto p-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-[14px] font-bold">Modifying average cost</h2>
                        <div onClick={() => setModal(false)} className="cursor-pointer  p-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M5.63281 14.3692L10.002 10L14.3711 14.3692M14.3711 5.63086L10.0011 10L5.63281 5.63086" stroke="#EC563C" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>

                    <h3 className="mt-6 text-[14px]">
                        Modifying the average cost may cause that its previous calculations based on purchase orders will be lost, so modify it only if you are sure that the currently calculated one
                        does not correspond with the actual average cost for that product (the new average cost set will be taken into account for the next calculations when taking new purchase orders
                        into stock).
                    </h3>

                    <label className="mt-[30px] inline-flex">
                        <input type="checkbox" className="form-checkbox rounded-full outline-primary" />
                        <span>Set average cost manually</span>
                    </label>

                    <div className="mt-6">
                        <label className="inline-flex">
                            <input type="checkbox" className="form-checkbox rounded-full outline-primary" />
                            <span>Reset average cost</span>
                        </label>
                    </div>

                    <div className="mt-3 flex justify-end gap-4">
                        <button onClick={() => setModal(false)} className="btn shadow-none ">
                            Cancel
                        </button>

                        <button className="btn btn-primary">Modify average cost</button>
                    </div>
                </div>
            </PopUp>

            <div className="mt-[100px] flex flex-wrap items-center justify-between md:flex-nowrap">
                <div className="flex flex-wrap gap-4 md:flex-nowrap">
                    <button className="btn btn-outline-danger gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                            <path
                                d="M16.75 5.28691L16.2333 13.6411C16.1017 15.7752 16.0358 16.8427 15.5 17.6102C15.2355 17.9895 14.8949 18.3097 14.5 18.5502C13.7025 19.0369 12.6333 19.0369 10.495 19.0369C8.35333 19.0369 7.2825 19.0369 6.48333 18.5494C6.08824 18.3083 5.74768 17.9876 5.48333 17.6077C4.94833 16.8394 4.88333 15.7702 4.755 13.6327L4.25 5.28691M3 5.28691H18M13.88 5.28691L13.3108 4.11357C12.9333 3.33357 12.7442 2.94441 12.4183 2.70107C12.346 2.64717 12.2693 2.59923 12.1892 2.55774C11.8283 2.37024 11.395 2.37024 10.5292 2.37024C9.64083 2.37024 9.19667 2.37024 8.82917 2.56524C8.74793 2.60875 8.67044 2.65892 8.5975 2.71524C8.26833 2.96774 8.08417 3.37191 7.71583 4.17941L7.21083 5.28691"
                                stroke="currentColor"
                                stroke-width="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <h2>Delete Draft</h2>
                    </button>
                    <button className="btn bg-gray-100 px-6 shadow-none">Save Drafts</button>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 md:mt-0 md:flex-nowrap">
                    <button className="btn px-6 shadow-none ">Cancel</button>

                    <button className="btn btn-primary ">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                            <path d="M15 10.7036H10M10 10.7036H5M10 10.7036V5.70361M10 10.7036V15.7036" stroke="white" stroke-width="1.25" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Create Product
                    </button>
                </div>
            </div>
        </div>
    );
}
