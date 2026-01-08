import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import SendPaymentEmail from '@/books-utilities/components/payments/record_payments/email/SendPaymentEmail';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { get_recordpayments_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';

const page = async ({ params }) => {
    let pay_id = params['payment-id'];
    let payment = undefined;
    let tanentdata = (await loggeduser()) || null;

    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_recordpayments_base_api_path}${pay_id ? `/${pay_id}` : ''}`, { withemailtemplate: true });
        payment = data?.payload?.payment;
    } catch (error) {
        console.log(error.message);
    }

    if (!payment || !tanentdata) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    let customer_data = payment?.contact || null;
    let orgdata = payment?.organization;

    let DataforEmail = {
        fromData: tanentdata?.user || null,
        sendToData: customer_data,
        orgData: orgdata,
        subject: `Payment Received by ${orgdata?.name || ''}`,
        payment_data: payment,
        email_description: payment?.emailTemplate,
    };

    return (
        <div>
            <div className=" container">
                <SendPaymentEmail DataforEmail={DataforEmail} />
            </div>
        </div>
    );
};

export default page;
