'use client';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import React from 'react';

const Single_expense_template = ({ expense }) => {
    delete expense.journal_transactions;

    // console.log(expense);

    let expense_total_amount = expense?.total_amount;
    let paid_through_account = expense?.chart_of_account?.account_name;
    let date = convert_date(expense?.date);
    let status = expense?.is_billable ? 'BILL-ABLE' : 'NON-BILLABLE';
    let type = expense?.type;
    let currency = getCurrencySymbol(expense?.currency) || '';

    return (
        <>
            <div className="mx-auto  px-5 pt-5  dark:bg-black">
                <div className="mb-2 text-[14px] font-[600] dark:text-dark-light">Expense Amount</div>
                <div className="mb-2 flex items-center gap-[14px] text-[14px] font-semibold text-primary">
                    {currency} {expense_total_amount}
                    <div className=" text-xs font-[300] text-[#837E86] dark:text-dark-light">on {date}</div>
                </div>

                <div className="mb-[14px] text-[14px] font-[300] uppercase tracking-wider text-[#837E86] dark:text-dark-light">{status}</div>

                <button className="btn  mb-5 text-[12px] font-[400] shadow-none dark:text-dark-light">{type?.toUpperCase()}</button>

                <div className="mb-6 flex gap-1">
                    <div className=" text-sm text-[#837E86] t">Paid Through</div>
                    <div className=" text-sm dark:text-dark-light">{paid_through_account}</div>
                </div>

                <div className="">
                    {expense?.distance > 0 ? (
                        <div className="my-10">
                            <div className="mb-1 text-sm ">Distance</div>
                            <div className="mb-4 text-sm ">
                                {expense?.distance} Miles
                                <p className="text-xs ">
                                    Rate per miles = {currency}
                                    {expense?.mileage_rate}
                                </p>
                            </div>
                        </div>
                    ) : null}
                </div>

                <div className="mb-2 mt-2 text-xs dark:text-dark-light">*Amounts are Tax Exclusive</div>

                <div style={{ scrollbarWidth: 'thin' }} className="overflow-x-auto">
                    <div className="min-w-[450px] border-t dark:border-t-dark">
                        <div className="flex justify-between bg-[#E0E6ED]/30 p-3 text-sm font-[700] dark:text-dark-light dark:bg-dark">
                            <span>Expense Account</span>
                            <span>Amount</span>
                        </div>

                        {expense?.expense_lists?.map((obj) => {
                            return (
                                <>
                                    <div className="border-t p-3 py-4">
                                        <div className="flex justify-between">
                                            <span className="dark:text-dark-light">{obj?.chart_of_account?.account_name}</span>
                                            <span className="dark:text-dark-light">
                                                {currency} {obj?.amount}
                                            </span>
                                        </div>
                                        <div className="mt-[10px] flex justify-end text-xs text-[#888EA8] dark:text-dark-light">
                                            {obj?.tax ? `${obj?.tax?.name} - ${currency} ${(obj?.amount / 100) * obj?.tax?.value}` : ''}
                                        </div>
                                    </div>
                                </>
                            );
                        })}

                        <div className="flex justify-between border-t-2 border-gray-300 dark:text-dark-light bg-[#E0E6ED]/30 dark:bg-dark p-3 py-3  ">
                            <span className='text-[14px] font-[500]'>Expense Total</span>
                            <span className='text-[14px] font-[500]'>
                                {currency} {expense_total_amount}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Single_expense_template;
