import React from 'react';
import Header from '@/books-utilities/components/invoices/create_invoice/Header';
import Main_form from '@/books-utilities/components/invoices/create_invoice/Main_form';
import get_default_ref_id_ssr from '@/books-utilities/utils/actions/get_default_ref_id';
import FullPageModal from '@/books-utilities/components/global/global_modals/page_modals/FullPageModal';
import { invoiceIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import { reccurring_invoices_path, receivables_path } from '@/books-utilities/links/ALL_links';

export const metadata = {
    title: 'New Reccurring | Invoices | SmartBooks',
};

const page = async ({ searchParams }) => {
    const inv_id = searchParams['inv_id'];
    const default_number = await get_default_ref_id_ssr('inv');

    const pageHeaderForCreateInvoice = (
        <>
            <div className="flex items-center gap-2">
                {invoiceIcon}

                <h2 className="text-[18px] font-semibold">New Recurring Invoice</h2>
            </div>

            <div className="flex items-center gap-3  ">
                <Side_single_entity_view_back_button path={reccurring_invoices_path} />
            </div>
        </>
    );
    // console.log(default_number)
    return (
        <>
            <div className="relative z-40">
                <FullPageModal navbar={pageHeaderForCreateInvoice}>
                    <Main_form default_ref_id_ssr={default_number} inv_id={inv_id} reccurringinvoice={true}/>
                </FullPageModal>
            </div>

            {/* <div className="w-full">
                <Header />
            </div> */}
        </>
    );
};

export default page;
