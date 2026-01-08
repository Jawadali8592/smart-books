import List_payments_main from '@/books-utilities/components/payments/record_payments/main/List_main_payments/List_payments_main';
import React from 'react';

export const metadata = {
    title: 'Incoming Payments | SmartBooks',
};

const page = async ({ searchParams }) => {
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }
    return (
        <>
            <List_payments_main queryParams={queryParams} />
        </>
    );
};

export default page;