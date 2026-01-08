'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';
import { create_invoice_path, reccurring_invoices_path, receivables_path } from '@/books-utilities/links/ALL_links';
import main_url_hook from '@/books-utilities/context/main_url_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { get_invoice_status_html } from '@/books-utilities/utils/helper_functions/html_elements_return_functions/return_html_elements';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import React from 'react';
import custom_router_hook from '@/books-utilities/context/custom_router';
import NoReccuringInvoice2 from '@/books-utilities/components/global/msg_components/NoReccuringInvoice2';
import PerfectScrollbar from 'react-perfect-scrollbar';
import Global_listing_table_sm from '@/books-utilities/components/global/global_custom_tables/Global_listing_table_sm';

const List_recurring_invoices_table = ({ invoices, mobile_view }) => {
    const { start_routing } = custom_router_hook();

    // tables heading
    const HeadRowData = [
        { accessor: 'customer_name', title: 'Customer', sortable: true },
        {
            accessor: 'interval_type',
            title: 'FREQUENCY',
            render: ({ interval_type, id }) => (
                <div className="flex items-center gap-2 ">
                    <button
                        onClick={(e) => {
                            e.stopPropagation(); // Prevent row click
                            handleRefreshFrequency(id, interval_type);
                        }}
                        className=""
                        title="Refresh frequency"
                    >
                        <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M10.2597 2.3296C6.46445 2.3296 3.34528 5.22947 3.04128 8.92656H2.28049C2.16278 8.9265 2.04771 8.96144 1.94989 9.02692C1.85208 9.09241 1.77594 9.18549 1.73114 9.29434C1.68634 9.4032 1.67491 9.52291 1.6983 9.63828C1.72169 9.75364 1.77884 9.85945 1.86249 9.94227L3.19249 11.2612C3.30369 11.3714 3.45392 11.4333 3.61049 11.4333C3.76706 11.4333 3.9173 11.3714 4.02849 11.2612L5.35849 9.94227C5.44215 9.85945 5.4993 9.75364 5.52268 9.63828C5.54607 9.52291 5.53464 9.4032 5.48984 9.29434C5.44505 9.18549 5.3689 9.09241 5.27109 9.02692C5.17328 8.96144 5.0582 8.9265 4.94049 8.92656H4.23353C4.53437 5.89368 7.11362 3.5171 10.2597 3.5171C11.297 3.51495 12.3175 3.77897 13.2235 4.28392C14.1296 4.78887 14.891 5.51785 15.4348 6.40114C15.4746 6.46967 15.5277 6.52955 15.591 6.57723C15.6543 6.62491 15.7266 6.65943 15.8034 6.67877C15.8803 6.69811 15.9602 6.70186 16.0386 6.68981C16.1169 6.67776 16.192 6.65015 16.2595 6.60861C16.327 6.56706 16.3855 6.51243 16.4315 6.44793C16.4776 6.38343 16.5102 6.31036 16.5276 6.23303C16.545 6.1557 16.5467 6.07568 16.5326 5.99769C16.5186 5.91969 16.489 5.8453 16.4458 5.77889C15.7958 4.72303 14.8859 3.85151 13.803 3.24763C12.7201 2.64374 11.4996 2.32766 10.2597 2.3296ZM17.1963 8.83472C17.0852 8.72498 16.9353 8.66344 16.7791 8.66344C16.6229 8.66344 16.473 8.72498 16.3619 8.83472L15.0263 10.1536C14.9424 10.2364 14.8851 10.3422 14.8615 10.4576C14.8379 10.573 14.8492 10.6929 14.894 10.8018C14.9387 10.9108 15.0148 11.004 15.1127 11.0696C15.2106 11.1352 15.3257 11.1702 15.4435 11.1701H16.1552C15.8528 14.2022 13.2649 16.5796 10.1037 16.5796C9.0632 16.5825 8.03925 16.3189 7.12947 15.8139C6.21968 15.3089 5.45436 14.5794 4.90645 13.6948C4.86549 13.6284 4.81185 13.5707 4.74861 13.5251C4.68536 13.4794 4.61374 13.4467 4.53784 13.4287C4.46194 13.4107 4.38324 13.4079 4.30624 13.4203C4.22923 13.4328 4.15544 13.4602 4.08906 13.5012C3.95499 13.5839 3.85929 13.7165 3.82299 13.8698C3.78669 14.0231 3.81277 14.1845 3.89549 14.3186C4.54984 15.3756 5.46392 16.2474 6.55066 16.8511C7.6374 17.4547 8.8606 17.7701 10.1037 17.7671C13.9101 17.7671 17.0427 14.8696 17.3475 11.1701H18.1138C18.2316 11.1702 18.3468 11.1352 18.4447 11.0696C18.5425 11.004 18.6187 10.9108 18.6634 10.8018C18.7081 10.6929 18.7194 10.573 18.6959 10.4576C18.6723 10.3422 18.6149 10.2364 18.531 10.1536L17.1963 8.83472Z"
                                fill="#888EA8"
                            />
                        </svg>
                    </button>
                    <span className="capitalize">{interval_type || 'N/A'}</span>
                </div>
            ),
        },

        { accessor: 'invoice_amount_with_currency', title: 'AMOUNT' },
        {
            accessor: 'status',
            title: 'Status',

            render: ({ status }) => (
                <div className="flex items-center">
                    <span className={`  ${status === 'active' ? 'badge bg-success' : 'badge bg-danger'}`}>
                        {status === 'active' ? 'Active' : 'Inactive'}
                    </span>
                </div>
            ),
        },
    ];

    const router = useRouter();
    const pathname = usePathname();

    const { main_url } = main_url_hook();

    if (invoices?.length == 0) {
        return (
            <>
                {/* <No_user_listings_component msg={'no Invoices yet'} /> */}
                <NoReccuringInvoice2 />
            </>
        );
    }

    // console.log(invoices);

    const list = invoices || [];
    // let currency;
    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.base_currency);
        obj.invoice_amount_with_currency = `${currency} ${obj?.invoice_amount}`;
        obj.invoice_balance_with_currency = `${currency} ${obj?.invoice_balance}`;
        obj.customer_name = obj?.contact?.name;
        obj.due_date = convert_date(obj?.due_date);
        obj.createdAt = convert_date(obj?.createdAt);
        // obj.status = get_invoice_status_html(obj?.status);
        // obj.status = obj?.status;
        return obj;
    });
    // console.log(table_list);

    async function onRowClick_fn(obj, index) {
        if (obj?.id) {
            const path = main_url + reccurring_invoices_path + `/${obj.id}`;
            start_routing(path, 'push');
            // router.push(main_url + receivables_path + `/${obj.id}`);
        }
    }

    if (mobile_view) {
        return (
            <>
                         <PerfectScrollbar className="h-full overflow-y-scroll">
                    
                    <div className='2xl:h-[70vh] h-[60vh]'>

                    
                    {table_list?.map((obj, index) => {
                        return (
                            <div className='pr-3'>
                                <Global_listing_table_sm obj={obj}>
                                    <div
                                        className="w-full "
                                        onClick={() => {
                                            onRowClick_fn(obj, index);
                                        }}
                                    >
                                        <div className="flex flex-wrap items-center justify-between pb-1">
                                            <div
                                                className="flex items-center gap-1"
                                                onClick={(e) => e.stopPropagation()} // Prevent div click event when checkbox is clicked
                                            >
                                                <h2 className="text-[16px] font-bold">{obj?.customer_name || ''}</h2>
                                            </div>

                                            <div className="flex items-center gap-2 pl-7 pt-1">
                                                <h2 className="text-[16px] font-bold">{obj?.invoice_amount_with_currency || ''}</h2>
                                            </div>
                                        </div>

                                        <div className="mt-1 flex flex-wrap items-center justify-between ">
                                            <h2 className="text-[14px]">
                                                <span className="text-light_grey">{obj?.status || ''}</span>
                                            </h2>
                                            <h2>{obj?.interval_type || ''}</h2>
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
        <>
            <div className="w-full border-slate-300 bg-white dark:bg-black shadow-md rounded-[6px] p-6">
                <>
                    <Global_listing_table HeadRowData={HeadRowData} rowData={table_list} initial_sort_by={'createdAt'} onRowClick_fn={onRowClick_fn} />
                </>
            </div>
        </>
    );
};

export default List_recurring_invoices_table;
