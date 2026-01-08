import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import FullPageModal from '@/books-utilities/components/global/global_modals/page_modals/FullPageModal';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { invoiceIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Main_form from '@/books-utilities/components/invoices/create_invoice/Main_form';
import { reccurring_invoices_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';

import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_invoice_api_path, reccurring_invoice_api_base_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';

const page = async ({ params }) => {

    let inv_id = params['invoice-id'];
     const refresh = await revalidate();

    let invoice = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${reccurring_invoice_api_base_path}/${inv_id && inv_id}`);
        invoice = data?.payload;
    } catch (error) {
        console.log(error.message);
    }

    const invoiceData = JSON.parse(invoice?.invoice?.invoice_data) || null;
    invoiceData.contact = invoice?.invoice?.contact;
    invoiceData.user = invoice?.invoice?.user;
    invoiceData.organization = invoice?.invoice?.organization;
    invoiceData.id = invoice?.invoice?.id;


    if (!invoiceData) {
        return <Resource_not_found />;
    }



    const pageHeaderForCreateInvoice = (
        <>
            <div className="flex items-center gap-2">
                {invoiceIcon}

                <h2 className="text-[18px] font-semibold">Edit Recurring Invoice</h2>
            </div>

            <div className="flex items-center gap-3  ">
                <Side_single_entity_view_back_button path={reccurring_invoices_path} />
            </div>
        </>
    );

    return (
        <div>

 <div className="relative z-40">
                <FullPageModal navbar={pageHeaderForCreateInvoice}>

            
            <Main_form invoice_to_edit_SSR={invoiceData} reccurringinvoice={true} />{' '}
                </FullPageModal>
        </div>
          </div>
    );
};

export default page;
