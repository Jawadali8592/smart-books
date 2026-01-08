'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { DataTable } from 'mantine-datatable';
import { memo, useEffect, useState } from 'react';
import PlusIconContacts from '../svgs/PlusIconContacts';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_invoices_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useQuery } from '@tanstack/react-query';
import { getInvoicesOfContact_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { get_invoice_status_html } from '@/books-utilities/utils/helper_functions/html_elements_return_functions/return_html_elements';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';

export const filter = (
    <svg height="14" width="15" fill="none" viewBox="0 0 15 14" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M11.5834 1.75H3.41675C2.59191 1.75 2.1795 1.75 1.92341 1.99033C1.66733 2.23067 1.66675 2.618 1.66675 3.39208V3.79458C1.66675 4.3995 1.66675 4.70225 1.81841 4.95308C1.97008 5.20392 2.246 5.36025 2.79958 5.67175L4.49883 6.62842C4.86983 6.83725 5.05592 6.94167 5.18892 7.05717C5.46542 7.29692 5.63575 7.57925 5.71275 7.92633C5.75008 8.092 5.75008 8.28683 5.75008 8.67592V10.2334C5.75008 10.7637 5.75008 11.0291 5.89708 11.2356C6.04408 11.4427 6.30541 11.5448 6.82691 11.7489C7.923 12.1771 8.47075 12.3912 8.86042 12.1473C9.25008 11.9035 9.25008 11.347 9.25008 10.2328V8.67533C9.25008 8.28683 9.25008 8.092 9.28742 7.92575C9.36067 7.58576 9.54521 7.27991 9.81183 7.05658C9.94425 6.94167 10.1303 6.83725 10.5013 6.62783L12.2006 5.67117C12.7536 5.36025 13.0307 5.2045 13.1817 4.95367C13.3334 4.70283 13.3334 4.3995 13.3334 3.794V3.3915C13.3334 2.618 13.3334 2.23067 13.0767 1.99033C12.8212 1.75 12.4088 1.75 11.5834 1.75Z"
            stroke="#888EA8"
        />
    </svg>
);

const InvoicesTable = ({ contactId }) => {
    let contact_Id = contactId;

    const HeadRowData = [
        { accessor: 'invoice_date', title: 'DATE', sortable: true },
        { accessor: 'inv_ID', title: 'INVOICE#' },
        { accessor: 'customer_name', title: 'CUSTOMER NAME', sortable: true },
        { accessor: 'status', title: 'STATUS' },
        { accessor: 'due_date', title: 'DUE DATE' },
        { accessor: 'invoice_amount_with_currency', title: 'AMOUNT' },
        { accessor: 'invoice_balance_with_currency', title: 'BALANCE' },
    ];
    // const [isPending, setIsPending] = useState(false);
    // const [data, setData] = useState(null);
    // const [error, setError] = useState(null);

    const { isPending, error, data, refetch } = useQuery({
        queryKey: [getInvoicesOfContact_rq_key, contact_Id],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_invoices_api_path}`, {
                fields: 'basic',
                customer_id: contact_Id,
            });
            return data;
        },
        enabled: !!contact_Id, // Only fetch if customerId is available
        staleTime: 0,
        cacheTime: 0,
        refetchOnMount: true,
        refetchOnWindowFocus: true,
        retry: 2,
    });

    if (isPending) {
        return (
            <>
                <Skeleton width={800} height={160} baseColor="#e0e0e0" highlightColor="#f0f0f0" />
            </>
        );
    }

    if (error) {
        console.log(error);
        return (
            <>
                <Resource_not_found />
            </>
        );
    }
    // console.log(data);

    const list = data?.payload?.invoices_list;
    const totalCount = data?.payload?.totalCount;
    if (!list) {
        return (
            <>
                <p className="panel mx-auto text-center"> Something went wrong </p>
            </>
        );
    }
    if (list?.length == 0) {
        return (
            <>
                <p className="panel mx-auto text-center"> No Invoices...</p>
            </>
        );
    }

    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.base_currency);
        obj.invoice_amount_with_currency = `${currency} ${obj?.invoice_amount}`;
        obj.invoice_balance_with_currency = `${currency} ${obj?.invoice_balance}`;
        obj.customer_name = obj?.contact?.name;
        obj.invoice_date = convert_date(obj?.invoice_date);
        obj.due_date = convert_date(obj?.due_date);
        obj.invoice_date = convert_date(obj?.invoice_date);
        obj.status = get_invoice_status_html(obj?.status, 'bg');
        // obj.status = obj?.status;
        return obj;
    });
    function onRowClick_fn(obj, index) {
        return;
    }

    return (
        <>
            <div className="panel mt-6">
                <div className="flex w-full items-center justify-between gap-4 rounded-t-md bg-[#FAFAFA] p-2 dark:bg-black-dark-light md:px-4">
                    <div className="flex cursor-pointer items-center gap-2">
                        <p className="font-bold text-primary">Invoices</p>
                        <IconCaretDown />
                    </div>
                    {/* <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-[12px]">
                            {filter}
                            <p className="font-bold text-primary">Status: All</p>
                            <IconCaretDown className={`h-3 w-3  transition-all delay-200`} />
                        </div>
                        <div className="flex items-center gap-1 text-[12px] text-primary">
                            <PlusIconContacts />
                            <p className="font-bold ">New</p>
                        </div>
                    </div> */}
                </div>
                <div>
                    <Global_listing_table
                        hideSelectCheckbox={true}
                        HeadRowData={HeadRowData}
                        rowData={table_list}
                        initial_sort_by={'invoice_date'}
                        onRowClick_fn={onRowClick_fn}
                        totalCount={totalCount}
                    />
                </div>
            </div>
        </>
    );
};

export default memo(InvoicesTable);
