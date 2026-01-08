'use client';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { chart_of_accounts_page_path, profit_loss_reports_path } from '@/books-utilities/links/ALL_links';
import BaseCurrencyOfOrg from '@/components/global/organization/BaseCurrencyOfOrg';
import React from 'react';
import { useSelector } from 'react-redux';

export default function CASHFLOWREPORTS({ report, searchParams = '' }) {

     const accountsWithNonZeroValues = useSelector((state) => state.themeConfig.accountsWithNonZeroValues);
        const greaterThanZero = accountsWithNonZeroValues;
   
    const reports = report;

    const cashFlowData = [
        {
            category: 'Cash Flow from Operating Activities',
            items: reports?.cash_flow_operating_activities?.operating_activities_accounts.filter((item) => (greaterThanZero ? !!item.total : item)),
            sum: { title: 'Net Cash Operating Activities', total: reports?.cash_flow_operating_activities?.total },
        },
        {
            category: 'Cash Flow from Investing Activities',
            items: reports?.cash_flow_investing_activities?.investing_activities_accounts.filter((item) => (greaterThanZero ? !!item.total : item)),
            sum: { title: 'Net Cash Investing Activities', total: reports?.cash_flow_investing_activities?.total },
        },
        {
            category: 'Cash Flow from Financing Activities',
            items: reports?.cash_flow_financing_activities?.Financing_activities_accounts.filter((item) => (greaterThanZero ? !!item.total : item)),
            sum: { title: 'Net Cash Financing Activities', total: reports?.cash_flow_financing_activities?.total },
        },
        // {
        //     category: 'net cash',

        // },
        // {
        //     category: 'Ending Cash Balance',

        // },
    ];

    const cash_flow_total = reports?.cash_flow_operating_activities?.total + reports?.cash_flow_investing_activities?.total + reports?.cash_flow_financing_activities?.total;

    const netchange = { title: 'Net Change in cash', total: cash_flow_total };

    const chartOfAccountsPagePath = (obj) => {
        if (obj?.account_name.toLowerCase() == 'net income' && !obj.id) {
            return `${profit_loss_reports_path}${searchParams ? `?${searchParams}` : ''}`;
        } else {
            return `${chart_of_accounts_page_path}/${obj.id}${searchParams ? `?${searchParams}` : ''}`;
        }
    };

    return (
        <div className=" max-w-full p-6">
            <div className="flex justify-between bg-gray-200 p-2 dark:bg-dark dark:text-dark-light ">
                <span>Account</span>
                <span>Total</span>
            </div>

            {cashFlowData.map((section, index) => (
                <div key={index} className={`border-b border-slate-200 py-4 pl-4 ${index === 0 || index === cashFlowData?.length - 2 ? '' : ''}`}>
                    {section.category && <h3 className="mb-2 text-[18px] font-semibold dark:text-dark-light">{section.category}</h3>}

                    {section?.items?.map((item, itemIndex) => (
                        <DynamicLinkCover key={itemIndex} className={'cursor-pointer'} applybaseurl={true} link={chartOfAccountsPagePath(item)}>
                            <div key={itemIndex} className={`flex justify-between ${item.name ? '' : ''} `}>
                                <span className="mt-[12px] text-[14px] font-semibold text-[#2196f3]">{item.account_name}</span>
                                <span className="mt-[12px] text-[14px] font-semibold text-[#2196f3]">{item.total || 0}</span>
                            </div>
                        </DynamicLinkCover>
                    ))}
                    <div className={`flex justify-between  `}>
                        <span className="mt-[12px] text-[14px] font-semibold text-light_black">{section?.sum?.title}</span>
                        <span className="mt-[12px] text-[14px] font-semibold text-light_black">{section?.sum?.total || 0}</span>
                    </div>
                </div>
            ))}

            <div className={`flex justify-end border-b border-slate-200 py-2`}>
                <span className="mt-[12px] px-20  text-[14px] font-bold text-light_black dark:text-dark-light">{netchange?.title}</span>
                <span className="mt-[12px] text-[14px] font-semibold text-light_black dark:text-dark-light">{netchange.total || 0}</span>
            </div>

            <div className="p-4 text-[18px] font-semibold dark:text-dark-light">**Amount is displayed in your base currency <BaseCurrencyOfOrg className='font-semibold' /></div>
        </div>
    );
}
