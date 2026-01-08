'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { all_expenses_api_path, get_credit_notes_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getCreditNotesOfContact_rq_key, getExpensesOfContact_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import PlusIconContacts from '../svgs/PlusIconContacts';

const ExpensesOfContacts = ({ contactId }) => {
    let contact_Id = contactId;
    const [open, setOpen] = useState(false);
    const HeadRowData = [
        { accessor: 'date', title: 'DATE', sortable: true },
        { accessor: 'type', title: 'EXPENSE ACCOUNT' },
        { accessor: 'customer_name', title: 'CUSTOMER NAME', sortable: true },
        { accessor: 'paid_through', title: 'PAID THROUGH' },
        { accessor: 'status', title: 'STATUS' },
        { accessor: 'total_amount_with_currency', title: 'AMOUNT' },
    ];

    const { isPending, error, data, refetch } = useQuery({
        queryKey: [getExpensesOfContact_rq_key, contact_Id],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${all_expenses_api_path}`, { customer_id: contact_Id });
            return data;
        },
        enabled: contact_Id && open, // Only fetch if customerId is available
        staleTime: 0,
        cacheTime: 0,
        refetchOnMount: true,
        refetchOnWindowFocus: true,
        retry: 2,
    });

    const list = data?.payload?.expenses;
    const totalCount = data?.payload?.totalCount;

    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.currency);
        obj.total_amount_with_currency = `${currency} ${obj?.total_amount}`;
        obj.customer_name = obj?.customer?.name;
        obj.type = obj?.type;
        obj.paid_through = obj?.chart_of_account?.account_name;
        // obj.status = obj?.is_billable ? 'BILLABLE' : 'NON-BILLABLE';
        obj.status = obj?.status.toUpperCase();
        obj.date = convert_date(obj?.date);

        // obj.status = obj?.status;
        return obj;
    });

    function onRowClick_fn(obj, index) {
        return;
    }

    function datajsx() {
        if (isPending) {
            return (
                <>
                    <Skeleton width={800} height={160} baseColor="#e0e0e0" highlightColor="#f0f0f0" />
                </>
            );
        } else if (error) {
            return (
                <>
                    <Resource_not_found />
                </>
            );
        } else if (!list) {
            return (
                <>
                    <p className="panel mx-auto text-center"> Something went wrong </p>
                </>
            );
        }  else {
            return (
                <>
                    <Global_listing_table hideSelectCheckbox={true} HeadRowData={HeadRowData} rowData={table_list} initial_sort_by={'date'} onRowClick_fn={onRowClick_fn} totalCount={totalCount} />
                </>
            );
        }
    }

    return (
        <>
            <div className="panel mt-6">
                <div
                   onClick={() => {
                                setOpen(true);
                            }}
                className="flex w-full items-center justify-between gap-4 rounded-t-md bg-[#FAFAFA] p-2 dark:bg-black-dark-light md:px-4">
                    <div className="flex cursor-pointer items-center gap-2">
                        <p
                         
                            className="font-bold text-primary"
                        >
                            Expenses
                        </p>
                        <IconCaretDown className={`rotate-[${!open ? -90 : 0}deg]`} />
                    </div>
                    {/* <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-[12px]">
                            <p className="font-bold text-primary">Status: All</p>
                            <IconCaretDown className={`h-3 w-3  transition-all delay-200`} />
                        </div>
                        <div className="flex items-center gap-1 text-[12px] text-primary">
                            <PlusIconContacts />
                            <p className="font-bold ">New</p>
                        </div>
                    </div> */}
                </div>
                <div>{open && <>{datajsx()}</>}</div>
            </div>
        </>
    );
};

export default ExpensesOfContacts;
