import ShowAllContacts from '@/books-utilities/components/contacts/list/ShowAllContacts';
import React from 'react';

// import { get_contacts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
// import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';

export const metadata = {
    title: 'Contacts | SmartBooks',
};

const page = async ({ searchParams }) => {
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }
    return (
        <div>
            <ShowAllContacts queryParams={queryParams}/>
        </div>
    );
};

export default page;
