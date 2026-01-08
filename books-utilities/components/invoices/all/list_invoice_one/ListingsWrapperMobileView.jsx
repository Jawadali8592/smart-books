'use client';
import React, { Suspense, useRef, useState } from 'react';

import FilterAndSearchComponent from './filters/FilterAndSearchComponent';
import List_invoices_table from './invoices_table/List_invoices_table';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import All_invoices_header from './header/All_invoices_header';
import dynamic from 'next/dynamic';
import InvoiceCards from './invoice-cards/InvoiceCards';
import IconCaretDown from '@/components/icon/icon-caret-down';

const ListingsWrapperMobileView = ({ children, mobile_view, title = 'Select' }) => {
    // State to control visibility of the target component
    const [isVisible, setIsVisible] = useState(false);

    // Function to toggle visibility
    const toggleVisibility = () => {
        setIsVisible(!isVisible);
    };

    return (
        <>
            <div className={`m-2 block w-full rounded-md bg-white p-2 shadow-md  dark:bg-black md:block lg:hidden lg:h-[90vh]  lg:resize-x lg:min-w-[400px] lg:max-w-[700px] lg:overflow-hidden   xl:block  lg:w-[40%]`}>
                {mobile_view && (
                    <button onClick={toggleVisibility} className="btn btn-primary flex gap-1 lg:hidden">
                        <span>{title}</span>
                        <span>
                       <IconCaretDown className={`${isVisible ? 'rotate-0' : 'rotate-[-90deg]'} transition-all duration-300`} />

                        </span>
                    </button>
                )}

                {/* Conditionally render the target component based on isVisible state */}
                <div className={`${mobile_view && !isVisible ? 'hidden' : 'block'} mt-4 lg:block  lg:h-full `}>{children}</div>
            </div>
        </>
    );
};

export default ListingsWrapperMobileView;
