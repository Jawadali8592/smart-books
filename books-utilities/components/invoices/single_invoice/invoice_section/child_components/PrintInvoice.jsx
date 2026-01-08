'use client';
import print_report_hook from '@/books-utilities/context/print_report_states';
import IconPrinter from '@/components/icon/icon-printer';
import React from 'react';

const PrintInvoice = ({ parentfn }) => {
    const { current_print_report, set_current_print_report } = print_report_hook();
    const printInvoicefn = () => {
        set_current_print_report(!current_print_report);
        parentfn();
    };
    return (
        <>
            {/* <button onClick={() => {}} type="button" className={`btn btn-sm btn-outline-primary  gap-1.5`} role="menuitem">
                 Print
            </button> */}
            <button 
            className='flex gap-2'
                onClick={() => {
                    printInvoicefn();
                }}
            >
                <IconPrinter className="h-4 w-4" />
                Print
            </button>
        </>
    );
};

export default PrintInvoice;
