'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';
import NoCollectPayment2 from '@/books-utilities/components/global/msg_components/NoCollectPayment2';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { manual_journals_page_path } from '@/books-utilities/links/ALL_links';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { get_invoice_status_html } from '@/books-utilities/utils/helper_functions/html_elements_return_functions/return_html_elements';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import NoJournal from '../../create_journals/NoJournal';
import PerfectScrollbar from 'react-perfect-scrollbar';
import Global_listing_table_sm from '@/books-utilities/components/global/global_custom_tables/Global_listing_table_sm';

const List_journals_table = ({ journals_all, responsiveView }) => {
    const { start_routing } = custom_router_hook();
    // console.log(journals_all);

    if (journals_all?.length == 0) {
        return (
            <>
                {/* <No_payments_view /> */}
                {/* <No_user_listings_component msg={'No Journals yet'} /> */}
                <NoJournal />
            </>
        );
    }

    const HeadRowData = [
        { accessor: 'date', title: 'DATE', sortable: true },
        { accessor: 'jr_ID', title: 'JOURNAL #' },
        { accessor: 'ref_no', title: 'REFRENCE NO', sortable: true },
        { accessor: 'status', title: 'STATUS', render: ({ status }) => get_invoice_status_html(status, responsiveView ? 'text' : 'bg') },
        { accessor: 'created_by', title: 'CREATED BY' },
        { accessor: 'total_amount_with_currency', title: 'Amount' },
    ];

    const list = journals_all || [];
    // let currency;
    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.currency);
        obj.total_amount_with_currency = `${currency} ${obj?.total_credit}`;
        obj.created_by = obj?.user?.name;

        obj.date = convert_date(obj?.date);

        // obj.status = obj?.status;
        return obj;
    });

    const router = useRouter();
    const pathname = usePathname();
    const { main_url } = main_url_hook();

    async function onRowClick_fn(obj, index) {
        if (obj?.id) {
            const path = main_url + manual_journals_page_path + `/${obj.id}`;
            start_routing(path, 'push');
        }
    }

    if (responsiveView) {
        return (
            <>
                <PerfectScrollbar className="h-full overflow-y-scroll">
                    <div className="h-[60vh] 2xl:h-[70vh]">
                        {table_list?.map((obj, index) => {
                            return (
                                <div className="pr-3">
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
                                                    <h2 className="text-[16px] font-bold">{obj?.date || ''}</h2>
                                                </div>

                                                <div className="flex items-center gap-2 pl-7 pt-1">
                                                    <h2 className="text-[16px] font-bold">{obj?.total_amount_with_currency || ''}</h2>
                                                </div>
                                            </div>

                                            <div className="mt-1 flex flex-wrap items-center justify-between ">
                                                <h2 className="text-[12px]">{obj?.jr_ID || ''}</h2>
                                                <h2>{get_invoice_status_html(obj?.status, responsiveView ? 'text' : 'bg')} </h2>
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

    if (!responsiveView) {
        return (
            <>
                <div className="mt-5  w-full rounded-[6px] bg-white p-4 shadow-sm dark:bg-black ">
                    <>
                        <Global_listing_table HeadRowData={HeadRowData} rowData={table_list} initial_sort_by={'date'} onRowClick_fn={onRowClick_fn} />
                    </>
                </div>
            </>
        );
    }
};

export default List_journals_table;
