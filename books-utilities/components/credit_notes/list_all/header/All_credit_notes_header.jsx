'use client';
import main_url_hook from '@/books-utilities/context/main_url_states';
import React from 'react';
import Link from 'next/link';
import { add_new_creditnote_path } from '@/books-utilities/links/ALL_links';
import Global_listing_page_heading from '@/books-utilities/components/global/main_header/Global_listing_page_heading';
import Global_add_new_button from '@/books-utilities/components/global/main_header/Global_add_new_button';
import Listings_page_header from '@/books-utilities/components/global/main_header/Listings_page_header';
import { books_starting_path } from '@/components/module_paths';
import ExportListsComponent from '@/books-utilities/components/global/print-pdf/ExportListsComponent';
import DropDownWrapper from '@/components/global/DropDownWrapper';
import ThreeDotsSvg from '@/books-utilities/components/invoices/all/list_invoice_one/svg/ThreeDotsSvg';


const All_credit_notes_header = ({mobile_view}) => {
    const { main_url } = main_url_hook();

    const heading_component = <Global_listing_page_heading heading={'Credit Notes'} />;
    const side_buttons = (
        <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-end">
            <Global_add_new_button text={'Add New'} link={main_url + add_new_creditnote_path} />
            <>
                {!mobile_view && (

                    <DropDownWrapper iconOrText={<ThreeDotsSvg />}>
                    <li>
                        <ExportListsComponent />
                    </li>
                </DropDownWrapper>
                )}
            </>
        </div>
    );
    return (
        <>
            <Listings_page_header heading={heading_component} buttons={side_buttons} />
        </>
    );
};

export default All_credit_notes_header;
