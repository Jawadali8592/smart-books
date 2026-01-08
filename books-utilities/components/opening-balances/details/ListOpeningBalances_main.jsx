'use client';
import React, { useState } from 'react';

const ListOpeningBalances_main = ({ payload }) => {
    function groupTransactionsWithMainAccountName(transactions) {
        const grouped = transactions.reduce((result, transaction) => {
            const mainAccountName = transaction.chart_of_account.main_account.name;

            // Find an existing group for this main account
            let group = result.find((item) => item.main_account_name === mainAccountName);

            if (!group) {
                // If group doesn't exist, create a new one
                group = { main_account_name: mainAccountName, transactions: [] };
                result.push(group);
            }

            // Add the transaction to the group
            group.transactions.push(transaction);

            return result;
        }, []);

        return grouped;
    }
    const opening_balances = groupTransactionsWithMainAccountName(payload.transaction_details);

    let totalCredit = 0;
    let totalDedit = 0;

    const set = opening_balances?.map((mainobj) => {
        mainobj.transactions?.map((obj) => {
            if (obj.is_credit) {
                totalCredit += obj.amount;
            } else {
                totalDedit += obj.amount;
            }
        });
    });

    // console.log(opening_balances);

    return (
        <>
            <div className=" w-full rounded-md  py-5  ">
                {/* Header Section */}
                <div className="mb-4 flex items-center justify-between  pb-4">
                    <span className="text-[14px] font-bold">ACCOUNTS</span>
                    <div className="flex space-x-20">
                        <span className=" font-bold">DEBIT </span>
                        <span className=" font-bold">CREDIT</span>
                    </div>
                </div>

                {opening_balances?.map((obj) => {
                    return (
                        <>
                            <div className="mb-6 border-t pt-2">
                                <h3 className=" text-md mb-3 flex items-center font-semibold">{obj?.main_account_name || ''}</h3>
                                {obj?.transactions?.map((innerobj) => {
                                    const is_credit = innerobj?.is_credit;
                                    return (
                                        <>
                                            <div className="px-3 py-1">
                                                <div className="flex justify-between border-gray-200 pb-2">
                                                    <span className="text-gray-600">{innerobj?.chart_of_account.account_name}</span>
                                                    <div className="flex space-x-40">
                                                        <span className="text-gray-600">{!is_credit ? innerobj?.amount : ''}</span>
                                                        <span className="text-gray-900">{is_credit ? innerobj?.amount : ''}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    );
                                })}
                            </div>
                        </>
                    );
                })}

                {/* Asset Section */}

                {/* Total Section */}
                <div className="mt-6 border-t border-gray-300 pt-4">
                    <div className="flex justify-between text-[14px] font-bold">
                        <span>TOTAL :</span>
                        <div className="flex space-x-20">
                            <span>{totalDedit || 0}</span>
                            <span>{totalCredit || 0}</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ListOpeningBalances_main;
