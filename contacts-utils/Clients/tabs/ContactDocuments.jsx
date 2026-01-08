import IconSearch from '@/components/icon/icon-search';
import IconXCircle from '@/components/icon/icon-x-circle';
import React from 'react';
import Documentable from '../documentsflow/Documentable';
import UploadFile from '../utils/UploadFile';
import axios from 'axios';
import { send_files } from '@/books-utilities/utils/paths/Backend_paths';

async function fetchFiles(customerId, page) {
    try {
        const fullUrl = `${process.env.BACKEND_URL}${send_files}${customerId}?page=${page || 1}`;
        const response = await axios.get(fullUrl);

        return response?.data;
    } catch (error) {
        console.log(error);
    }
}

const ContactDocuments = async ({ customer_id, page }) => {
    const files = await fetchFiles(customer_id, page);

    return (
        <div>
            <h2 className="mb-4 block text-[18px] font-semibold dark:text-dark-light">Documents</h2>

            <div>
                <div className="flex items-center  flex-wrap gap-4 justify-between">
                    <div className="relative  w-fit">
                        <input
                            type="text"
                            className="peer form-input bg-gray-100 placeholder:tracking-widest sm:bg-transparent ltr:pl-9 ltr:pr-9 ltr:sm:pr-4 rtl:pl-9 rtl:pr-9 rtl:sm:pl-4"
                            placeholder="Search expedius..."
                        />
                        <button type="button" className="absolute inset-0 h-9 w-9 appearance-none peer-focus:text-primary ltr:right-auto rtl:left-auto">
                            <IconSearch className="mx-auto" />
                        </button>
                        <button type="button" className="absolute top-1/2 block -translate-y-1/2 hover:opacity-80 sm:hidden ltr:right-2 rtl:left-2">
                            <IconXCircle />
                        </button>
                    </div>

                    <div className="flex items-center  gap-3">
                        <div className="">
                            <UploadFile customer_id={customer_id} />
                        </div>
                    </div>
                </div>
            </div>

            <Documentable files={files} customer_id={customer_id} />
        </div>
    );
};

export default ContactDocuments;
