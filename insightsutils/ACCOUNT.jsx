'use client';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { chart_of_accounts_page_path, profit_loss_reports_path } from '@/books-utilities/links/ALL_links';
import React from 'react';
import { useSelector } from 'react-redux';

// Data structure to represent the sections and their items

export default function ACCOUNT({ report, searchParams = '' }) {
    const accountsWithNonZeroValues = useSelector((state) => state.themeConfig.accountsWithNonZeroValues);
    const greaterThanZero = accountsWithNonZeroValues;
    // console.log(report?.income?.income_report.filter((item) =>  greaterThanZero ? !!item.total : item));
    const profit_loss_data = [
        {
            category: 'Operating Income',
            items: report?.income?.income_report.filter((item) => (greaterThanZero ? !!item.total : item)),
            sum: { title: 'Total for Operating Income', total: report?.income?.total },
        },
        {
            category: 'Operating Expense',
            items: report?.expense?.expense_report.filter((item) => (greaterThanZero ? !!item.total : item)),
            sum: { title: 'Total for Operating Expense', total: report?.expense?.total },
        },
    ];

    const net_profit_loss = { title: 'Net Profit/Loss	', total: report?.profitandloss_total };

    const chartOfAccountsPagePath = (obj) => {
        if (obj?.account_name.toLowerCase() == 'net income' && !obj.id) {
            return `${profit_loss_reports_path}${searchParams ? `?${searchParams}` : ''}`;
        } else {
            return `${chart_of_accounts_page_path}/${obj.id}${searchParams ? `?${searchParams}` : ''}`;
        }
    };

    // console.log(report);

    return (
        <div className="mt-4 max-w-full space-y-4 ">
            <div className="flex justify-between bg-[#E0E6ED] p-2 px-3  pr-6 text-[#0E1726] dark:bg-dark dark:text-dark-light ">
                <span>Account</span>
                <span>Total</span>
            </div>
            {profit_loss_data.map((section, index) => (
                <div key={index} className={`border-b border-slate-200  py-4 pl-4 ${index === 0 || index === profit_loss_data?.length - 2 ? '' : ''}`}>
                    {section.category && <h3 className="mb-2 text-[14px] font-semibold dark:text-dark-light">{section.category}</h3>}

                    {section?.items?.map((item, itemIndex) => (
                        <DynamicLinkCover key={itemIndex} className={'cursor-pointer'} applybaseurl={true} link={chartOfAccountsPagePath(item)}>
                            <div key={itemIndex} className={`flex justify-between ${item.name ? '' : ''} `}>
                                <span className="mt-[12px] text-[14px] font-semibold text-[#2196f3]">{item.account_name}</span>
                                <span className="mt-[12px] text-[14px] font-semibold text-[#2196f3]">{item.total || 0}</span>
                            </div>
                        </DynamicLinkCover>
                    ))}
                    <div className={`flex justify-between  `}>
                        <span className="mt-[12px] text-[14px] font-semibold text-light_black dark:text-dark-light">{section?.sum?.title}</span>
                        <span className="mt-[12px] text-[14px] font-semibold text-light_black dark:text-dark-light">{section?.sum?.total || 0}</span>
                    </div>
                </div>
            ))}

            <div className={`flex justify-end border-b  border-slate-200 py-2`}>
                <span className="mt-[12px] px-20  text-[14px] font-bold text-light_black dark:text-dark-light">{net_profit_loss?.title}</span>
                <span className="mt-[12px] text-[14px] font-semibold text-light_black dark:text-dark-light">{net_profit_loss.total || 0}</span>
            </div>
        </div>
    );
}
