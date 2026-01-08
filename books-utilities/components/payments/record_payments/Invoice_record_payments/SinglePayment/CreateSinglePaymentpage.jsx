
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import dynamic from 'next/dynamic';
import React, { Suspense } from 'react';

const Mian_single_invoice_payment_form = dynamic(() => import('@/books-utilities/components/payments/record_payments/Invoice_record_payments/SinglePayment/Mian_single_invoice_payment_form'), {
    ssr: true,
});

const CreateSinglePaymentpage = ({ default_ref_id_ssr, invoice }) => {
    return (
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
                {/* <Mian_single_invoice_payment_form default_ref_id_ssr={default_ref_id_ssr} invoice={invoice} /> */}
            </Suspense>
        </>
    );
};

export default CreateSinglePaymentpage;
