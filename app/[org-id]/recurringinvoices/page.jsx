
import AllReccurringInvoiceHeader from '@/books-utilities/components/recurring/recurring_invoices/list/header/AllReccurringInvoiceHeader';
import List_recurring_invoices_main from '@/books-utilities/components/recurring/recurring_invoices/list/List_recurring_invoices_main';
import get_current_company from '@/books-utilities/utils/actions/current_company';
import React from 'react';

export const metadata = {
    title: 'Recurring Invoices | SmartBooks',
};

const page = () => {
    return (
        <div className="mx-auto h-full p-2 md:p-4">
            <List_recurring_invoices_main />
        </div>
    );
};

export default page;
