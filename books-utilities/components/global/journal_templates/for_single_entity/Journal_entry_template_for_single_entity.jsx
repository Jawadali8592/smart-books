'use client';
import current_company_hook from '@/books-utilities/context/current_company_states';
import React, { useState } from 'react';

const Journal_entry_template_for_single_entity = ({ transactions }) => {
    const { current_company } = current_company_hook();
    // console.log(transactions);

    const [basis, setBasis] = useState('accrual'); // Initial state is 'accrual'

    // Filter transactions based on the selected report_basis
    const filteredTransactions = transactions?.transaction_details.filter((transaction) => transaction.report_basis === basis || transaction.report_basis === 'both');
    return (
        <>
            <div className="container mx-auto my-2 bg-white dark:bg-black rounded-[6px] shadow-cardbox p-4  ">
                <div className="mb-2">
                    <h2 className="text-md text-[14px] font-semibold text-primary underline ">Journal</h2>
                    <p className="mt-2 text-[14px] text-light_grey dark:text-dark-light">
                        Amount is display in your base currency <span className="rounded-[3px] bg-green-700 px-1 py-[1px] text-[10px] text-white">{current_company?.base_currency}</span>
                    </p>
                </div>

                {/* Accrual and Cash Tabs */}
                <div className="mb-4 mt-2 flex items-center justify-between">
                    <div>
                        <h2 className="mb-2 text-[14px] dark:text-dark-light font-semibold">{transactions?.transaction_type.toUpperCase()}</h2>
                    </div>
                    <div className="flex">
                        <button
                            className={`mr-2 px-4 py-2 ${
                                basis === 'accrual' ? 'bg-primary text-white !outline-none' : '  -mb-[1px] block rounded p-3.5 py-2 hover:bg-primary hover:text-white ltr:mr-2 rtl:ml-2'
                            } rounded-[6px]`}
                            onClick={() => setBasis('accrual')}
                        >
                            Accrual
                        </button>
                        <button
                            className={`mr-2 px-4 py-2 ${
                                basis === 'cash' ? 'bg-primary text-white !outline-none' : '  -mb-[1px] block rounded p-3.5 py-2 hover:bg-primary hover:text-white ltr:mr-2 rtl:ml-2'
                            } rounded-[6px]`}
                            onClick={() => setBasis('cash')}
                        >
                            Cash
                        </button>
                    </div>
                </div>

                {/* Transaction Table */}
                
                
     <div className="overflow-x-auto" style={{ scrollbarWidth: 'thin' }}>
        
        
                
                
                <table className="min-w-[700px]">
                    <tbody>
                        <tr className="bg-[#E0E6ED]/30 dark:bg-dark">
                            <th className="border-b px-4 py-3 text-left text-[14px] font-bold dark:text-dark-light">Account</th>
                            <th className="border-b px-4 py-3 text-right text-[14px] font-bold dark:text-dark-light">Debit</th>
                            <th className="border-b px-4 py-3 text-right text-[14px] font-bold dark:text-dark-light">Credit</th>
                        </tr>

                        {/* Map over the filtered transactions */}
                        {filteredTransactions?.length > 0 &&
                            filteredTransactions?.map((transaction) => (
                                <tr className="" key={transaction.id}>
                                    <td className="border-b dark:border-b-dark px-4 py-2 text-[14px] dark:text-dark-light">{transaction.chart_of_account.account_name}</td>
                                    <td className="border-b dark:border-b-dark px-4 py-2 text-right text-[14px] dark:text-dark-light">{!transaction.is_credit ? transaction.amount.toFixed(2) : '0.00'}</td>
                                    <td className="border-b dark:border-b-dark px-4 py-2 text-right text-[14px] dark:text-dark-light">{transaction.is_credit ? transaction.amount.toFixed(2) : '0.00'}</td>
                                </tr>
                            ))}

                        <tr className="">
                            <td className="px-4 py-2 font-bold dark:text-dark-light"></td>
                            <td className="px-4 py-2 text-right font-bold dark:text-dark-light">
                                {/* Total Debit */}
                                {filteredTransactions
                                    ?.filter((transaction) => !transaction.is_credit)
                                    .reduce((acc, transaction) => acc + transaction.amount, 0)
                                    .toFixed(2)}
                            </td>
                            <td className="px-4 py-2 text-right font-bold dark:text-dark-light">
                                {/* Total Credit */}
                                {filteredTransactions
                                    ?.filter((transaction) => transaction.is_credit)
                                    .reduce((acc, transaction) => acc + transaction.amount, 0)
                                    .toFixed(2)}
                            </td>
                        </tr>
                    </tbody>
                </table>


 </div> 

            </div>
        </>
    );
};

export default Journal_entry_template_for_single_entity;
