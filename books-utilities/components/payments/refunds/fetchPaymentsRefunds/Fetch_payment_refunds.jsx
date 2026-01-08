'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import current_company_hook from '@/books-utilities/context/current_company_states';
import main_url_hook from '@/books-utilities/context/main_url_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { paymentrefunds_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getSinglePayments_refunds_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { Loader } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import DeleteSingleRefund from '../delete/DeleteSingleRefund';

const Fetch_payment_refunds = ({ filterbypayment }) => {
    const { current_company } = current_company_hook();
    let paymentId = filterbypayment?.id;
    const { main_url } = main_url_hook();
    const HeadRowData = [
        { accessor: 'refund_date', title: 'Date', sortable: true },
        { accessor: 'refund_mode', title: 'Mode' },
        { accessor: 'amount_with_currency', title: 'Amount' },
        { accessor: 'action', title: 'Actions', sortable: false, textAlignment: 'center' },
    ];

    const { isPending, isError, data, refetch } = useQuery({
        queryKey: [getSinglePayments_refunds_rq_key, paymentId],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${paymentrefunds_base_api_path}/${paymentId}`);
            return data;
        },
        staleTime: 5 * 1000, // 5 minutes
        // cacheTime: 5 * 1000, // 5 minutes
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
    if (isError) {
        console.log(isError);
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    // console.log(data);

    let list = data?.payload?.AllRefunds || [];

    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(current_company?.base_currency);
        obj.amount_with_currency = `${currency} ${obj?.amount}`;
        obj.refund_date = convert_date(obj?.date);
        obj.action = (
            <>
                <div className="mx-auto flex w-max items-center gap-4">
                    {/* <DynamicLinkCover link={main_url + record_payments_path + `/${obj?.id}/edit`} className="flex hover:text-info">
                        <IconEdit className="h-4.5 w-4.5" />
                    </DynamicLinkCover> */}

                    <div>
                        <DeleteSingleRefund refundInfo={obj} />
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
        <div>
            <>
                {table_list && table_list?.length > 0 ? (
                    <>
                        <Global_listing_table HeadRowData={HeadRowData} rowData={table_list} initial_sort_by={'refund_date'} onRowClick_fn={onRowClick_fn} hideSelectCheckbox={true} />
                    </>
                ) : null}
            </>
        </div>
    );
};

export default Fetch_payment_refunds;
