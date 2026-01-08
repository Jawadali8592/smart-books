'use client';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import Global_add_new_button from '@/books-utilities/components/global/main_header/Global_add_new_button';
import Global_listing_page_heading from '@/books-utilities/components/global/main_header/Global_listing_page_heading';
import Listings_page_header from '@/books-utilities/components/global/main_header/Listings_page_header';
import ExportListsComponent from '@/books-utilities/components/global/print-pdf/ExportListsComponent';
import ThreeDotsSvg from '@/books-utilities/components/invoices/all/list_invoice_one/svg/ThreeDotsSvg';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { add_expenses_path, new_reccurring_invoices_path, recurringinvoice } from '@/books-utilities/links/ALL_links';
import DropDownWrapper from '@/components/global/DropDownWrapper';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { books_starting_path } from '@/components/module_paths';
import React from 'react';

const AllReccurringInvoiceHeader = ({ mobile_view }) => {
    const { main_url } = main_url_hook();

    const heading_component = <Global_listing_page_heading heading={'Recurring Invoices'} />;
    const side_buttons = (
        <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-end">
            <Global_add_new_button text={'New'} link={main_url + new_reccurring_invoices_path} />
                {!mobile_view && (
            <div>

                    <DropDownWrapper iconOrText={<ThreeDotsSvg />}>
                    <li>
                        <ExportListsComponent />
                    </li>
                </DropDownWrapper>
            </div>
                )}
        </div>
    );
    return (
        <>
            {mobile_view && (
                <span className=" ">
                    <DynamicLinkCover link={recurringinvoice} applybaseurl={true} className="flex items-center gap-1  pb-2 text-primary">
                        <span>
                            <IconCaretDown className="rotate-[90deg]" />
                        </span>
                        <span>Recurring Invoices</span>
                    </DynamicLinkCover>
                </span>
            )}

            <Listings_page_header
                svg={
                    !mobile_view && (
                        <svg height="25" width="24" fill="none" viewBox="0 0 24 25" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13.998 17.3674H7.99805M10.998 13.3674H7.99805" stroke="#1E1E1E" strokeLinecap="round" strokeLinejoin="round" />
                            <path
                                d="M17.998 18.3674V20.3674C17.998 20.6326 17.8927 20.887 17.7052 21.0745C17.5176 21.2621 17.2633 21.3674 16.998 21.3674H4.99805C4.73283 21.3674 4.47848 21.2621 4.29094 21.0745C4.1034 20.887 3.99805 20.6326 3.99805 20.3674V4.36743C3.99805 4.10222 4.1034 3.84786 4.29094 3.66032C4.47848 3.47279 4.73283 3.36743 4.99805 3.36743H16.998"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M15.0938 10.343C15.0789 10.2232 15.0712 10.1011 15.0712 9.97718C15.0712 8.36074 16.3816 7.05035 17.998 7.05035C18.9129 7.05035 19.7297 7.47009 20.2664 8.12749M20.2664 8.12749V7.05035M20.2664 8.12749V8.14789L19.1688 8.14792M20.9022 9.61133C20.9171 9.73118 20.9248 9.85327 20.9248 9.97718C20.9248 11.5936 19.6144 12.904 17.998 12.904C17.1238 12.904 16.3392 12.5208 15.8029 11.9131M15.8029 11.9131V11.8065H16.9004M15.8029 11.9131V12.904"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="0.6"
                            />
                        </svg>
                    )
                }
                heading={heading_component}
                buttons={side_buttons}
            />
        </>
    );
};

export default AllReccurringInvoiceHeader;
