'use client';
import { number_validation_required, number_validation_required_no_decimal_point } from '@/books-utilities/utils/validations/input_vaildations';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import PopUp from '@/components/PopUp';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import InventoryPopup2 from '../InventoryEditPopup-utils/InventoryPopup2';

export default function InventoryView2() {


    const [modal, setModal] = useState(false);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    // Function to toggle the popup visibility
    const togglePopup = () => {
        setIsPopupOpen(!isPopupOpen);
    };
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
            <h2 className="text-[14px] font-bold">Sales and warehouse</h2>

            <div className="mt-6 max-w-[200px]">
                <h2 className="text-[14px] font-semibold">Manufacturer</h2>

                <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Select manufacturer</h2>
            </div>

            <div className="mt-3 h-fit max-w-[300px]">
                <h2 className="text-[14px] font-semibold">VAT rate</h2>

                <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">20</h2>
            </div>

            <div className="mt-6 text-[14px] font-bold">Location in the warehouse / Quantity in warehouse</div>

            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                <div>
                    <h2 className="text-[14px] font-semibold">Stock</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">20</h2>
                </div>
                <div>
                    <h2 className="text-[14px] font-semibold">Reservation</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">00</h2>
                </div>
                <div>
                    <h2 className="text-[14px] font-semibold">Stock - Incoming</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">00</h2>
                </div>
                <div>
                    <h2 className="text-[14px] font-semibold">Stock - Threshold</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">00</h2>
                </div>
            </div>

            <div className="mt-4 h-fit max-w-[300px] ">
                <h2 className="text-[14px] font-semibold">Location</h2>

                <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Locations</h2>
            </div>
            <h2 className="mt-7 text-[14px] font-bold">Suppliers</h2>

            <div className="mt-6 grid max-w-[950px] grid-cols-1 items-center gap-3 md:grid-cols-2 xl:grid-cols-3">
                <div className="">
                    <h2 className="text-[14px] font-semibold">Supplier</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Supplier</h2>
                </div>
                <div className=" h-fit  ">
                    <h2 className="text-[14px] font-semibold">Product Code</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Product Code</h2>
                </div>
                <div>
                    <h2 className="text-[14px] font-semibold">Product Cost</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Product Cost</h2>
                </div>
            </div>

            <button className="btn btn-outline-primary mt-6">Add next supplier</button>

            <div className="mt-6 text-[14px] font-bold">Costs</div>

            <div className="grid max-w-[630px] grid-cols-1 gap-6 lg:grid-cols-2">
                <div>
                    <div onClick={() => setModal(true)} className="flex items-center justify-between ">
                        <h2 className="mt-4 pb-1 text-[14px] font-semibold">Cost (average)</h2>
                        <div className="flex cursor-pointer gap-2  text-primary">{pen}Change</div>
                    </div>
                    <div className="flex">
                        <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Cost</h2>
                    </div>
                </div>{' '}
                <div>
                    <div onClick={() => setModal(true)} className="flex items-center justify-between ">
                        <h2 className="mt-4 pb-1 text-[14px] font-semibold">Additional Cost (average)</h2>
                        <div className="flex cursor-pointer gap-2  text-primary">{pen}Change</div>
                    </div>
                    <div className="flex">
                        <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">Additional cost</h2>
                    </div>
                </div>
            </div>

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

            {isPopupOpen && <InventoryPopup2 setIsPopupOpen={setIsPopupOpen} />}

        </div>
    );
}
