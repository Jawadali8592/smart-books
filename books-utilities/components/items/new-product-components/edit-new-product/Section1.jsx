'use client';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import PopUp from '@/components/PopUp';
import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import Popupeditproduct from './popupedit/Popupeditproduct';
import { number_validation_not_required, number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';

export default function Section1() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const [selectedStar, setSelectedStar] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [modal, setModal] = useState(false);
    const stars = [
        { id: 1, color: 'text-[#98B4DF]' },
        { id: 2, color: 'text-[#98505E]' },
        { id: 3, color: 'text-[#147042]' },
        { id: 4, color: 'text-[#DF6335]' },
        { id: 5, color: 'text-[#D54839]' },
    ];

    const manufac = ['Select manufacturer', 'Bryxo'];
    const [productName, setProductName] = useState('');
    const catagory = ['Not Selected', 'office'];

    const handleSelect = (id) => {
        setSelectedStar(id);
        setIsOpen(false); // Close the dropdown after selection
        setValue('starRating', id);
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

    const onSubmit = (data) => {
        console.log('Form Data:', data);
    };

    const handleInputChange = (e) => {
        const value = e.target.value;
        setProductName(value);
        setValue('productName', value); // Update the react-hook-form value
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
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
                                    <button
                                        key={star.id}
                                        onClick={() => handleSelect(star.id)} // Update selection
                                        className={`flex justify-center p-2 hover:bg-gray-100 ${selectedStar === star.id ? 'bg-gray-200' : ''}`}
                                    >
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

                <div>
                    <h2 className="mt-4 pb-1 text-[14px] font-semibold">Product name</h2>
                    <div className="flex">
                        <input
                            id="iconRight"
                            type="text"
                            placeholder="Enter product name"
                            className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                            onChange={handleInputChange}
                            {...register('productName', { required: 'Product name is required' })}
                        />
                        <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                            <h2 className="whitespace-nowrap text-[#888EA8]">Character count: {productName.length}</h2>
                        </div>
                    </div>
                </div>

                <div className="mt-3 grid max-w-[950px] items-center gap-5 md:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <GlobalDropdown
                            label={'Category'}
                            label_style={'text-[14px] font-[600]'}
                            name={'category'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'Select category'}
                            setValue={setValue}
                            options={catagory}
                            defaultValue={catagory[0]}
                            searching={false}
                        />
                    </div>

                    <div>
                        <GlobalDropdown
                            label={'Manufacturer'}
                            label_style={'text-[14px] font-[600]'}
                            name={'manufacturer'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'Select manufacturer'}
                            setValue={setValue}
                            options={manufac}
                            defaultValue={manufac[0]}
                            searching={false}
                        />
                    </div>

                    <div className="h-fit">
                        <GlobalTextInput
                            label={'Tags'}
                            label_style={'text-[14px] font-[600]'}
                            name={'tags'}
                            register={register}
                            validation={number_validation_not_required}
                            errors={errors}
                            placeholder={'Product tags'}
                            isFullWidth={true}
                        />
                    </div>
                </div>

                <div className="mt-4 grid max-w-[950px] items-center gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {/* SKU Field */}
                    <div className="h-fit">
                        <GlobalTextInput
                            label={'SKU'}
                            label_style={'text-[14px] font-[600]'}
                            name={'SKU'}
                            register={register}
                            validation={number_validation_required}
                            errors={errors}
                            placeholder={'...'}
                            isFullWidth={true}
                        />
                    </div>

                    {/* EAN Field */}
                    <div>
                        <h2 className="pb-1 text-[14px] font-semibold">EAN</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="Enter EAN"
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                {...register('EAN', number_validation_required)} // Register EAN field
                            />
                            <div
                                onClick={() => setModal(true)}
                                className="flex cursor-pointer items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0"
                            >
                                <h2 className="whitespace-nowrap text-[#888EA8]">+ more</h2>
                            </div>
                        </div>
                        {/* Show validation error for EAN */}
                        {errors.EAN && <p className="text-sm text-red-500">{errors.EAN.message}</p>}
                    </div>

                    {/* ASIN Field */}
                    <div className="h-fit">
                        <GlobalTextInput
                            label={'ASIN'}
                            label_style={'text-[14px] font-[600]'}
                            name={'ASIN'}
                            register={register}
                            validation={number_validation_required}
                            errors={errors}
                            placeholder={'...'}
                            isFullWidth={true}
                        />
                    </div>
                </div>

                <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {/* Weight Field */}
                    <div>
                        <h2 className="pb-1 text-[14px] font-semibold">Weight</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="Enter weight"
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                {...register('weight', number_validation_required)} // Register Weight field
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">lb</h2>
                            </div>
                        </div>
                        {/* Show validation error for weight */}
                        {errors.weight && <p className="text-sm text-red-500">{errors.weight.message}</p>}
                    </div>

                    {/* Height Field */}
                    <div>
                        <h2 className="pb-1 text-[14px] font-semibold">Height</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="Enter height"
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                {...register('height', number_validation_required)} // Register Height field
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">in</h2>
                            </div>
                        </div>
                        {/* Show validation error for height */}
                        {errors.height && <p className="text-sm text-red-500">{errors.height.message}</p>}
                    </div>

                    {/* Width Field */}
                    <div>
                        <h2 className="pb-1 text-[14px] font-semibold">Width</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="Enter width"
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                {...register('width', number_validation_required)} // Register Width field
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">in</h2>
                            </div>
                        </div>
                        {/* Show validation error for width */}
                        {errors.width && <p className="text-sm text-red-500">{errors.width.message}</p>}
                    </div>

                    {/* Length Field */}
                    <div>
                        <h2 className="pb-1 text-[14px] font-semibold">Length</h2>
                        <div className="flex">
                            <input
                                id="iconRight"
                                type="text"
                                placeholder="Enter length"
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                {...register('length', number_validation_required)} // Register Length field
                            />
                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                <h2 className="whitespace-nowrap text-[#888EA8]">in</h2>
                            </div>
                        </div>
                        {/* Show validation error for length */}
                        {errors.length && <p className="text-sm text-red-500">{errors.length.message}</p>}
                    </div>
                </div>

                {/* <div className="mt-4 flex justify-between">
                    <button className="btn btn-primary" type="submit">
                        Submit
                    </button>
                </div> */}
            </form>
            <h2 className="mt-6">
                {' '}
                You have not created any short additional fields.<span className="text-[14px] font-bold text-primary"> Add a new field.</span>
            </h2>

            <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[772px]">
                <div className="h-auto p-4">
                    <Popupeditproduct setModal={setModal} />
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
