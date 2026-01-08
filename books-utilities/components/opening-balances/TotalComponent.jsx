import React from 'react';

export default function TotalComponent({ total_data }) {
    const opening_balance_amount = total_data.OpeningBalanceAdjustments?.amount || 0;
    const opening_balance_type = total_data.OpeningBalanceAdjustments?.is_credit;
    const totalCredit = total_data.total_credit || 0
    const totalDedit = total_data.total_debit || 0
    
    
    return (
        <div>
            <div className="rounded-md bg-white dark:text-dark-light  p-3 shadow-md dark:bg-black md:gap-4 md:p-5 lg:p-8 xl:p-10">
                <div className="border-b dark:border-b-dark pb-6">
                    <div className="w-full max-w-[550px]">
                        <div className="grid grid-cols-7 items-end gap-3 ">
                            <h3 className="col-span-5 text-[18px] font-bold">Total</h3>
                            <h3 className="text-[18px] font-bold ">{totalDedit}</h3>
                            <h3 className="text-[18px] font-bold ">{totalCredit}</h3>
                            <p className="col-span-5 mt-4 font-semibold">
                                Opening Balance Adjustments <br />
                                This account will hold the difference in credit and debit.
                            </p>
                            <p className="text-[18px]">{!opening_balance_type ? opening_balance_amount : ''}</p>
                            <p className="text-[18px]">{opening_balance_type ? opening_balance_amount : ''}</p>
                        </div>
                    </div>
                </div>
                <div className="mt-10 w-full max-w-[550px]">
                    <div className="grid grid-cols-7 items-start gap-3">
                        <p className="col-span-5  font-semibold">
                            TOTAL AMOUNT <br />
                            Includes Opening Balance Adjustment account
                        </p>
                        <p className="text-[18px] font-bold">{(totalCredit > totalDedit) ? totalDedit + opening_balance_amount : totalDedit }</p>
                        <p className="text-[18px] font-bold">{(totalDedit > totalCredit) ? totalCredit + opening_balance_amount : totalCredit }</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
