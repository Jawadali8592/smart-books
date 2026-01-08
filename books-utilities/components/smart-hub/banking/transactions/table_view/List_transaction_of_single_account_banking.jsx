"use client"
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import React from 'react'

const List_transaction_of_single_account_banking = ({ account_transactions }) => {
    const HeadRowData = [
        { accessor: 'date', title: 'DATE', sortable: true },
        { accessor: 'account', title: 'ACCOUNT' },
        { accessor: 'type', title: 'Transaction Type' },
        { accessor: 'debit', title: 'DEPOSIT' },
        { accessor: 'credit', title: 'WITHDRAWALS' },
        { accessor: 'totalamount', title: 'AMOUNT' },
    ];
    const list = account_transactions.transactions;

    if (list.length == 0) {
        return <No_user_listings_component msg={'No Transactions of accounts yet'} />;
    }
    const table_list = list?.map((obj) => {
        if (obj.is_credit) {
            obj.credit = <span className="">{obj.amount}</span>;
            obj.totalamount = <span className="">{obj.amount} Dr</span>;
        } else {
            obj.debit = <span className="">{obj.amount}</span>;
            obj.totalamount = <span className="">{obj.amount} Cr</span>;
        }
        obj.type = obj.transaction.transaction_type || '';
        obj.account = obj.chart_of_account.account_name || '';
        obj.date = convert_date(obj?.createdAt);
        return obj;
    });
    async function onRowClick_fn(obj, index) {
        // if (obj?.id) {
        // const path = main_url + expenses_path + `/${obj.id}`;
        // start_routing(path, 'push');
        // }
    }

    return (
        <div>
            <div className="w-full border-slate-300">
                <Global_listing_table HeadRowData={HeadRowData} rowData={table_list} initial_sort_by={'date'} onRowClick_fn={onRowClick_fn} />
            </div>
        </div>
    );
};

export default List_transaction_of_single_account_banking