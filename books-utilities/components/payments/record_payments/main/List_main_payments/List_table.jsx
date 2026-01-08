'use client';
import React, { useCallback } from 'react';
import No_payments_view from './No_payments_view';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import main_url_hook from '@/books-utilities/context/main_url_states';
import Link from 'next/link';
import { record_payments_path } from '@/books-utilities/links/ALL_links';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';
import custom_router_hook from '@/books-utilities/context/custom_router';
import NoCollectPayment2 from '@/books-utilities/components/global/msg_components/NoCollectPayment2';
import Global_listing_table_sm from '@/books-utilities/components/global/global_custom_tables/Global_listing_table_sm';
import PerfectScrollbar from 'react-perfect-scrollbar';

const List_table = ({ payments, mobile_view, totalCount }) => {
    const { start_routing } = custom_router_hook();
    const router = useRouter();
    const { main_url } = main_url_hook();

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const current = new URLSearchParams(Array.from(searchParams.entries()));

    // let pay_obj = {
    //   payment_date: "2024-09-10 01:00:00+01",
    //   payment_no: "01",
    //   customer: {
    //     name: "customer 1",
    //   },
    //   invoices: {
    //     inv_ID: "inv-21",
    //   },
    //   payment_mode: "cash",
    //   amount: 80,
    // };



    const HeadRowData = [
        { accessor: 'payment_date', title: 'Date', sortable: true },
        { accessor: 'payment_no', title: 'Payment #' },
        { accessor: 'customer_name', title: 'Customer Name', sortable: true },
        { accessor: 'invoice_number', title: 'Invoice#' },
        { accessor: 'payment_mode', title: 'Mode' },
        { accessor: 'amount_with_currency', title: 'Amount' },
    ];

    const list = payments;

    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.currency);
        obj.amount_with_currency = `${currency} ${obj?.amount_recieved}`;
        // obj.invoice_number = obj?.invoice?.inv_ID;
        obj.customer_name = obj?.contact?.name;
        obj.payment_date = convert_date(obj?.payment_date);
        let relatedInvoiceArr = obj?.paymentRecords?.map((elem) => elem?.invoice?.inv_ID) || [];
        obj.invoice_number = [...new Set(relatedInvoiceArr)].join(',') || '';

        return obj;
    });

    const ApplyPagination = useCallback((obj) => {
        let { page, perPage } = obj;
        current.set('page', page);
        current.set('perPage', perPage);
        const search = current.toString();
        const query = search ? `?${search}` : '';
        let newUrl = `${pathname}${query}`;
        start_routing(newUrl, 'push');
    }, []);

    // console.log(list)

    if (payments?.length == 0) {
        return (
            <>
                {/* <No_payments_view /> */}
                {/* <No_user_listings_component msg={'No Payments yet'} /> */}
                <NoCollectPayment2 />
            </>
        );
    }

    async function onRowClick_fn(obj, index) {
        if (obj?.id) {
            const path = main_url + record_payments_path + `/${obj.id}`;
            start_routing(path, 'push');
        }
    }

    if (mobile_view) {
        return (
            <div className="h-full">
                <style jsx>{`
                    .custom-scrollbar::-webkit-scrollbar {
                        width: 6px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: #f1f1f1;
                        border-radius: 3px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: #c1c1c1;
                        border-radius: 3px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: #a8a8a8;
                    }
                `}</style>
                <div className="custom-scrollbar h-full overflow-y-auto pb-20">
                    <div className="mih-h-[700px]">
                        {table_list?.map((payment, index) => {
                            return (
                                <div className="pr-2">
                                    <Global_listing_table_sm obj={payment}>
                                        <div
                                            className="w-full"
                                            onClick={() => {
                                                onRowClick_fn(payment, index);
                                            }}
                                        >
                                            <div className="flex flex-wrap items-center justify-between pb-1">
                                                <div
                                                    className="flex items-center gap-1"
                                                    onClick={(e) => e.stopPropagation()} // Prevent div click event when checkbox is clicked
                                                >
                                                    <h2 className="text-[16px] font-bold">{payment?.customer_name || ''}</h2>
                                                </div>

                                                <div className="flex items-center gap-2 pl-7 pt-1">
                                                    <h2 className="text-[16px] font-bold">{payment?.amount_with_currency || ''}</h2>
                                                </div>
                                            </div>

                                            <div className="mt-1 flex flex-wrap items-center justify-between ">
                                                <h2 className="text-[12px]">
                                                    {payment?.payment_no || ''} | <span className="text-[#837E86]">{payment?.payment_date || ''}</span>
                                                </h2>
                                                <h2>{payment?.payment_mode}</h2>
                                            </div>
                                        </div>
                                    </Global_listing_table_sm>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full border-slate-300">
            <>
                <Global_listing_table
                    HeadRowData={HeadRowData}
                    rowData={table_list}
                    initial_sort_by={'payment_date'}
                    onRowClick_fn={onRowClick_fn}
                    totalCount={totalCount}
                    ApplyPagination={(obj) => {
                        ApplyPagination(obj);
                    }}
                />
            </>
        </div>
    );
};

export default List_table;