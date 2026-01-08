import All_items_main_file from '@/books-utilities/components/items/list_all/All_items_main_file';
import React from 'react';

export const metadata = {
    title: 'Inventory | SmartBooks',
};

const page = async ({ searchParams }) => {
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }
    return (
        <>
            <All_items_main_file queryParams={queryParams}/>
        </>
    );
};

export default page;