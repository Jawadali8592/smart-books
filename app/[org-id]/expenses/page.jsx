import All_expenses_main from '@/books-utilities/components/expenses/list_all/All_expenses_main';
import React from 'react';

export const metadata = {
    title: 'Expenses | SmartBooks',
};
const page = async ({ searchParams }) => {
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }
    return (
        <>
            <All_expenses_main queryParams={queryParams} />
        </>
    );
};

export default page;
