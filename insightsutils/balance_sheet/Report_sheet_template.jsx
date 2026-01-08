'use client';

import print_report_hook from '@/books-utilities/context/print_report_states';
import React, {   useMemo,  useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

const Report_sheet_template = ({ children }) => {
    const contentRef = useRef(null);
    const reactToPrintFn = useReactToPrint({ contentRef });
    const { current_print_report } = print_report_hook();

    useMemo(() => {
        reactToPrintFn();
    }, [current_print_report]);
    return (
        <>
            
            <div ref={contentRef}>{children}</div>
        </>
    );
};

export default Report_sheet_template;
