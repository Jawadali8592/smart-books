import SendEmailsToCustomers from '@/books-utilities/components/global/emails/SendEmails/SendEmailsToCustomers';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { get_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';

const page = async ({ params }) => {
    let inv_id = params['invoice-id'];

    let tanentdata = (await loggeduser()) || null;
    // console.log(tanentdata);

    let invoice = undefined;
    // let email_template = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_invoice_api_path}/${inv_id}`, { invoice_id: inv_id, withemailtemplate: true });

        invoice = data?.payload;
        // email_template = emailTemplateOfInvoice.payload;
    } catch (error) {
        console.log(error.message);
    }

    let customer_data = invoice?.contact || null;
    let orgdata = invoice?.organization || null;

    let datafortemplate = { tanentdata, invoice, customer_data, orgdata };

    let DataforEmail = {
        fromData: tanentdata?.user || null,
        sendToData: customer_data || null,
        orgData: orgdata,
        subject: `Invoice - ${invoice?.inv_ID || ''} from ${orgdata?.name || ''}`,
        invoice_data: invoice,
        email_description: invoice?.emailTemplate,
    };

    if (!invoice || !tanentdata) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    // console.log(DataforEmail);

    return (
        <div className="panel container">
            <SendEmailsToCustomers DataforEmail={DataforEmail} />
        </div>
    );
};

export default page;
