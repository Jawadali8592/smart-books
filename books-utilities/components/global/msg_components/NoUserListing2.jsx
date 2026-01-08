'use client';
import { noUserSvg } from '../SVGS/AllSvgs';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { create_invoice_path } from '@/books-utilities/links/ALL_links';
import Global_add_new_button from '../main_header/Global_add_new_button';
import useInvoiceModule from '@/store/module-hooks/InvoiceAccess';

export default function NoUserListing2() {
    const { main_url } = main_url_hook();
    const isWrite = useInvoiceModule('create_invoice');


    return (
        <div className="mt-10 flex flex-col items-center justify-center">
            <div className="mx-auto w-fit">{noUserSvg}</div>

            <h2 className="mt-12 text-center text-[18px] md:text-[20px] ">You're All Set! Start Creating Your First Invoice</h2>
            <h3 className="mb-5 mt-4 text-center text-[14px] text-[#667085]"> Start by creating your first invoice to begin managing payments and keeping track of your finances.</h3>

            {isWrite && <Global_add_new_button className={''} text={'Add New'} link={main_url + create_invoice_path} />}

            <h2 className="mt-8 text-center text-primary">Learn more about invoices</h2>
        </div>
    );
}
