import ListingsWrapperMobileView from '@/books-utilities/components/invoices/all/list_invoice_one/ListingsWrapperMobileView';
import List_payments_main from '@/books-utilities/components/payments/record_payments/main/List_main_payments/List_payments_main';
import Main_single_payment from '@/books-utilities/components/payments/record_payments/main/single_payment/Main_single_payment';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_recordpayments_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';

import React, { Suspense } from 'react';

export const metadata = {
    title: 'Payer Name | Incoming Payments | SmartBooks',
};

const page = async ({ params }) => {
    let pay_id = params['payment-id'];
    let payment = undefined;
    let paymentRefunds = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_recordpayments_base_api_path}${pay_id ? `/${pay_id}` : ''}`);
        payment = data?.payload?.payment;
        paymentRefunds = data?.payload?.paymentRefunds;
    } catch (error) {
        console.log(error.message);
    }




    return (
        <div className='px-4 mt-5'>
            <div className="flex w-full flex-col lg:flex-row">
               
                    <ListingsWrapperMobileView mobile_view={true} title='Select payment'>
                        <Suspense
                            fallback={
                                <div className="flex h-full items-center justify-center">
                                    <WheelLoaderIcon className="h-5 w-5" />
                                </div>
                            }
                        >
                            <List_payments_main mobile_view={true} />
                        </Suspense>
                    </ListingsWrapperMobileView>
          
                <div style={{ height: '90vh' }} className="w-full  px-3 overflow-auto">
                    <Main_single_payment paymentdata={{ payment, paymentRefunds }} />
                </div>
            </div>
        </div>
    );
};

export default page;
