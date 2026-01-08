'use client';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { chart_of_accounts_page_path, profit_loss_reports_path } from '@/books-utilities/links/ALL_links';
import React from 'react';
import { useSelector } from 'react-redux';

export default function TRAILBALANCEREPORT({ report , searchParams = ''}) {
       const accountsWithNonZeroValues = useSelector((state) => state.themeConfig.accountsWithNonZeroValues);
       const greaterThanZero = accountsWithNonZeroValues;

    function calculateSums(data) {
        let debitTotal = 0;
        let creditTotal = 0;

        // Helper function to sum totals based on debit_side
        function sumTotals(list) {
            list.forEach((item) => {
                if (item.debit_side) {
                    debitTotal += item.total;
                } else {
                    creditTotal += item.total;
                }
            });
        }

        // Loop through each category and sum totals
        Object.keys(data).forEach((category) => {
            sumTotals(data[category].list);
        });

        return {
            debitTotal,
            creditTotal,
        };
    }

    // console.log()
    const trialBalanceData = [
        {
            category: 'Assets',
            items: report.assets.list.filter((item) => (greaterThanZero ? !!item.total : item)),
        },
        {
            category: 'Liabilities',
            items: report.liability.list.filter((item) => (greaterThanZero ? !!item.total : item)),
        },
        {
            category: 'Equities',
            items: report.equity.list.filter((item) => (greaterThanZero ? !!item.total : item)),
        },
        {
            category: 'Income',
            items: report.income.list.filter((item) => (greaterThanZero ? !!item.total : item)),
        },
        {
            category: 'Expense',
            items: report.expense.list.filter((item) => (greaterThanZero ? !!item.total : item)),
        },
    ];

    const chartOfAccountsPagePath = (obj) => {
        if (obj?.account_name.toLowerCase() == 'net income' && !obj.id) {
            return `${profit_loss_reports_path}${searchParams ? `?${searchParams}` : ''}`;
        } else {
            return `${chart_of_accounts_page_path}/${obj.id}${searchParams ? `?${searchParams}` : ''}`;
        }
    };

    return (
        <div className="p-6 text-[14px] font-semibold">
            <div className="flex justify-between bg-[#E0E6ED] p-2 px-3 pr-6 text-[14px] font-semibold text-[#0E1726] dark:bg-dark dark:text-dark-light">
                <span>Account</span>
                <span>Net Debit</span>
                <span>Net Credit</span>
            </div>

            {trialBalanceData.map((section, index) => (
                <div key={index} className="mt-6">
                    <h3 className="mb-2 pl-4">{section.category}</h3>
                    <div className=" h-[1px] w-full bg-[#E0E6ED] "></div>
                    {section.items.map((item, itemIndex) => (
                        <DynamicLinkCover key={itemIndex} className={'cursor-pointer'} applybaseurl={true} link={chartOfAccountsPagePath(item)}>
                            <div className="flex justify-between p-3 pl-8 hover:bg-grey_light">
                                <span className="w-1/3 text-primary ">{item.account_name}</span>

                                <span className="flex w-1/3 flex-col items-center text-primary ">
                                    <span>{item.debit_side ? item.total : 0}</span>
                                </span>
                                <span className="w-1/3 text-right text-primary">{!item.debit_side ? item.total : 0}</span>
                            </div>
                            <div className=" h-[1px] w-full bg-[#E0E6ED] "></div>
                        </DynamicLinkCover>
                    ))}
                </div>
            ))}

            <div className="mt-6 flex justify-between pl-4 ">
                <span className="w-1/3">Total for Trial Balance</span>
                <span className="flex w-1/3 flex-col items-center">{calculateSums(report)?.debitTotal || 0}</span>
                <span className="w-1/3 text-right">{calculateSums(report)?.creditTotal || 0}</span>
            </div>
            <div className="mt-6 h-[1px] w-full bg-[#E0E6ED] "></div>
            <div className="p-5">**Amount is displayed in your base currency GBP</div>
        </div>
    );
}
