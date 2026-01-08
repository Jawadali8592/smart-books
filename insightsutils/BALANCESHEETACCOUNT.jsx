'use client';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { chart_of_accounts_page_path, profit_loss_reports_path } from '@/books-utilities/links/ALL_links';
import React from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import BaseCurrencyOfOrg from '@/components/global/organization/BaseCurrencyOfOrg';
import { useSelector } from 'react-redux';

export default function BALANCESHEETACCOUNT({ report, searchParams = '' }) {
      const accountsWithNonZeroValues = useSelector((state) => state.themeConfig.accountsWithNonZeroValues);
      const greaterThanZero = accountsWithNonZeroValues;
    // console.log(report);
    // const pathname = usePathname();
    // const searchparams = useSearchParams();

    const balance_sheet_data = [
        {
            category: 'Assets',
            items: report?.assets?.assets_list.filter((item) => (greaterThanZero ? !!item.total : item)),
            sum: { title: 'Total for Assets', total: report?.assets?.total },
        },
        {
            category: 'Liability and Equity',
            items: report?.liability_and_equity?.liability_and_equity_list_with_pl_statement.filter((item) => (greaterThanZero ? !!item.total : item)),
            sum: { title: 'Total for Liability and Equity', total: report?.liability_and_equity?.total },
        },
    ];

    // console.log(searchParams);
    const chartOfAccountsPagePath = (obj) => {
        if (obj?.account_name.toLowerCase() == 'net income' && !obj.id) {
            return `${profit_loss_reports_path}${searchParams ? `?${searchParams}` : ''}`;
        } else {
            return `${chart_of_accounts_page_path}/${obj.id}${searchParams ? `?${searchParams}` : ''}`;
        }
    };

    return (
        <div className=" max-w-full  p-6 text-[14px] font-semibold">
            <div className="flex justify-between bg-[#E0E6ED] p-2 px-3  pr-6 text-[#0E1726] dark:bg-dark dark:text-dark-light ">
                <span>Account</span>
                <span>Total</span>
            </div>

            {balance_sheet_data.map((section, index) => (
                <div key={index} className={`border-b border-slate-200 py-4 pl-4 ${index === 0 || index === balance_sheet_data?.length - 2 ? '' : ''}`}>
                    {section.category && <h3 className="mb-2 text-[14px] font-semibold dark:text-dark-light">{section.category}</h3>}

                    {section?.items?.map((item, itemIndex) => (
                        <DynamicLinkCover key={itemIndex} className={'cursor-pointer'} applybaseurl={true} link={`${chartOfAccountsPagePath(item)}`}>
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

            {/* <div className='p-4'> */}

            {/* Assets */}
            {/* <div className="mt-4 ">
      <h3 className=" ">Assets</h3>

      <div className="pl-4 mt-4">
        <h4 className=" ">Current Assets</h4>
        <div className="pl-4 mt-4 flex justify-between  ">
          <span>Cash</span>
        </div>
        <div className="pl-6 flex justify-between  mt-4 hover:text-primary">
          <span>Petty Cash</span>
          <span>905.00</span>
        </div>
        <div className="pl-3 flex justify-between  mt-4 hover:text-primary">
          <span>Total for Cash</span>
          <span>905.00</span>
        </div>

        <div className='bg-[#E0E6ED] w-full h-[1px] mt-3'></div>

        <div className="mt-5">
          <div className="pl-4 flex justify-between ">
            <span>Bank</span>
          </div>
          <div className="pl-4 flex justify-between hover:text-primary mt-4">
            <span>Total for Bank</span>
            <span>0.00</span>
          </div>
        </div>

        <div className='bg-[#E0E6ED] w-full h-[1px] mt-3'></div>

        <div className="mt-5">
          <div className="pl-4 flex justify-between ">
            <span>Accounts Receivable</span>
          </div>
          <div className='mt-4'>Other current assets</div>
          <div className="pl-4 flex justify-between hover:text-primary mt-4">
            <span>Total for Other current assets</span>
            <span>140.00</span>
          </div>
        </div>
        <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div>
        <div className="pl-4 flex justify-between hover:text-primary  mt-5">
          <span>Total for Current Assets</span>
          <span>1,045.00</span>
        </div>
      </div>
      <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div>
      <div className="mt-4 pl-4">
        <h4 className="">Other Assets</h4>
        <div className="pl-4 flex justify-between hover:text-primary  mt-4">
          <span>Total for Other Assets</span>
          <span>0.00</span>
        </div>
      </div>

      <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div>

      <div className="mt-4 pl-4">
        <h4 className="">Fixed Assets</h4>
        <div className="pl-4 flex justify-between hover:text-primary  mt-4">
          <span>Total for Fixed Assets</span>
          <span>0.00</span>
        </div>
      </div>
      <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div>
      <div className="flex justify-between  mt-4  pt-2">
        <span>Total for Assets</span>
        <span>1,045.00</span>
      </div>
    </div>
    <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div> */}
            {/* Liabilities & Equities */}
            {/* <div className="mt-6">
      <h3 className=" ">Liabilities & Equities</h3>

      <div className="pl-4 mt-4">
        <h4 className="">Liabilities</h4>

        <div className="pl-4 mt-4">
          <h5 className="">Current Liabilities</h5>
          <div className="pl-4 flex justify-between hover:text-primary  mt-4 ">
            <span>Unearned Revenue</span>
            <span>985.00</span>
          </div>
          <div className="pl-4 flex justify-between hover:text-primary  mt-4">
            <span>Total for Current Liabilities</span>
            <span>985.00</span>
          </div>
        </div>
        <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div>
        <div className="mt-4">
          <h5 className="pl-4 ">Long Term Liabilities</h5>
          <div className="pl-4 flex justify-between hover:text-primary  mt-4">
            <span>Total for Long Term Liabilities</span>
            <span>0.00</span>
          </div>
        </div>
        <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div>
        <div className="mt-2">
          <h5 className="pl-4 ">Other Liabilities</h5>
          <div className="pl-4 flex justify-between hover:text-primary  mt-4">
            <span>Total for Other Liabilities</span>
            <span>0.00</span>
          </div>
        </div>
      </div>
      <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div>
      <div className="pl-4 mt-4">
        <h4 className="">Equities</h4>
        <div className="pl-4 flex justify-between mt-4 hover:text-primary">
          <span>Current Year Earnings</span>
          <span>60.00</span>
        </div>
        <div className="pl-25 flex justify-between font-semibold  mt-4">
          <span>Total for Equities</span>
          <span>60.00</span>
        </div>
      </div>
      <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div>
      <div className="flex justify-between  mt-4 hover:text-primary pt-2">
        <span>Total for Liabilities & Equities</span>
        <span>1,045.00</span>
      </div>
    </div>
    <div className='bg-[#E0E6ED] w-full h-[1px] mt-5'></div> */}

            {/* </div> */}
            <div className="mt-6 dark:text-dark-light">**Amount is displayed in your base currency <BaseCurrencyOfOrg className='font-semibold' /></div>
        </div>
    );
}
