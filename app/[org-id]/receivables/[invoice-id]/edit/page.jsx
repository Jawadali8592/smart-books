
import { get_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React, { Suspense } from 'react';

import CreateInvoiceSuspenseCover from '@/books-utilities/components/invoices/create_invoice/CreateInvoiceSuspenseCover';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import FullPageModal from '@/books-utilities/components/global/global_modals/page_modals/FullPageModal';
import { invoiceIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import { receivables_path } from '@/books-utilities/links/ALL_links';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';

const page = async ({ params }) => {
    const refresh = await revalidate();
    let inv_id = params['invoice-id'];

    let invoice = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_invoice_api_path}/${inv_id}`, { invoice_id: inv_id });
        invoice = data?.payload;
        // console.log(invoice?.journal_transactions)
    } catch (error) {
        console.log(error.message);
    }

    // console.log(invoice);
    const pageHeaderForEditInvoice = (
        <>
            <div className="flex items-center gap-2">
                {invoiceIcon}

                <h2 className="text-[18px] font-semibold">Edit Invoice</h2>
            </div>

            <div className="flex items-center gap-3  ">
                <Side_single_entity_view_back_button path={receivables_path} />
            </div>
        </>
    );

    return (
        <div>
            {invoice ? (
                <div className="relative z-40">
                    <FullPageModal navbar={pageHeaderForEditInvoice}>
                        <CreateInvoiceSuspenseCover invoice_to_edit={invoice || undefined} />
                    </FullPageModal>
                </div>
            ) : null}
        </div>
    );
};

export default page;
