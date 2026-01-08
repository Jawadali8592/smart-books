import React from 'react';
import All_chart_of_account_header from './header/All_chart_of_account_header';
import ListChartOfAccountsTable from './table/ListChartOfAccountsTable';
import { get_chart_of_accounts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import Resource_not_found from '../../global/msg_components/Resource_not_found';
import ChartofAccountMain from './table/ChartofAccountMain';

const All_chart_of_accounts_main = async () => {
    let chartofaccounts = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_chart_of_accounts_api_path}`);
        chartofaccounts = data?.payload?.chartofaccounts;
        // console.log(expenses);
    } catch (error) {
        console.log(error.message);
    }
    // console.log()
    if (!chartofaccounts) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    // console.log(chartofaccounts)

    return (
        <div className="mx-6">
            <h2 className="my-6 text-[14px] font-semibold">
                <span className="text-primary">SmartHub</span> . Manual Journal
            </h2>
            <div className=" h-screen rounded-[6px] bg-white shadow-sm dark:bg-black">
                <ChartofAccountMain chartofaccounts={chartofaccounts} />
            </div>
        </div>
    );
};

export default All_chart_of_accounts_main;
