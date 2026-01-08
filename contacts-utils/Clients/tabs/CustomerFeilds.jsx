'use client';
import PopUp from '@/components/PopUp';
import Popupfields from '@/contacts-utils/Clients/customfieldscomponent/Popupfields';
import { useState } from 'react';

export default function CustomerFeilds() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => {
        setIsModalOpen(false);
    };

    const arrow = (
        <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 23 23" fill="none">
            <path
                d="M17.5 10.4712L17.5 12.4712L16.5 12.4712L16.5 13.4712L15.5 13.4712L15.5 14.4712L14.5 14.4712L14.5 15.4712L13.5 15.4712L13.5 16.4712L11.5 16.4712L11.5 14.4712L12.5 14.4712L12.5 13.4712L13.5 13.4712L13.5 12.4712L4.5 12.4712L4.5 10.4712L13.5 10.4712L13.5 9.47119L12.5 9.47119L12.5 8.47119L11.5 8.47119L11.5 6.47119L13.5 6.47119L13.5 7.47119L14.5 7.47119L14.5 8.47119L15.5 8.47119L15.5 9.47119L16.5 9.47119L16.5 10.4712"
                fill="black"
            />
        </svg>
    );

    return (
        <div>
            <div className="mt-64 flex flex-col items-center justify-center">
                <h2 className="text-center text-[14px] font-semibold">Start adding custom fields for your Customers and Vendors by</h2>

                <p className="mx-auto mt-3 flex w-fit  items-center justify-items-center text-[14px]">
                    <span className="text-[#837E86]">going to </span>
                    <span onClick={openModal} className="flex cursor-pointer items-center">
                        Settings{arrow}
                    </span>
                    Preferences {arrow}
                    <span className="text-[#837E86]">Customers and Vendors. You can also refine the address format of your Customers and Vendors from there.</span>
                </p>
            </div>

            <PopUp modal={isModalOpen} setModal={setIsModalOpen}>
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="relative z-40  w-[600px] rounded-lg bg-white p-6 shadow-lg ">
                        <Popupfields closeModal={closeModal} />
                    </div>
                </div>
            </PopUp>
        </div>
    );
}
