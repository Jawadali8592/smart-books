'use client';
import React from 'react';
import { useEffect } from 'react';
import { exitCross } from '@/books-utilities/components/global/SVGS/AllSvgs';

const Payment_number_modal = ({ children, my_show_modal, my_set_show_modal, label, maxWidth }) => {
    const show_modal = my_show_modal;
    const set_show_modal = my_set_show_modal;

    useEffect(() => {
        if (show_modal) {
            window.document.body.style.overflow = 'hidden';
        } else {
            window.document.body.style.overflow = 'visible';
        }
    }, [show_modal]);

    return (
        <div className={`fixed inset-0 z-50 flex justify-center bg-black/50 transition-opacity  duration-500 ${show_modal ? 'visible opacity-100' : 'invisible opacity-0'}`}>
            <div
                className={`w-full ${maxWidth && maxWidth} mt-10  h-fit overflow-hidden rounded-[6px] bg-white dark:bg-black shadow-lg transition-transform duration-700 ease-in-out ${
                    show_modal ? 'translate-y-0' : '-translate-y-full'
                }`}
            >
                <div className="xrounded-t-xl flex items-center justify-between bg-[#F1F2F3] dark:bg-dark px-4  py-3">
                    <h3 className="text-md font-semibold dark:text-dark-light">{label}</h3>
                    <span onClick={() => set_show_modal(false)} className="cursor-pointer ">
                        {exitCross}
                    </span>
                </div>

                {children}
            </div>
        </div>
    );
};

export default Payment_number_modal;
