'use client';
import main_url_hook from '@/books-utilities/context/main_url_states';
import React from 'react';
import Link from 'next/link';
import { create_invoice_path } from '@/books-utilities/links/ALL_links';
import Global_listing_page_heading from '@/books-utilities/components/global/main_header/Global_listing_page_heading';
import Global_add_new_button from '@/books-utilities/components/global/main_header/Global_add_new_button';
import Listings_page_header from '@/books-utilities/components/global/main_header/Listings_page_header';
import { books_starting_path } from '@/components/module_paths';
import ExportSvg2 from '../svg/ExportSvg2';
import InvoiceSvg from '../svg/InvoiceSvg';
import ThreeDotsSvg from '../svg/ThreeDotsSvg';

import { crosss, elispe, threedot } from '@/books-utilities/components/global/SVGS/AllSvgs';
import SelectedRows_states from '@/books-utilities/context/SelectedRows_states';
import useInvoiceModule from '@/store/module-hooks/InvoiceAccess';
import InvoiceBulkMarkAsSent from '../../../BulkOPS/InvoiceBulkMarkAsSent';
import ExportListsComponent from '@/books-utilities/components/global/print-pdf/ExportListsComponent';
import DropDownWrapper from '@/components/global/DropDownWrapper';

const All_invoices_header = ({mobile_view}) => {
    const { main_url } = main_url_hook();
    const isWrite = useInvoiceModule('create_invoice');
    const { selectedRows, setSelectedRows } = SelectedRows_states();

    const heading_component = <Global_listing_page_heading heading={'Invoices'} />;

    const side_buttons = (
        <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-end">
            {isWrite && <Global_add_new_button text={'Add New'} link={main_url + create_invoice_path} />}
           
           {!mobile_view && (

               <DropDownWrapper iconOrText={<ThreeDotsSvg />}>
                <li>
                    <ExportListsComponent />
                </li>
            </DropDownWrapper>
           )}
        </div>
    );
    // console.log(selectedRows)
    return (
        <>
            {selectedRows && selectedRows?.length > 0 ? (
                <>
                    <div className="mb-3 flex  items-start justify-between  p-2 ">
                        <div className="flex flex-wrap items-center gap-3">
                            <input type="checkbox" className="form-checkbox h-4 w-4 outline-primary" defaultChecked />
                            {/* <div className="w-fit rounded-[6px] border px-1.5 py-[2px]">
                                <h2 className="mt-[2px] text-[12px]">Mark as Sent</h2>
                            </div> */}
                            <InvoiceBulkMarkAsSent className="flex  w-fit rounded-[6px] border p-3 py-1 " />
                            <div className="rounded-[6px] border py-[2px]">{threedot}</div>

                            <h2 className="flex items-center gap-1 text-[12px]">
                                <span>{elispe}</span>
                                {selectedRows?.length} Selected
                            </h2>
                        </div>
                        {/* <button onClick={() => setSelectedRows([])} className="mt-2 text-[12px] text-primary">
                            {crosss}
                        </button> */}
                    </div>
                </>
            ) : (
                <>
                    <Listings_page_header svg={<InvoiceSvg />} heading={heading_component} buttons={side_buttons} />
                </>
            )}
        </>
    );
};

export default All_invoices_header;
