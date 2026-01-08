'use client';
import Delete_related_credit from '@/books-utilities/components/credit_notes/single_credit_note_view/dropdowns/related_credits/Delete_related_credit';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import main_url_hook from '@/books-utilities/context/main_url_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { credits_applied_of_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getCreditsAppliedOnInvoice_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { Loader } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';

const CreditsAppliedOnInvoice_mini = ({ filterbyinvoice }) => {
    const router = useRouter();

    let invoiceId = filterbyinvoice?.id;
    const { main_url } = main_url_hook();
    const HeadRowData = [
        { accessor: 'date', title: 'Date' },
        { accessor: 'creditnote_id', title: 'Credit Note#' },
        { accessor: 'amount_with_currency', title: 'Credits Applied' },
        { accessor: 'action', title: 'Actions', sortable: false, textAlignment: 'center' },
    ];

    const { isPending, error, data, refetch } = useQuery({
        queryKey: [getCreditsAppliedOnInvoice_rq_key, invoiceId],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${credits_applied_of_invoice_api_path}/${invoiceId ? invoiceId : ''}`);
            return data;
        },
        staleTime: 5 * 1000, // 5 minutes
        // cacheTime: 5 * 60 * 1000, // 15 minutes
        retry: 2, // Retry twice on failure
        // refetchOnWindowFocus: false, // Prevent auto-refetch
        refetchOnMount: true,
    });

    if (isPending) {
        return (
            <>
                <div className="flex items-center justify-center">
                    <Loader />
                </div>
            </>
        );
    }
    if (error) {
        console.error(error);
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    let list = data?.payload?.creditsApplied_list || [];
    // console.log(list);

    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.currency);
        obj.amount_with_currency = `${currency} ${obj?.amount}`;
        obj.creditnote_id = obj?.creditnote?.cn_ID;
        obj.date = convert_date(obj?.createdAt);
        obj.action = (
            <>
                <div className="mx-auto flex w-max items-center gap-4">
                    <div>
                        <Delete_related_credit credit={obj} />
                    </div>
                </div>
            </>
        );
        return obj;
    });

    async function onRowClick_fn(obj) {
        // console.log(obj);
    }

    // console.log(items);
    return (
        <>
            {table_list && table_list?.length > 0 ? (
                <>
                <div className='panel'>


                <h2 className="px-5 text-lg font-semibold">Credits Applied</h2>
                    <Global_listing_table HeadRowData={HeadRowData} rowData={table_list} initial_sort_by={'date'} onRowClick_fn={onRowClick_fn} hideSelectCheckbox={true} />
                </div>
                </>
            ) : null}
        </>
    );
};

export default CreditsAppliedOnInvoice_mini;
