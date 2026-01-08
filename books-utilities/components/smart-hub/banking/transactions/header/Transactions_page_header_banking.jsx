'use client';
import Global_listing_page_heading from '@/books-utilities/components/global/main_header/Global_listing_page_heading';
import current_company_hook from '@/books-utilities/context/current_company_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import BooksSvg from '@/components/icon/BooksSvg';
import React from 'react';

const Transactions_page_header_banking = ({ account_info }) => {
    const { current_company } = current_company_hook();

    const heading_component = <Global_listing_page_heading heading={account_info?.account_name || ''} />;
    return (
        <>
            <div>
                <div className="my-2 w-full border-b border-slate-200">
                    <div className="flex w-full items-center justify-between">
                        {/* heading */}
                        {heading_component}
                        {/* buttons */}
                    </div>
                </div>
            </div>
            <div className="m-2 flex items-center p-2">
                <div>
                    <BooksSvg className="h-6 w-6" />
                </div>
                <div className="px-3">
                    <p className="text-sm ">Amount in Smart Books</p>
                    <p className="text-md text-primary">
                        {getCurrencySymbol(current_company?.base_currency) || ''}
                        {" "}
                        {account_info?.total || ''}
                    </p>
                </div>
            </div>
        </>
    );
};

export default Transactions_page_header_banking;
