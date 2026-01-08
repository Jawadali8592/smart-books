'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import Global_listing_table_sm from '@/books-utilities/components/global/global_custom_tables/Global_listing_table_sm';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';
import NoCollectPayment2 from '@/books-utilities/components/global/msg_components/NoCollectPayment2';
import NoExpenses_screen from '@/books-utilities/components/global/msg_components/NoExpenses_screen';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { expenses_path } from '@/books-utilities/links/ALL_links';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useCallback } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';

const List_expenses_table = ({ expenses_all, mobile_view, totalCount }) => {
    // console.log(expenses_all);
    const { start_routing } = custom_router_hook();
    const searchParams = useSearchParams();
    const current = new URLSearchParams(Array.from(searchParams.entries()));

    const HeadRowData = [
        { accessor: 'date', title: 'DATE', sortable: true },
        { accessor: 'type', title: 'EXPENSE ACCOUNT' },
        { accessor: 'customer_name', title: 'CUSTOMER NAME', sortable: true },
        { accessor: 'paid_through', title: 'PAID THROUGH' },
        { accessor: 'status', title: 'STATUS' },
        { accessor: 'total_amount_with_currency', title: 'AMOUNT' },
    ];

    const list = expenses_all || [];
    // let currency;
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

    const router = useRouter();
    const pathname = usePathname();
    const { main_url } = main_url_hook();

    async function onRowClick_fn(obj, index) {
        if (obj?.id) {
            const path = main_url + expenses_path + `/${obj.id}`;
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

    if (expenses_all?.length == 0) {
        return (
            <>
                <NoExpenses_screen />
            </>
        );
    }

    if (mobile_view) {
        return (
            <>
                <PerfectScrollbar className="h-full overflow-y-scroll pr-3">
                    {table_list?.map((obj, index) => {
                        return (
                            <>
                                <Global_listing_table_sm obj={obj}>
                                    <div
                                        className="w-full"
                                        onClick={() => {
                                            onRowClick_fn(obj, index);
                                        }}
                                    >
                                        <div className="flex flex-wrap items-center justify-between pb-1">
                                            <div
                                                className="flex items-center gap-1"
                                                onClick={(e) => e.stopPropagation()} // Prevent div click event when checkbox is clicked
                                            >
                                                <h2 className="text-[14px] font-bold dark:text-dark-light">{obj?.type || ''}</h2>
                                            </div>

                                            <div className="flex items-center gap-2 pl-7 ">
                                                <h2 className="text-[14px] font-bold dark:text-dark-light">{obj?.total_amount_with_currency || ''}</h2>
                                            </div>
                                        </div>

                                        <div className="mt-1 flex flex-wrap items-center justify-between ">
                                            <h2 className="text-[14px]">
                                                <span className="text-[#837E86] dark:text-dark-light">{obj?.date || ''}</span>
                                            </h2>
                                            <h2 className='text-[14px] dark:text-dark-light'>{obj?.status}</h2>
                                        </div>
                                    </div>
                                </Global_listing_table_sm>
                            </>
                        );
                    })}
                </PerfectScrollbar>
            </>
        );
    }

    return (
        <>
            <div className="w-full border-slate-300">
                <>
                    <Global_listing_table
                        HeadRowData={HeadRowData}
                        rowData={table_list}
                        initial_sort_by={'date'}
                        onRowClick_fn={onRowClick_fn}
                        ApplyPagination={(obj) => {
                            ApplyPagination(obj);
                        }}
                        totalCount={totalCount}
                    />
                </>
            </div>
        </>
    );
};

export default List_expenses_table;
