'use client';
import main_url_hook from '@/books-utilities/context/main_url_states';
import React from 'react';
import Link from 'next/link';
import { add_new_record_payments_path } from '@/books-utilities/links/ALL_links';
import Listings_page_header from '@/books-utilities/components/global/main_header/Listings_page_header';
import Global_listing_page_heading from '@/books-utilities/components/global/main_header/Global_listing_page_heading';
import Global_add_new_button from '@/books-utilities/components/global/main_header/Global_add_new_button';
import { books_starting_path } from '@/components/module_paths';
import ExportListsComponent from '@/books-utilities/components/global/print-pdf/ExportListsComponent';

import ThreeDotsSvg from '@/books-utilities/components/invoices/all/list_invoice_one/svg/ThreeDotsSvg';
import DropDownWrapper from '@/components/global/DropDownWrapper';

const Header = ({ mobile_view }) => {
    const { main_url } = main_url_hook();
    const heading_component = <Global_listing_page_heading heading={'Collect Payment'} />;
    const side_buttons = (
          <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-end">
            <Global_add_new_button text={'Add New'} link={main_url + add_new_record_payments_path} />
           
           {!mobile_view && (

               <DropDownWrapper iconOrText={<ThreeDotsSvg />}>
                <li>
                    <ExportListsComponent />
                </li>
            </DropDownWrapper>
           )}
        </div>
    );
    return (
        <>
            <Listings_page_header
                svg={
                    !mobile_view && (
                        <svg height="25" width="24" fill="none" viewBox="0 0 24 25" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M18.998 6.64355H4.99805C3.89348 6.64355 2.99805 7.53899 2.99805 8.64355V17.6436C2.99805 18.7481 3.89348 19.6436 4.99805 19.6436H18.998C20.1026 19.6436 20.998 18.7481 20.998 17.6436V8.64355C20.998 7.53899 20.1026 6.64355 18.998 6.64355Z"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path d="M2.99805 10.6436H20.498" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M6.99805 15.6436H8.99805" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    )
                }
                heading={heading_component}
                buttons={side_buttons}
            />
        </>
    );
};

export default Header;
