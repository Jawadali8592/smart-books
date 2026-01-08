'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { edit_email_template_invoice_page_path, edit_email_template_payment_page_path } from '@/books-utilities/links/ALL_links';
import IconNotesEdit from '@/components/icon/icon-notes-edit';
import React from 'react';

const EmailTemplatesFetch = () => {
    const HeadRowData = [
        { accessor: 'catogery', title: 'Catogery' },
        { accessor: 'name', title: 'Name' },
        { accessor: 'type', title: 'Type' },
        { accessor: 'actions', title: 'Action' },
    ];

    const table_list = [
        {
            catogery: 'Automated',
            name: 'Default',
            type: 'Invoice',
            actions: (
                <>
                    <DynamicLinkCover link={edit_email_template_invoice_page_path}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 14 15" fill="none">
                            <path
                                d="M5.76637 6.90725C5.59574 7.07812 5.49989 7.30973 5.49988 7.55122V8.83216H6.78882C7.03031 8.83216 7.2623 8.73616 7.43329 8.56517L11.2331 4.76334C11.3177 4.67875 11.3849 4.57831 11.4306 4.46778C11.4764 4.35724 11.5 4.23877 11.5 4.11912C11.5 3.99947 11.4764 3.881 11.4306 3.77046C11.3849 3.65992 11.3177 3.55949 11.2331 3.4749L10.8576 3.09942C10.773 3.01473 10.6726 2.94754 10.562 2.90171C10.4514 2.85587 10.3329 2.83228 10.2132 2.83228C10.0935 2.83228 9.97493 2.85587 9.86435 2.90171C9.75376 2.94754 9.6533 3.01473 9.5687 3.09942L5.76637 6.90725Z"
                                stroke="currentColor"
                                stroke-width="0.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M11.4996 7.33232C11.4996 9.45372 11.4996 10.5142 10.8406 11.1731C10.1817 11.8321 9.1207 11.8321 6.9998 11.8321C4.87839 11.8321 3.81794 11.8321 3.15897 11.1731C2.5 10.5142 2.5 9.45322 2.5 7.33232C2.5 5.21091 2.5 4.15046 3.15897 3.49149C3.81794 2.83252 4.87889 2.83252 6.9998 2.83252"
                                stroke="currentColor"
                                stroke-width="0.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </DynamicLinkCover>
                </>
            ),
        },
        {
            catogery: 'Automated',
            name: 'Default',
            type: 'Payment',
            actions: (
                <>
                    <DynamicLinkCover link={edit_email_template_payment_page_path}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 14 15" fill="none">
                            <path
                                d="M5.76637 6.90725C5.59574 7.07812 5.49989 7.30973 5.49988 7.55122V8.83216H6.78882C7.03031 8.83216 7.2623 8.73616 7.43329 8.56517L11.2331 4.76334C11.3177 4.67875 11.3849 4.57831 11.4306 4.46778C11.4764 4.35724 11.5 4.23877 11.5 4.11912C11.5 3.99947 11.4764 3.881 11.4306 3.77046C11.3849 3.65992 11.3177 3.55949 11.2331 3.4749L10.8576 3.09942C10.773 3.01473 10.6726 2.94754 10.562 2.90171C10.4514 2.85587 10.3329 2.83228 10.2132 2.83228C10.0935 2.83228 9.97493 2.85587 9.86435 2.90171C9.75376 2.94754 9.6533 3.01473 9.5687 3.09942L5.76637 6.90725Z"
                                stroke="currentColor"
                                stroke-width="0.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M11.4996 7.33232C11.4996 9.45372 11.4996 10.5142 10.8406 11.1731C10.1817 11.8321 9.1207 11.8321 6.9998 11.8321C4.87839 11.8321 3.81794 11.8321 3.15897 11.1731C2.5 10.5142 2.5 9.45322 2.5 7.33232C2.5 5.21091 2.5 4.15046 3.15897 3.49149C3.81794 2.83252 4.87889 2.83252 6.9998 2.83252"
                                stroke="currentColor"
                                stroke-width="0.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </DynamicLinkCover>
                </>
            ),
        },
    ];
    return (
        <div className="p-6">
            <div className="flex flex-wrap items-center justify-center gap-4 rounded-md bg-white  p-4 px-6 py-6 shadow-cardbox dark:border-[#191e3a] dark:bg-black md:justify-between">
                <h1 className="text-xl font-bold  dark:text-dark-light">Email Templates</h1>{' '}
            </div>
            <div className="mt-5 w-full rounded-[6px] bg-white p-6 shadow-sm dark:bg-black">
                <Global_listing_table HeadRowData={HeadRowData} rowData={table_list} initial_sort_by={'catogery'} onRowClick_fn={() => {}} hideSelectCheckbox={true} />
            </div>
        </div>
    );
};

export default EmailTemplatesFetch;
