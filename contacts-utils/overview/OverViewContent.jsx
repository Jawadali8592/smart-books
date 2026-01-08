import React from 'react';
import ChartContact from './ChartContact';
import TableContact from './TableContact';
import InvoicesData from './InvoicesData';
import moment from 'moment';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';

export default function OverViewContent({ contactInfo }) {
    return (
        <div className="">
            <h2 className="text-[16px] font-semibold text-primary md:text-[18px] dark:text-dark-light">Highlights</h2>
            <div className="overflow-y-auto">
                <div className="mt-5 grid min-w-[800px] grid-cols-3 items-center gap-4  rounded-md border  dark:border-dark p-2 md:px-4">
                    <p className="font-semibold dark:text-dark-light">Payment due period</p>
                    <p className="font-semibold dark:text-dark-light">Credit Limit</p>
                    <p className="font-semibold dark:text-dark-light">Create Date</p>
                    {/* <p className="font-semibold">Lifecycle Stage</p>
                    <p className="font-semibold">Last Activity Date</p> */}
                    <p className="rounded-md max-w-[200px] border dark:border-dark p-2 text-[12px] dark:text-dark-light">{contactInfo?.payment_term?.name || ''} </p>
                    <p className="text-[12px] dark:text-dark-light">
                        {contactInfo?.creditLimit ? (
                            <>
                                {`${getCurrencySymbol(contactInfo?.organizationCurrency)}`} {contactInfo?.creditLimit || ''}
                            </>
                        ) : (
                            'No Limits'
                        )}
                    </p>
                    <p className="text-[12px] dark:text-dark-light">{moment(contactInfo?.createdAt).format('DD/MM/YYYY')}</p>
                    {/* <p className="text-[12px] text-[#837E86]">Lead</p>
                    <p className="text-[12px] text-[#837E86]">27/11/2024 17:08 GMT</p> */}
                </div>
            </div>

            <div className="mt-5">
                <TableContact contactInfo={contactInfo} />
            </div>
            {/* <div>
                <ChartContact />
            </div> */}
            <p className="">{/* Total Income ( Last 6 Months ) <span className="font-bold">- £260.00</span> */}</p>
            {/* <div className="mt-5">
                <InvoicesData />
            </div> */}
        </div>
    );
}
