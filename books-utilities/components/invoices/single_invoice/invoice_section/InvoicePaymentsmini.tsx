'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { cred, rec, write } from '@/books-utilities/components/global/SVGS/AllSvgs';
import PaymentRefundModal from '@/books-utilities/components/payments/refunds/addrefund/PaymentRefundModal';
import DeleteSinglePayment from '@/books-utilities/components/payments/record_payments/main/single_payment/dropdown_one/delete_payment/DeleteSinglePayment';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { record_payments_path } from '@/books-utilities/links/ALL_links';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { get_childpayments_api_path, get_recordpayments_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getPaymentsOfSingleInvoice_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import IconEdit from '@/components/icon/icon-edit';
import IconEye from '@/components/icon/icon-eye';
import IconPlus from '@/components/icon/icon-plus';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { Loader } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { sortBy } from 'lodash';
import { DataTableSortStatus, DataTable } from 'mantine-datatable';
import Link from 'next/link';
import React, { useEffect, useMemo, useState } from 'react';

const InvoicePaymentsmini = ({ filterbyinvoice }) => {
    let invoiceId = filterbyinvoice?.id;
    const { main_url } = main_url_hook();
    const HeadRowData = [
        { accessor: 'payment_date', title: 'Date', sortable: true },
        { accessor: 'payment_no', title: 'Payment #' },
        { accessor: 'payment_mode', title: 'Mode' },
        { accessor: 'amount_with_currency', title: 'Amount' },
        { accessor: 'action', title: 'Actions', sortable: false, textAlignment: 'center' },
    ];

    const { isPending, error, data, refetch } = useQuery({
        queryKey: [getPaymentsOfSingleInvoice_rq_key, invoiceId],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_childpayments_api_path}`, { invoice_id: invoiceId });
            return data;
        },
        staleTime: 5 * 1000, // 5 minutes
        // cacheTime: 5 * 60 * 1000, // 15 minutes
        retry: 2, // Retry twice on failure
        refetchOnWindowFocus: false, // Prevent auto-refetch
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

    // console.log(data?.payload);

    let list = data?.payload?.payments || [];

    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.currency);
        obj.amount_with_currency = `${currency} ${obj?.amount}`;
        obj.payment_date = convert_date(obj?.parent_payment?.payment_date);
        obj.payment_no = obj?.parent_payment?.payment_no;
        obj.payment_mode = obj?.parent_payment?.payment_mode;
        obj.action = (
            <>
                {' '}
                <div className="mx-auto flex w-max items-center gap-4">
                    <div>
                        <PaymentRefundModal paymentInfo={{ ...obj, invoiceData: filterbyinvoice }} />
                    </div>

                    <DynamicLinkCover link={main_url + record_payments_path + `/${obj?.parent_id}/edit`} className="flex hover:text-info">
                        <IconEdit className="h-4.5 w-4.5" />
                    </DynamicLinkCover>

                    <div>
                        <DeleteSinglePayment paymentInfo={obj} />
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
                    <h2 className="p-5 text-lg font-semibold">Payments Recieved</h2>
                    <Global_listing_table
                        HeadRowData={HeadRowData}
                        rowData={table_list}
                        initial_sort_by={'payment_date'}
                        onRowClick_fn={onRowClick_fn}
                        hideSelectCheckbox={true}
                        ApplyPagination={null}
                        totalCount={0}
                    />
                </div>
                </>
            ) : null}
        </>
    );
};

export default InvoicePaymentsmini;
