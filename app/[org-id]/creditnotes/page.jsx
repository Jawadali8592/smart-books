import All_credit_notes_main from '@/books-utilities/components/credit_notes/list_all/All_credit_notes_main';
import React from 'react';
// import Main_credit_form from "@/components/credit_notes/Main_credit_form";

export const metadata = {
    title: 'Credit Notes | SmartBooks',
};

const Page = async ({ searchParams }) => {
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }
    return (
        <div className="w-full">
            {/* <Main_credit_form /> */}
            <All_credit_notes_main queryParams={queryParams} />
        </div>
    );
};

export default Page;
