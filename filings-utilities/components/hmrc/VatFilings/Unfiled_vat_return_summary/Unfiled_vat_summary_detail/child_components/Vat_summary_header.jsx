import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import React from 'react';

const Vat_summary_header = ({ vat_return, tax_settings }) => {
    const vat_return_data = vat_return || null;

    return (
        <>
            <div className="mt-[30px] text-center text-[14px] font-medium dark:text-dark-light">
                <h4 className="text-xl font-semibold">VAT Return</h4>

                {/* <p className="text-[14px] font-[500]">{current_company?.name || ''}</p> */}
               <p className="mt-2 dark:text-dark-light">({tax_settings?.payload?.reporting_period_type || ''})</p>

                <p className="mt-2 dark:text-dark-light">
                    Period: {convert_date(vat_return_data?.start_date) || ''} To {convert_date(vat_return_data?.end_date) || ''}
                </p>
                {/* <p className="text-Black-Light mt-3 capitalize dark:text-dark-light">Basis : Cash</p> */}
            </div>
        </>
    );
};

export default Vat_summary_header;
