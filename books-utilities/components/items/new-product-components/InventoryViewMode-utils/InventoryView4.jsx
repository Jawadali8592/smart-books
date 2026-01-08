'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import Dropdown from '@/components/dropdown';
import { pluss } from '@/insightsutils/SVG';
import { dele, global, popinfo } from '@/books-utilities/components/global/SVGS/AllSvgs';
import PopUp from '@/components/PopUp';
import { number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
import InventoryPopup4 from '../InventoryEditPopup-utils/InventoryPopup4';
export default function Section4() {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const [modal, setModal] = useState(false);

    const [parameters, setParameters] = useState([]); // State to manage parameters

    const handleInputChange = (id, field, value) => {
        setParameters((prev) => prev.map((param) => (param.id === id ? { ...param, [field]: value } : param)));
    };
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    // Function to toggle the popup visibility
    const togglePopup = () => {
        setIsPopupOpen(!isPopupOpen);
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

           

                <div className="flex max-w-[600px] text-[#888EA8] justify-between mx-4 mt-4">
                    <h2 className="text-[14px] font-medium">hamza</h2>
                    <h2 className="text-[14px] font-medium">12345</h2>
                </div>


                <div className="flex max-w-[600px] text-[#888EA8] justify-between mx-4 mt-4">
                    <h2 className="text-[14px] font-medium">Jawad</h2>
                    <h2 className="text-[14px] font-medium">12345</h2>
                </div>

                <div className="mt-12 w-full bg-[#EC563C12] p-2">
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

   
               <div className="mt-10 flex justify-end">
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
   
   
   
   
               {isPopupOpen && <InventoryPopup4 setIsPopupOpen={setIsPopupOpen} />}
        </div>
    );
}
