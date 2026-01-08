'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import current_company_hook from '@/books-utilities/context/current_company_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import useInvoiceModule from '@/store/module-hooks/InvoiceAccess';
import { expenses_path, receivables_path } from '@/books-utilities/links/ALL_links';
import useExpenseModule from '@/store/module-hooks/ExpenseAccess';

export function Sidebar_dynamic_link({ className = 'flex w-full cursor-pointer items-center !justify-between gap-3', text, href, svg = null, start_path = null }) {
    const [clicked, setClicked] = useState(false);
    const { start_routing } = custom_router_hook();
    const params = useParams();
    const { current_company } = current_company_hook();
    var isCreateInvoice = useInvoiceModule('create_invoice');
    var isViewInvoice = useInvoiceModule('view_invoice');

    var isCreateExpense = useExpenseModule('create_expense');
    var isViewExpense = useExpenseModule('view_expense');

    const company_id = `/${current_company?.id}` || '';

    const plus = (className) => (
        <svg height="17" width="17" fill="none" className={className ? className : ''} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M8.23291 4.97363C8.36552 4.97363 8.4927 5.02631 8.58646 5.12008C8.68023 5.21385 8.73291 5.34102 8.73291 5.47363V8.47363H11.7329C11.8655 8.47363 11.9927 8.52631 12.0865 8.62008C12.1802 8.71385 12.2329 8.84102 12.2329 8.97363C12.2329 9.10624 12.1802 9.23342 12.0865 9.32719C11.9927 9.42095 11.8655 9.47363 11.7329 9.47363H8.73291V12.4736C8.73291 12.6062 8.68023 12.7334 8.58646 12.8272C8.4927 12.921 8.36552 12.9736 8.23291 12.9736C8.1003 12.9736 7.97312 12.921 7.87936 12.8272C7.78559 12.7334 7.73291 12.6062 7.73291 12.4736V9.47363H4.73291C4.6003 9.47363 4.47313 9.42095 4.37936 9.32719C4.28559 9.23342 4.23291 9.10624 4.23291 8.97363C4.23291 8.84102 4.28559 8.71385 4.37936 8.62008C4.47313 8.52631 4.6003 8.47363 4.73291 8.47363H7.73291V5.47363C7.73291 5.34102 7.78559 5.21385 7.87936 5.12008C7.97312 5.02631 8.1003 4.97363 8.23291 4.97363Z"
                fill="currentColor"
            />
        </svg>
    );
    const minus = (className) => (
        <svg height="22" width="22" fill="none" className={className ? className : ''} viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.00635 10.8486H16.0063" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );

    if (href === receivables_path && !isCreateInvoice && !isViewInvoice) {
        return null;
    }
    if (href === expenses_path && !isCreateExpense && !isViewExpense) {
        return null;
    }

    return (
        <>
            <DynamicLinkCover
               
                // className={className ? className : 'group flex w-full cursor-pointer items-center !justify-between gap-3'}
                link={`${start_path}${company_id}${href}`}
            >
                {/* <div className="flex items-center justify-start gap-2 whitespace-nowrap"> */}
                {/* <div className="shrink-0 group-hover:!text-primary"> {svg && svg}</div>  */}

                <p dangerouslySetInnerHTML={{ __html: text }}></p>
                {/* </div> */}
                {/* <div className="self-end">{clicked ? minus() : plus()}</div> */}
            </DynamicLinkCover>
        </>
    );
}
