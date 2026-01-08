import ListAccount_transactions_main from '@/books-utilities/components/chart_of_accounts/Account_details/account_transaction_details/ListAccount_transactions_main';
import List_transactions_of_single_account from '@/books-utilities/components/chart_of_accounts/Account_details/account_transaction_details/table_view/List_transactions_of_single_account';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { account_transactions_details_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';
import List_transaction_of_single_account_banking from './table_view/List_transaction_of_single_account_banking';
import Transactions_page_header_banking from './header/Transactions_page_header_banking';
import BooksSvg from '@/components/icon/BooksSvg';

const ListAccountsTransactions_main_banking = async ({ params, searchParams }) => {
    let account_id = params['account-id'];
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }

    let account_transactions = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${account_transactions_details_api_path}${account_id ? `/${account_id}` : ''}`, queryParams);
        account_transactions = data?.payload;
    } catch (error) {
        console.log(error.message);
    }
    // console.log(account_transactions)
    if (!account_transactions) {
        return <Resource_not_found />;
    }
    return (
        <div className='mx-4'>
            <Transactions_page_header_banking account_info={account_transactions} />
           
            <List_transaction_of_single_account_banking account_transactions={account_transactions} />
        </div>
    );
};

export default ListAccountsTransactions_main_banking;
