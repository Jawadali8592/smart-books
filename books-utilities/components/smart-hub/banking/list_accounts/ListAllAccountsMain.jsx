import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { account_transactions_page_path } from '@/books-utilities/links/ALL_links';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_chart_of_accounts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import IconMultipleForwardRight from '@/components/icon/icon-multiple-forward-right';
import IconBankSvg from '@/components/icon/IconBankSvg';
import React from 'react';

const ListAllAccountsMain = async () => {
    let chartofaccounts = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_chart_of_accounts_api_path}?account_type=3,4`);
        chartofaccounts = data?.payload?.chartofaccounts;
        // console.log(expenses);
    } catch (error) {
        console.log(error.message);
    }
    // console.log(chartofaccounts)
    if (!chartofaccounts) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }
    return (
        <>
            <div className="panel h-full w-full mt-5">
                <div className="mb-5 flex items-center justify-between">
                    <h5 className="text-[14px] font-semibold dark:text-white-light">Active Accounts</h5>
                </div>
                <div className="table-responsive overflow-x-auto">
                    <table className='min-w-[800px] w-full'>
                        <thead>
                            <tr className="border-b-0 dark:text-dark-light">
                                <th className="ltr:rounded-l-md rtl:rounded-r-md">Account Details</th>
                                <th>Uncategorised</th>
                                <th>Amount in Bank </th>
                                <th>Amount in Samrt Books</th>
                                <th className="ltr:rounded-r-md rtl:rounded-l-md"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {chartofaccounts.length > 0 &&
                                chartofaccounts.map((account) => {
                                    return (
                                        <>
                                            <tr className="group text-white-dark hover:text-black dark:hover:text-white-light/90">
                                                <td className="min-w-[150px] text-black dark:text-white">
                                                    <div className="flex">
                                                        <div className="ltr:mr-3 rtl:ml-3">
                                                            <IconBankSvg className="h-8 w-8 " />
                                                        </div>
                                                        <DynamicLinkCover link={`banking/transactions/${account?.id || ''}`}>
                                                            <p className="cursor-pointer whitespace-nowrap font-semibold ">{account?.account_name || ''}</p>
                                                        </DynamicLinkCover>
                                                    </div>
                                                </td>
                                                <td></td>
                                                <td></td>
                                                <td></td>
                                                <td>
                                                    <button type="button" className="flex items-center text-danger">
                                                        <IconMultipleForwardRight className="ltr:mr-1 rtl:ml-1 rtl:rotate-180" />
                                                        Direct
                                                    </button>
                                                </td>
                                            </tr>
                                        </>
                                    );
                                })}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ListAllAccountsMain;
