import ListAccount_transactions_main from '@/books-utilities/components/chart_of_accounts/Account_details/account_transaction_details/ListAccount_transactions_main';
import React from 'react';

const page = ({ params, searchParams }) => {
    return (
        <div>
            <ListAccount_transactions_main params={params} searchParams={searchParams} />
        </div>
    );
};

export default page;
