import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_expense_api_path, reccurring_invoice_api_base_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';

// import { CompanySelectDropDownEdit, small_bottom_arrow } from '../../global/SVGS/AllSvgs';

import { expenses_path, reccurring_invoices_path } from '@/books-utilities/links/ALL_links';

// import Single_expense_template from './Single_expense_template';
// import Single_expense_dropdown_one from './header_buttons/dropdowns/Single_expense_dropdown_one';
import Link from 'next/link';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import Single_recurring_invoice_view from './Single_recurring_invoice_view';
import ViewRecurring_Invoice_action_dropdown from './child_components/dropdowns/ViewRecurring_Invoice_action_dropdown';
import Delete_recurring_invoice from './child_components/Delete_recurring_invoice';
import Invoice_template from '@/books-utilities/components/invoices/single_invoice/invoice_section/Invoice_template';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import IconEdit from '@/components/icon/icon-edit';

const Main_single_recurring_invoice_view = async ({ params }) => {
    let invoice_id = params['invoice-id'];

    let invoice = undefined;
    let upcomingInvoice = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${reccurring_invoice_api_base_path}${invoice_id ? `/${invoice_id}` : ''}`);
        invoice = data?.payload?.invoice;
        upcomingInvoice = data?.payload?.upcomingInvoice;
        // console.log(upcomingInvoice)
    } catch (error) {
        console.log(error.message);
    }

    if (!invoice) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }
    // console.log(upcomingInvoice);

    const customerName = invoice.contact?.name;
    const invoiceStatus = invoice.status;
    return (
        <div className="mx-4">
            <div className="sticky top-0 z-10 mb-[14px]  mt-3 rounded-[6px] bg-white p-5  shadow-sm dark:bg-black">
                {/* head */}

                <div className="flex items-center md:flex-nowrap flex-wrap justify-between">
                    <div className="flex items-center flex-wrap gap-[10px]">
                        <h2 className="md:text-[18px] text-[14px] font-bold">{customerName}</h2>
                        <h3 className="text-[14px] font-medium">for Accountancy Charges</h3>

                        <button className={invoice.status === 'active' ? 'badge bg-success' : 'badge bg-danger'}>{invoice.status === 'active' ? 'Active' : 'Inactive'}</button>
                    </div>

                    <div className="flex md:mt-0 mt-3  items-center gap-[14px]">
                        <div className="">
                            <DynamicLinkCover link={`${invoice?.id}/edit`}>
                                <button className="btn btn-sm btn-outline-warning h-full gap-1.5">
                                    <IconEdit className="mr-1 h-4 w-4" />
                                    <span>Edit</span>
                                </button>
                            </DynamicLinkCover>
                        </div>
                        <div className="">
                            <Delete_recurring_invoice invoice={invoice} />
                        </div>
                        <div>
                            <ViewRecurring_Invoice_action_dropdown invoice={invoice} />
                        </div>

                        {/* <div>
                            <Side_single_entity_view_back_button path={reccurring_invoices_path} />
                        </div> */}
                    </div>
                </div>
                {/* head */}
            </div>

            <div className="h-full rounded-[6px] bg-white p-5 shadow-md dark:bg-black">
                <Single_recurring_invoice_view invoice={invoice} upcomingInvoice={upcomingInvoice} />
                {/* <Invoice_template invoice={upcomingInvoice} /> */}
            </div>
        </div>
    );
};

export default Main_single_recurring_invoice_view;
