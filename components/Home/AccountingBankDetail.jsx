import React from 'react'
import { AccountingBalances, BankHouseIcon, DownBorderedArrow } from '../../books-utilities/components/global/SVGS/AllSvgs'

export default function AccountingBankDetail() {
    return (
        <div>
            <h4 className='text-[#101828] text-[16px] font-[700]'>
                Accounting and bank details
            </h4>
            <div className='grid sm:grid-cols-2 grid-cols-1 gap-[18px] md:gap-[24px] mt-[21px]'>
                <div className='text-[18px] flex flex-col gap-[74px] rounded-[8px] p-[16px] border-low'>
                    <div className='flex font-[700] text-[#403A44] text-[16px] sm:text-[18px] items-center gap-[8px]'>
                        <span>
                            {AccountingBalances}
                        </span>
                        <span>
                            Accounting balances
                        </span>
                    </div>
                    <div>
                        <b className='text-[#131213] text-[18px] font-[700] -tracking-[0.48px] sm:text-[32px]'>
                            £7’290.921
                        </b>
                    </div>
                </div>
                <div className='text-[18px] flex flex-col gap-[74px] rounded-[8px] p-[16px] border-low'>
                    <div className='flex font-[700] text-[#403A44] text-[16px] sm:text-[18px] items-center gap-[8px]'>
                        <span>
                            {BankHouseIcon}
                        </span>
                        <span>
                            Bank accounts
                        </span>
                    </div>
                    <div className='border-low p-[10px] rounded-[7px] flex justify-between items-center'>
                        <span className='text-[rgba(37,37,37,0.64)] text-[12px] font-[700]'>
                            View all accounts
                        </span>
                        <span>
                            {DownBorderedArrow}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}
