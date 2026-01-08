'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import Dropdown from '@/components/dropdown';
import { pluss } from '@/insightsutils/SVG';
import { dele, global, popinfo } from '@/books-utilities/components/global/SVGS/AllSvgs';
import PopUp from '@/components/PopUp';
import { number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
export default function Section4() {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const [modal, setModal] = useState(false);

    const [parameters, setParameters] = useState([]); // State to manage parameters

    const handleAddParameter = () => {
        setParameters((prev) => [...prev, { id: Date.now(), parameterName: '', value: '' }]);
    };

    const handleRemoveParameter = (id) => {
        setParameters((prev) => prev.filter((param) => param.id !== id));
    };

    const handleInputChange = (id, field, value) => {
        setParameters((prev) => prev.map((param) => (param.id === id ? { ...param, [field]: value } : param)));
    };

    const dropdownRef = useRef(null); // Reference to the dropdown
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleSelectOption = (option) => {
        handleInputChange(param.id, 'value', option); // Update the selected value
        setDropdownOpen(false); // Close the dropdown
    };

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setDropdownOpen(false); // Close the dropdown if clicked outside
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div>
            <div className="flex items-center justify-between">
                <div className="flex gap-3">
                    <button className="btn btn-primary">EN</button>

                    <div onClick={() => setModal(true)} className="btn cursor-pointer gap-1 shadow-none">
                        {pluss}
                        {global}
                    </div>
                </div>
                <div className="">
                    <div className="inline-flex ">
                        <button className="btn btn-outline-primary ltr:rounded-r-none rtl:rounded-l-none ">
                            <div className="flex gap-2">
                                {
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="true">
                                        <path
                                            d="M5.83333 4.78695L5.53233 5.60011C5.138 6.66645 4.94083 7.19961 4.55175 7.5887C4.16267 7.97778 3.6295 8.17495 2.56317 8.56928L1.75 8.87028L2.56317 9.17128C3.6295 9.56561 4.16267 9.76336 4.55175 10.1519C4.94083 10.5404 5.138 11.0741 5.53233 12.1404L5.83333 12.9536L6.13433 12.1404C6.52867 11.0741 6.72642 10.5409 7.11492 10.1519C7.50342 9.76278 8.03717 9.56561 9.1035 9.17128L9.91667 8.87028L9.1035 8.56928C8.03717 8.17495 7.504 7.97778 7.11492 7.5887C6.72583 7.19961 6.52867 6.66645 6.13433 5.60011L5.83333 4.78695ZM10.5 2.45361L10.3711 2.80186C10.2019 3.2592 10.1173 3.48786 9.95108 3.65411C9.78425 3.82095 9.55558 3.90553 9.09825 4.07411L8.75 4.20361L9.09883 4.33253C9.55558 4.5017 9.78425 4.58628 9.9505 4.75253C10.1173 4.91936 10.2019 5.14803 10.3705 5.60536L10.5 5.95361L10.6289 5.60536C10.7981 5.14803 10.8827 4.91936 11.0489 4.75311C11.2157 4.58628 11.4444 4.5017 11.9017 4.33311L12.25 4.20361L11.9012 4.0747C11.4444 3.90553 11.2157 3.82095 11.0495 3.6547C10.8827 3.48786 10.7981 3.2592 10.6295 2.80186L10.5 2.45361Z"
                                            stroke="currentColor"
                                            stroke-width="0.875"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                }
                                Generate
                            </div>
                        </button>
                        <div className="dropdown">
                            <Dropdown
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="btn btn-outline-primary ltr:rounded-l-none rtl:rounded-r-none dropdown-toggle before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block hover:before:border-t-white-light h-full"
                                button={<span className="sr-only">Toggle dropdown</span>}
                            >
                                <ul className="!min-w-[170px]">
                                    <li>
                                        <button type="button">AI Settings</button>
                                    </li>
                                </ul>
                            </Dropdown>
                        </div>
                    </div>
                </div>
            </div>

            <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[1000px]">
                <div className="p-4">
                    <div onClick={() => setModal(false)} className="flex cursor-pointer justify-end p-2">
                        {' '}
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M5.63281 14.3692L10.002 10L14.3711 14.3692M14.3711 5.63086L10.0011 10L5.63281 5.63086" stroke="#EC563C" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>

                    <div className="rounded-[6px] border p-4">
                        <div className="flex gap-2">
                            {popinfo}
                            <h2 className="text-[14px]">To add more languages go to inventory settings.</h2>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button className="btn btn-primary ">Go to inventory settings</button>
                        </div>
                    </div>

                    <div className="mt-4 rounded-[6px] border p-4">
                        <div className="flex gap-2">
                            {popinfo}
                            <h2 className="text-[14px]">To use the translation feature, connect the DeepL integration in the “Integrations” sections.</h2>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button className="btn btn-primary ">Go to inventory settings</button>
                        </div>
                    </div>

                    <div className="mt-4 flex cursor-pointer justify-end">
                        <div onClick={() => setModal(false)} className="btn btn-outline-danger w-fit ">
                            Close
                        </div>
                    </div>
                </div>
            </PopUp>

            <h2 className="mt-6 text-[14px] font-semibold">Parameters</h2>

            <div className="mt-3 w-full rounded-[6px] border p-4">
                <div className="flex max-w-[600px] justify-between">
                    <h2 className="text-[14px] font-medium">Parameter Name</h2>
                    <h2 className="text-[14px] font-medium">Value</h2>
                </div>
                <div className="mt-3 w-full border-t"></div>

                {parameters.length === 0 ? (
                    <>
                        <h2 className="mt-10 text-center text-[14px] font-semibold">This product does not have any parameters yet</h2>
                        <h2 className="mt-4 text-center text-[14px] font-semibold text-gray-400">Use the button below to add a product parameter</h2>
                    </>
                ) : (
                    <div className="mt-6 space-y-4">
                        {parameters.map((param) => (
                            <div key={param.id} className="grid grid-cols-1 md:grid-cols-2">
                                {/* Dropdown Section */}
                                <div className="relative w-full">
                                    {/* Dropdown Button */}
                                    <button
                                        type="button"
                                        onClick={() => setParameters((prev) => prev.map((item) => (item.id === param.id ? { ...item, dropdownOpen: !item.dropdownOpen } : item)))}
                                        className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-700 focus:outline-none"
                                    >
                                        <span>{param.value || 'Select an option'}</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4 text-gray-500">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {/* Dropdown Menu */}
                                    {param.dropdownOpen && (
                                        <ul className="absolute z-10 mt-1 w-full rounded-md border border-gray-300 bg-white shadow-lg">
                                            {['Option 1', 'Option 2', 'Option 3'].map((option, index) => (
                                                <li
                                                    key={index}
                                                    onClick={() => {
                                                        handleInputChange(param.id, 'value', option); // Update selected value
                                                        setParameters((prev) => prev.map((item) => (item.id === param.id ? { ...item, dropdownOpen: false } : item))); // Close dropdown
                                                    }}
                                                    className="cursor-pointer px-3 py-2 hover:bg-gray-100"
                                                >
                                                    {option}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>

                                {/* Value Input */}
                                <div className="mt-5 flex md:mt-0">
                                    <input
                                        type="text"
                                        placeholder="Value"
                                        //  {...register('value', number_validation_required)}
                                        value={param.value}
                                        onChange={(e) => handleInputChange(param.id, 'value', e.target.value)}
                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                    />
                                    <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                        <h2 className="whitespace-nowrap text-[#888EA8]">
                                            <button onClick={() => handleRemoveParameter(param.id)} className="text-red-500 hover:text-red-700">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                    <path
                                                        d="M16.6667 4.16675C16.8877 4.16675 17.0996 4.25455 17.2559 4.41083C17.4122 4.56711 17.5 4.77907 17.5 5.00008C17.5 5.2211 17.4122 5.43306 17.2559 5.58934C17.0996 5.74562 16.8877 5.83341 16.6667 5.83341H15.8333L15.8308 5.89258L15.0533 16.7851C15.0234 17.2056 14.8352 17.5991 14.5268 17.8864C14.2183 18.1737 13.8124 18.3334 13.3908 18.3334H6.60833C6.18678 18.3334 5.78089 18.1737 5.4724 17.8864C5.16392 17.5991 4.97576 17.2056 4.94583 16.7851L4.16833 5.89341L4.16667 5.83341H3.33333C3.11232 5.83341 2.90036 5.74562 2.74408 5.58934C2.5878 5.43306 2.5 5.2211 2.5 5.00008C2.5 4.77907 2.5878 4.56711 2.74408 4.41083C2.90036 4.25455 3.11232 4.16675 3.33333 4.16675H16.6667ZM14.1642 5.83341H5.83583L6.60917 16.6667H13.3908L14.1642 5.83341ZM11.6667 1.66675C11.8877 1.66675 12.0996 1.75455 12.2559 1.91083C12.4122 2.06711 12.5 2.27907 12.5 2.50008C12.5 2.7211 12.4122 2.93306 12.2559 3.08934C12.0996 3.24562 11.8877 3.33341 11.6667 3.33341H8.33333C8.11232 3.33341 7.90036 3.24562 7.74408 3.08934C7.5878 2.93306 7.5 2.7211 7.5 2.50008C7.5 2.27907 7.5878 2.06711 7.74408 1.91083C7.90036 1.75455 8.11232 1.66675 8.33333 1.66675H11.6667Z"
                                                        fill="#888EA8"
                                                    />
                                                </svg>
                                            </button>
                                        </h2>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-6 flex flex-wrap justify-center gap-3 md:flex-nowrap">
                    <button onClick={handleAddParameter} className="btn gap-2 shadow-none">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                            <path d="M15 10.7036H10M10 10.7036H5M10 10.7036V5.70361M10 10.7036V15.7036" stroke="#888EA8" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <h2>Add another parameter</h2>
                    </button>

                    <button disabled className="btn gap-2 shadow-none">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                            <path d="M15 10.7036H10M10 10.7036H5M10 10.7036V5.70361M10 10.7036V15.7036" stroke="#888EA8" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <h2>Add parameter from the group</h2>
                    </button>
                </div>

                <div className="mt-6 w-full bg-[#EC563C12] p-2">
                    <div className="flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                            <path
                                d="M9.58333 6.95361H10.4167V11.5369H9.58333V6.95361ZM10 12.7228C10.1456 12.7228 10.2675 12.7719 10.3658 12.8703C10.4642 12.9686 10.5131 13.0906 10.5125 13.2361C10.5119 13.3817 10.4628 13.5033 10.365 13.6011C10.2672 13.6989 10.1456 13.7481 10 13.7486C9.85444 13.7492 9.73278 13.7 9.635 13.6011C9.53722 13.5022 9.48806 13.3803 9.4875 13.2353C9.48694 13.0903 9.53611 12.9686 9.635 12.8703C9.73389 12.7719 9.85556 12.7228 10 12.7228ZM10.0025 3.20361C8.96528 3.20361 7.99028 3.40028 7.0775 3.79361C6.16472 4.1875 5.37056 4.72195 4.695 5.39695C4.01944 6.07195 3.48472 6.86528 3.09083 7.77695C2.69694 8.68861 2.5 9.66334 2.5 10.7011C2.5 11.7389 2.69694 12.7139 3.09083 13.6261C3.48417 14.5389 4.01778 15.3331 4.69167 16.0086C5.36556 16.6842 6.15917 17.2189 7.0725 17.6128C7.98583 18.0067 8.96083 18.2036 9.9975 18.2036C11.0342 18.2036 12.0092 18.0067 12.9225 17.6128C13.8353 17.2194 14.6294 16.6856 15.305 16.0111C15.9806 15.3367 16.5153 14.5431 16.9092 13.6303C17.3031 12.7175 17.5 11.7428 17.5 10.7061C17.5 9.66945 17.3033 8.69445 16.91 7.78111C16.5167 6.86778 15.9822 6.07361 15.3067 5.39861C14.6311 4.72361 13.8378 4.18889 12.9267 3.79445C12.0156 3.4 11.0408 3.20306 10.0025 3.20361ZM10 4.03695C11.8611 4.03695 13.4375 4.68278 14.7292 5.97445C16.0208 7.26611 16.6667 8.8425 16.6667 10.7036C16.6667 12.5647 16.0208 14.1411 14.7292 15.4328C13.4375 16.7244 11.8611 17.3703 10 17.3703C8.13889 17.3703 6.5625 16.7244 5.27083 15.4328C3.97917 14.1411 3.33333 12.5647 3.33333 10.7036C3.33333 8.8425 3.97917 7.26611 5.27083 5.97445C6.5625 4.68278 8.13889 4.03695 10 4.03695Z"
                                fill="#D25747"
                            />
                        </svg>

                        <h2>No parameter groups defined</h2>
                    </div>
                </div>
            </div>

            <div className="mt-[50px] flex-wrap items-center md:flex md:flex-nowrap md:justify-between">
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
