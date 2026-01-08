import List_contacts from '@/books-utilities/components/contacts/list/List_contacts';
import AllSuppliersHeader from '@/books-utilities/components/suppliers/suppliersComponents/AllSuppliersHeader';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_contacts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';

export const metadata = {
    title: 'Suppliers | SmartBooks',
};

const getAllSuppliers = async () => {
    try {
        const response = await get_api_template(`${process.env.BACKEND_URL}${get_contacts_api_path}`, { contact_type: 'supplier' });
        return response?.payload?.contacts;
    } catch (error) {
        console.log(error);
    }
};

const page = async () => {
    const SuppliersData = await getAllSuppliers();
    return (
        <>
            <div className="mx-auto p-6">
                <AllSuppliersHeader />
                                <div className="bg-white dark:bg-black shadow-cardbox rounded-[6px] mt-6 p-6">
                    <>
                        <List_contacts list_contacts={SuppliersData} mobile_view={false} />
                    </>
                </div>
            </div>
        </>
    );
};

export default page;
