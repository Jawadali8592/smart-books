// import Main_invoice_record_payments from '@/components/payments/record_payments/Invoice_record_payments/Main_invoice_record_payments'
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import FullPageModal from '@/books-utilities/components/global/global_modals/page_modals/FullPageModal';
import { invoiceIcon, record } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Main_invoice_record_payments_form from '@/books-utilities/components/payments/record_payments/Invoice_record_payments/Main_invoice_record_payments_form';

import { record_payments_path } from '@/books-utilities/links/ALL_links';
import get_default_ref_id_ssr from '@/books-utilities/utils/actions/get_default_ref_id';
// import List_payments_main from '@/components/payments/record_payments/main/List_main_payments/List_payments_main'
// import List_payments from '@/components/payments/record_payments/main/List_main_payments/List_payments_main'
import React from 'react';

export const metadata = {
    title: 'Add New | Incoming Payments | SmartBooks',
};

const page = async () => {
    const default_number = await get_default_ref_id_ssr('payment');

    const pageHeaderForCreatePayment = (
        <>
            <div className="flex items-center gap-2">
                {record}
                <h2 className="text-[18px] font-semibold">Record Payment</h2>
            </div>

            <div className="flex items-center gap-3  ">
                <Side_single_entity_view_back_button path={record_payments_path} />
            </div>
        </>
    );

    return (
        <>
            <FullPageModal navbar={pageHeaderForCreatePayment}>
                <Main_invoice_record_payments_form default_ref_id_ssr={default_number} />
            </FullPageModal>
        </>
    );
};

export default page;
