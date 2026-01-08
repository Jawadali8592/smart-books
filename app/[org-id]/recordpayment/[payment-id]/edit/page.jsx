import Error500 from '@/app/(auth)/pages/error500/page';
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import FullPageModal from '@/books-utilities/components/global/global_modals/page_modals/FullPageModal';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { record } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { record_payments_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';

import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_recordpayments_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import dynamic from 'next/dynamic';
import React from 'react';

const Main_invoice_record_payments = dynamic(() => import('@/books-utilities/components/payments/record_payments/Invoice_record_payments/Main_invoice_record_payments_form'), {
    ssr: true,
});

const page = async ({ params }) => {
    let pay_id = params['payment-id'];
    const refresh = await revalidate();
    let payment = undefined;
    let paymentRefunds = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_recordpayments_base_api_path}${pay_id ? `/${pay_id}` : ''}`);
        payment = data?.payload?.payment;
        paymentRefunds = data?.payload?.paymentRefunds;
    } catch (error) {
        console.log(error.message);
    }

    if (!payment) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }


 const pageHeaderForEditPayment = (
        <>
            <div className="flex items-center gap-2">
                {record}

                <h2 className="text-[18px] font-semibold">Edit Record Payment</h2>
            </div>

            <div className="flex items-center gap-3  ">
                <Side_single_entity_view_back_button path={record_payments_path} />
            </div>
        </>
    );

    // console.log(payment);
    return (
        <>
            {payment ? (
                <div className='relative z-40'>

    <FullPageModal navbar={pageHeaderForEditPayment}>


                    <Main_invoice_record_payments payment_to_edit_ssr={payment} edit={true} />
    </FullPageModal>
                </div>
            ) : (
                <Error500 />
            )}
        </>
    );
};

export default page;
