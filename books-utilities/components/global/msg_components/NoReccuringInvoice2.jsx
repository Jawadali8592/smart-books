'use client';
import React from 'react';
import { Noreccuring, plussvg } from '../SVGS/AllSvgs';
import Global_add_new_button from '../main_header/Global_add_new_button';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { new_reccurring_invoices_path } from '@/books-utilities/links/ALL_links';

export default function NoReccuringInvoice2() {
    const { main_url } = main_url_hook();
    return (
        <div className="mt-32 flex h-auto flex-col items-center">
            <div className="mx-auto w-fit">{Noreccuring}</div>

            <h2 className="mt-12 text-center text-[18px] md:text-[20px] ">Manage Your Recurring Invoices</h2>
            <h3 className="mt-4 text-center text-[14px] text-[#667085]">Create and manage recurring invoices to automate your billing process and save time on manual invoicing.</h3>

            <div className="mt-5">
                <Global_add_new_button text={'Create recurring Invoice'} link={main_url + new_reccurring_invoices_path} />
            </div>

            <h2 className="mt-8 text-center text-primary">Learn more about recurring invoices</h2>
        </div>
    );
}
