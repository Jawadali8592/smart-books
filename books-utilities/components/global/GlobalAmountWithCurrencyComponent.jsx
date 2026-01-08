'use client';
import current_company_hook from '@/books-utilities/context/current_company_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import React from 'react';

const GlobalAmountWithCurrencyComponent = ({ className, value, currency }) => {
    const { current_company } = current_company_hook();
    const currency_toshow = currency || current_company?.base_currency;

    return (
        <div className={`flex ${className} w-[130px] items-center gap-3 overflow-hidden rounded-md border border-slate-300 bg-[#EFF0F6] text-black dark:text-dark-light dark:border-dark dark:bg-dark`}>
            <span className="block rounded-l-md py-1 pl-2 text-[14px]">{getCurrencySymbol(currency_toshow) || ''}</span>

            <input value={value} readOnly={true} className="w-full rounded-r-[6px] bg-white py-2 text-black dark:text-dark-light text-center font-helvatica text-[13px] outline-none dark:bg-black" />
        </div>
    );
};

export default GlobalAmountWithCurrencyComponent;
