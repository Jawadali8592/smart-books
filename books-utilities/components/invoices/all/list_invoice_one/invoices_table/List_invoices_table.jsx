'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import { receivables_path } from '@/books-utilities/links/ALL_links';
import main_url_hook from '@/books-utilities/context/main_url_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { get_invoice_status_html } from '@/books-utilities/utils/helper_functions/html_elements_return_functions/return_html_elements';
import { usePathname, useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Global_listing_table_sm from '@/books-utilities/components/global/global_custom_tables/Global_listing_table_sm';
import NoUserListing2 from '@/books-utilities/components/global/msg_components/NoUserListing2';
import PerfectScrollbar from 'react-perfect-scrollbar';

const List_invoices_table = ({ invoices, mobile_view, totalCount }) => {
    const { start_routing } = custom_router_hook();
    const searchParams = useSearchParams();
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    // tables heading
    const HeadRowData = [
        { accessor: 'invoice_date', title: 'DATE', sortable: true },
        { accessor: 'inv_ID', title: 'INVOICE#' },
        { accessor: 'customer_name', title: 'CUSTOMER NAME', sortable: true },
        { accessor: 'status', title: 'STATUS', textAlignment: 'center', render: ({ status }) => get_invoice_status_html(status, mobile_view ? 'text' : 'bg') },
        { accessor: 'due_date', title: 'DUE DATE' },
        { accessor: 'invoice_amount_with_currency', title: 'AMOUNT' },
        { accessor: 'invoice_balance_with_currency', title: 'BALANCE' },
    ];

    const router = useRouter();
    const pathname = usePathname();

    const { main_url } = main_url_hook();

    const list = invoices || [];
    // let currency;
    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.base_currency);
        obj.invoice_amount_with_currency = `${currency} ${obj?.invoice_amount}`;
        obj.invoice_balance_with_currency = `${currency} ${obj?.invoice_balance}`;
        obj.customer_name = obj?.contact?.name;
        obj.invoice_date = convert_date(obj?.invoice_date);
        obj.due_date = convert_date(obj?.due_date);
        obj.invoice_date = convert_date(obj?.invoice_date);
        // obj.status = get_invoice_status_html(obj?.status, mobile_view ? 'text' : 'bg');
        // obj.status = obj?.status;
        return obj;
    });
    // console.log(table_list);

    function onRowClick_fn(obj, index) {
        if (obj?.id) {
            const path = main_url + receivables_path + `/${obj.id}`;
            start_routing(path, 'push');
            // router.push(main_url + receivables_path + `/${obj.id}`);
        }
    }

    const ApplyPagination = (obj) => {
        let { page, perPage } = obj;
        current.set('page', page);
        current.set('perPage', perPage);
        const search = current.toString();
        const query = search ? `?${search}` : '';
        let newUrl = `${pathname}${query}`;
        start_routing(newUrl, 'push');
    };

    if (invoices?.length == 0) {
        return (
            <>
                <NoUserListing2 />
            </>
        );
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

                <div className=" custom-scrollbar h-full overflow-y-auto pb-20">
                    {table_list?.map((invoice, index) => {
                        return (
                            <>
                                <Global_listing_table_sm obj={invoice}>
                                    <div
                                        className="w-full "
                                        onClick={() => {
                                            onRowClick_fn(invoice, index);
                                        }}
                                    >
                                        <div className="flex flex-wrap items-center  justify-between pb-1">
                                            <div
                                                className="flex items-center gap-1"
                                                onClick={(e) => e.stopPropagation()} // Prevent div click event when checkbox is clicked
                                            >
                                                <h2 className="text-[14px] font-bold dark:text-dark-light">{invoice?.customer_name || ''}</h2>
                                            </div>

                                            <div className="flex items-center gap-2 pl-7 pt-1 dark:text-dark-light">
                                                <h2 className="text-[14px] font-bold">{invoice?.invoice_amount_with_currency || ''}</h2>
                                            </div>
                                        </div>

                                        <div className="mt-1 flex flex-wrap items-center justify-between dark:text-dark-light ">
                                            <h2 className="text-[12px]">
                                                {invoice?.inv_ID || ''} | <span className="text-[#837E86] dark:text-dark-light">{invoice?.invoice_date || ''}</span>
                                            </h2>
                                            {/* <h2 className="text-end ">{invoice?.status || ''}</h2> */}
                                            <h2 className="text-end ">{get_invoice_status_html(invoice?.status, mobile_view ? 'text' : 'bg') || ''}</h2>
                                        </div>
                                    </div>
                                </Global_listing_table_sm>
                            </>
                        );
                    })}
                </div>
            </div>
        );
    }

    if (!mobile_view) {
        return (
            <>
                <div className="w-full border-slate-300">
                    <Global_listing_table
                        HeadRowData={HeadRowData}
                        rowData={table_list}
                        initial_sort_by={'invoice_date'}
                        onRowClick_fn={onRowClick_fn}
                        multiSelect={true}
                        ApplyPagination={(obj) => {
                            ApplyPagination(obj);
                        }}
                        totalCount={totalCount}
                    />
                </div>
            </>
        );
    }
    return null;
};

export default List_invoices_table;
