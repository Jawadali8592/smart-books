import EditInvoiceEmailTemplate from '@/books-utilities/components/settings/notifications/email/EmailTemplates/invoice/EditInvoiceEmailTemplate';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_email_template_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { type } from 'os';
import React from 'react';

const page = async () => {
    let emailTemplate = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_email_template_api_path}`, { type: 'invoice' });
        emailTemplate = data.payload;
    } catch (error) {
        console.log(error.message);
    }

    return (
        <>
            <EditInvoiceEmailTemplate existingTemplate={emailTemplate} />
        </>
    );
};

export default page;
