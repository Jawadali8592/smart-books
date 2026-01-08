import All_invoices_header from '@/books-utilities/components/invoices/all/list_invoice_one/header/All_invoices_header';
import Link from 'next/link';
import React from 'react';
import List_recurring_invoices_table from './List_recurring_invoices_table';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { reccurring_invoice_api_base_path } from '@/books-utilities/utils/paths/Backend_paths';
import AllReccurringInvoiceHeader from './header/AllReccurringInvoiceHeader';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';

const List_recurring_invoices_main = async ({ mobile_view }) => {
    let invoices = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${reccurring_invoice_api_base_path}`, { fields: 'basic' });
        invoices = data?.payload?.invoices_list;
    } catch (error) {
        console.log(error.message);
    }

    if(!invoices){
        return (
            <>
                <Resource_not_found />
            </>
        );
    }
    // console.log(invoices)
    return (
        <>
            <div className={`mx-auto  ${mobile_view ? "px-2":"p-2 md:p-"} `}>
                {/* <span>
                    <Link href={'#'} className="text-primary">
                        Income .{' '}
                    </Link>
                    Invoices
                </span> */}
                <div className="">
                    <AllReccurringInvoiceHeader mobile_view={mobile_view} />
                </div>
                {/* <InvoiceCards /> */}
                {/* list invoices start */}
                <div className="mt-5">
                    {/* <FilterAndSearchComponent /> */}
                    <List_recurring_invoices_table invoices={invoices} mobile_view={mobile_view} />
                </div>
                {/* list invoices end */}
            </div>
        </>
    );
};

export default List_recurring_invoices_main;
