import React from 'react';
import axios from 'axios';
import Header from '@/books-utilities/components/invoices/create_invoice/Header';
import Main_form from '@/books-utilities/components/invoices/create_invoice/Main_form';
import get_default_ref_id_ssr from '@/books-utilities/utils/actions/get_default_ref_id';
import FullPageModal from '@/books-utilities/components/global/global_modals/page_modals/FullPageModal';
import { invoiceIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import { receivables_path } from '@/books-utilities/links/ALL_links';
import { adfin_user_active } from '@/console-utilities/utils/URLS/BackendEndPoints';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { redirect } from 'next/navigation';

export const metadata = {
    title: 'Create New | Invoices | SmartBooks',
};

const page = async ({ searchParams, params }) => {
    const inv_id = searchParams['inv_id'];
    const default_number = await get_default_ref_id_ssr('inv');

    const pageHeaderForCreateInvoice = (
        <>
            <div className="flex items-center gap-2">
                {invoiceIcon}

                <h2 className="text-[18px] font-semibold">New Invoice</h2>
            </div>

            <div className="flex items-center gap-3  ">
                <Side_single_entity_view_back_button path={receivables_path} />
            </div>
        </>
    );

    return (
        <>
            <div className="relative z-40">
                <FullPageModal navbar={pageHeaderForCreateInvoice}>
                    <Main_form default_ref_id_ssr={default_number} inv_id={inv_id} />
                </FullPageModal>
            </div>
        </>
    );
};

export default page;
