import React from 'react';
import List_transactions_of_single_account from './table_view/List_transactions_of_single_account';
import Account_info from './table_view/Account_info';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { account_transactions_details_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import PROFITLOSSHEADER from '@/insightsutils/PROFITLOSSHEADER';
import BUSSINESSOVERVIEW from '@/insightsutils/BUSSINESSOVERVIEW';
import BASICACCURALSECTION from '@/insightsutils/BASICACCURALSECTION';
import FILTER from '@/insightsutils/FILTER';

import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';

const ListAccount_transactions_main = async ({ params, searchParams }) => {
    let account_id = params['account-id'];
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }

    let account_transactions = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${account_transactions_details_api_path}${account_id ? `/${account_id}` : ''}`, queryParams);
        account_transactions = data?.payload;
        // console.log(expenses);
    } catch (error) {
        console.log(error.message);
    }
    if (!account_transactions) {
        return <Resource_not_found />;
    }
    const AccountName = account_transactions?.account_name || '';
    return (
        <div>
            <div className="p-2 px-6 pt-5">
                <BUSSINESSOVERVIEW text="Account Transactions" />

                <div className="border-b dark:border-dark">
                    <BASICACCURALSECTION />
                </div>
                <PDFWrapper pdfName="MyComponent.pdf">
                    {/* <FILTER /> */}
                    <div className="mt-2">
                        <Account_info AccountName={AccountName} />
                    </div>

                    <List_transactions_of_single_account account_transactions={account_transactions} />
                </PDFWrapper>
            </div>
        </div>
    );
};

export default ListAccount_transactions_main;
