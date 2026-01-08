'use client';
import React, { useCallback } from 'react';
// import No_payments_view from "./No_payments_view";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import main_url_hook from '@/books-utilities/context/main_url_states';
import Link from 'next/link';
import No_payments_view from '@/books-utilities/components/payments/record_payments/main/List_main_payments/No_payments_view';
import { creditnotes_path } from '@/books-utilities/links/ALL_links';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import custom_router_hook from '@/books-utilities/context/custom_router';
import NoCreditNotes2 from '@/books-utilities/components/global/msg_components/NoCreditNotes2';
import Global_listing_table_sm from '@/books-utilities/components/global/global_custom_tables/Global_listing_table_sm';
import PerfectScrollbar from 'react-perfect-scrollbar';
import CreditNotesFilters from '../Filters/CreditNotesFilters';
// import { record_payments_path } from "@/components/links/ALL_links";

const List_credit_notes = ({ credit_notes_all, mobile_view, totalCount }) => {
    const { start_routing } = custom_router_hook();
    const searchParams = useSearchParams();
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    // tables heading
    const HeadRowData = [
        { accessor: 'createdAt', title: 'Date', sortable: true },
        { accessor: 'customer_name', title: 'Customer Name', sortable: true },
        { accessor: 'total_credit_amount_with_currency', title: 'Amount' },
        {
            accessor: 'status',
            title: 'Status',
            render: ({ status }) => (
                <div className="flex items-center">
                    <span className={`badge ${status === 'open' ? 'bg-success' : 'bg-danger'}`}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
                </div>
            ),
        },
        { accessor: 'remaining_credit_amount_with_currency', title: 'Balance' },
        { accessor: 'cn_ID', title: 'Credit note #' },
        { accessor: 'invoice_number', title: 'Invoice#' },
    ];

    const router = useRouter();
    const pathname = usePathname();

    const { main_url } = main_url_hook();

    const list = credit_notes_all || [];

    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.base_currency);
        obj.total_credit_amount_with_currency = `${currency} ${obj?.total_credit_amount}`;
        obj.remaining_credit_amount_with_currency = `${currency} ${obj?.remaining_credit_amount}`;
        obj.customer_name = obj?.contact?.name;
        obj.createdAt = convert_date(obj?.createdAt);
        let relatedInvoiceArr = obj?.creditapplications?.map((elem) => elem?.invoice?.inv_ID) || [];
        obj.invoice_number = [...new Set(relatedInvoiceArr)].join(',') || '';
        return obj;
    });

    // console.log(table_list);

    async function onRowClick_fn(obj, index) {
        if (obj?.id) {
            const path = main_url + creditnotes_path + `/${obj.id}`;
            start_routing(path, 'push');
        }
    }

    const ApplyPagination = useCallback((obj) => {
        // console.log(obj);
        let { page, perPage } = obj;
        current.set('page', page);
        current.set('perPage', perPage);
        const search = current.toString();
        const query = search ? `?${search}` : '';
        let newUrl = `${pathname}${query}`;
        start_routing(newUrl, 'push');
    }, []);

    if (credit_notes_all?.length == 0) {
        return (
            <>
                {/* <No_user_listings_component msg={'no credit notes yet'} /> */}
                <NoCreditNotes2 />
            </>
        );
    }

    // console.log(credit_notes_all)

    if (mobile_view) {
        return (
            <>
                <PerfectScrollbar className="h-full overflow-y-scroll">
                    
                    <div className='2xl:h-[70vh] h-[60vh]'>

                  
                    {table_list?.map((creditNote, index) => {
                        return (
                            <div className=' pr-3'>
                                <Global_listing_table_sm obj={creditNote}>
                                    <div
                                        className="w-full "
                                        onClick={() => {
                                            onRowClick_fn(creditNote, index);
                                        }}
                                    >
                                        <div className="flex flex-wrap items-center justify-between pb-1">
                                            <div
                                                className="flex items-center gap-1"
                                                onClick={(e) => e.stopPropagation()} // Prevent div click event when checkbox is clicked
                                            >
                                                <h2 className="text-[16px] font-bold">{creditNote?.customer_name || ''}</h2>
                                            </div>

                                            <div className="flex items-center gap-2 pl-7 pt-1">
                                                <h2 className="text-[16px] font-bold">{creditNote?.total_credit_amount_with_currency || ''}</h2>
                                            </div>
                                        </div>

                                        <div className="mt-1 flex flex-wrap items-center justify-between ">
                                            <h2 className="text-[12px]">
                                                {creditNote?.cn_ID || ''} | <span className="text-[#837E86]">{creditNote?.createdAt || ''}</span>
                                            </h2>
                                            <h2 className="text-[12px] text-[#837E86]">{creditNote?.status || ''}</h2>
                                        </div>
                                    </div>
                                </Global_listing_table_sm>
                            </div>
                        );
                    })}
                      </div>
                </PerfectScrollbar>
            </>
        );
    }

    return (
        <div className="mt-6 w-full rounded-[6px] border-slate-300 bg-white p-5 shadow-sm dark:bg-black">
            <>
                <div className="mb-5">
                    {!mobile_view && (
                        <>
                            {' '}
                            <CreditNotesFilters />
                        </>
                    )}
                </div>

                <Global_listing_table
                    HeadRowData={HeadRowData}
                    rowData={table_list}
                    initial_sort_by={'createdAt'}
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

export default List_credit_notes;
