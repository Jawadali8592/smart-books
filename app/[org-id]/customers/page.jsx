import List_contacts from '@/books-utilities/components/contacts/list/List_contacts';
import AllCustomerHeader from '@/books-utilities/components/customers/CustomersComponents/AllCustomerHeader';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_contacts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';

export const metadata = {
    title: 'Customers | SmartBooks',
};

const getAllCustomers = async () => {
    try {
        const response = await get_api_template(`${process.env.BACKEND_URL}${get_contacts_api_path}`, { contact_type: 'customer' });
        return response?.payload?.contacts;
    } catch (error) {
        console.log(error);
    }
};

const page = async () => {
    const CustomerData = await getAllCustomers();

    return (
        <>
            <div className="mx-auto p-6">
                <AllCustomerHeader/>
                <div className="bg-white dark:bg-black shadow-cardbox rounded-[6px] mt-6 p-6">
                    <>
                        <List_contacts list_contacts={CustomerData} mobile_view={false} />
                    </>
                </div>
            </div>
        </>
    );
};

export default page;
