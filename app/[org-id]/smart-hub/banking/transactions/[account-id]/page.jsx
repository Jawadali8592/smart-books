import List_transactions_of_single_account from '@/books-utilities/components/chart_of_accounts/Account_details/account_transaction_details/table_view/List_transactions_of_single_account';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import ListAccountsTransactions_main_banking from '@/books-utilities/components/smart-hub/banking/transactions/ListAccountsTransactions_main_banking';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { account_transactions_details_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';

const page = async ({ params, searchParams }) => {
    // console.log(account_transactions);
    return (
        <>
            <div className='p-3'>
                <ListAccountsTransactions_main_banking params={params} searchParams={searchParams} />
            </div>
        </>
    );
};

export default page;
