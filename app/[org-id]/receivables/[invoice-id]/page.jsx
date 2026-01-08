import React, { Suspense } from 'react';
import List_invoices_main from '@/books-utilities/components/invoices/all/list_invoice_one/List_invoices_main';
import Main_invoice from '@/books-utilities/components/invoices/single_invoice/invoice_section/Main_invoice';

import { get_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import ListingsWrapperMobileView from '@/books-utilities/components/invoices/all/list_invoice_one/ListingsWrapperMobileView';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';

export async function generateMetadata({ params }) {
    let inv_id = params['invoice-id'];
    let invoice = undefined;
    // try {
    //     let data = await get_api_template(`${process.env.BACKEND_URL}${get_invoice_api_path}/${inv_id}`, { invoice_id: inv_id });
    //     invoice = data?.payload;
    //     // console.log(invoice?.journal_transactions)
    // } catch (error) {
    //     console.log(error.message);
    // }

    return {
        title: `${invoice?.inv_ID || 'Invoice'} `,
    };
}

const page = async ({ params }) => {
    let inv_id = params['invoice-id'];

    let invoice = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_invoice_api_path}/${inv_id}`, { invoice_id: inv_id });
        invoice = data?.payload;
        // console.log(invoice?.journal_transactions)
    } catch (error) {
        console.log(error.message);
    }
    // console.log(invoice)

    return (
        <div className="flex w-full flex-col p-3 lg:flex-row">
            <ListingsWrapperMobileView mobile_view={true} title={'Select payments'}>
                <Suspense
                    fallback={
                        <div className="flex h-full items-center justify-center ">
                            <WheelLoaderIcon className="h-7 w-7" />
                        </div>
                    }
                >
                    <List_invoices_main mobile_view={true} />
                </Suspense>
            </ListingsWrapperMobileView>

            <div style={{ height: '90vh' }} className="mx-2 w-full overflow-auto">
                <Main_invoice invoice={invoice} />
            </div>
            {/* <div>invoice</div> */}
        </div>
    );
};

export default page;
