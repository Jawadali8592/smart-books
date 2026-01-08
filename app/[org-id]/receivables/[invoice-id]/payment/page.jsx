import get_default_ref_id_ssr from '@/books-utilities/utils/actions/get_default_ref_id';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import dynamic from 'next/dynamic';
import React, { Suspense } from 'react';

const Mian_single_invoice_payment_form = dynamic(() => import('@/books-utilities/components/payments/record_payments/Invoice_record_payments/SinglePayment/Mian_single_invoice_payment_form'), {
    ssr: true,
});

const page = async ({ params }) => {
    let inv_id = params['invoice-id'];
    const refresh =  await revalidate();
    // console.log(inv_id);
    let invoice = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_invoice_api_path}/${inv_id}`, { invoice_id: inv_id });
        invoice = data?.payload;
        // console.log(invoice?.journal_transactions)
    } catch (error) {
        console.log(error.message);
    }
    const default_number = await get_default_ref_id_ssr('payment');

    // console.log(invoice)
    return (
        <div>
            {invoice && (
                <>
                    <Suspense
                        fallback={
                            <>
                                <div className="flex w-screen items-center justify-center">
                                    <WheelLoaderIcon />
                                </div>
                            </>
                        }
                    >
                        <Mian_single_invoice_payment_form default_ref_id_ssr={default_number} invoiceToEditSsr={invoice} />
                    </Suspense>
                </>
            )}
        </div>
    );
};

export default page;
