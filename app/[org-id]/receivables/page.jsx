import List_invoices_main from '@/books-utilities/components/invoices/all/list_invoice_one/List_invoices_main';
import get_current_company from '@/books-utilities/utils/actions/current_company';
import React from 'react';

export const metadata = {
    title: 'Invoices | SmartBooks',
};

const page = async ({ searchParams }) => {
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }
    return (
        <div className="w-full">
            <List_invoices_main mobile_view={null} queryParams={queryParams}/>
        </div>
    );
};

export default page;
