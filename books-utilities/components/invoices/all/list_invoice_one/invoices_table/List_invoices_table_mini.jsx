'use client';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { receivables_path } from '@/books-utilities/links/ALL_links';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { get_invoice_status_html } from '@/books-utilities/utils/helper_functions/html_elements_return_functions/return_html_elements';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';

const List_invoices_table_mini = ({ invoices }) => {
    const { start_routing } = custom_router_hook();

    const router = useRouter();
    const pathname = usePathname();

    const { main_url } = main_url_hook();

    if (invoices?.length == 0) {
        return (
            <>
                <No_user_listings_component msg={'no Invoices yet'} />
            </>
        );
    }

    const list = invoices || [];

    // let currency;

    async function onRowClick_fn(obj, index) {
        if (obj?.id) {
            const path = main_url + receivables_path + `/${obj.id}`;
            start_routing(path, 'push');
            // router.push(main_url + receivables_path + `/${obj.id}`);
        }
    }
    return (
        //#endregion
        <>
            <div className=" mb-5 overflow-x-auto">
                
         <div style={{ minWidth: '700px' }}>

               
                
                <table className="table-hover">
                    <thead>
                        <tr>
                            <th>Invoice #</th>
                            <th>Customer</th>
                            <th>Created</th>
                            <th>Status</th>
                            <th>Amount</th>
                            {/* <th className="text-center">A</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {list.map((data) => {
                            return (
                                <tr key={data.id}>
                                    <td>
                                        <div className="whitespace-nowrap">{data?.inv_ID || ''}</div>
                                    </td>
                                    <td>{data?.contact?.name || ''}</td>
                                    <td>{convert_date(data?.invoice_date) || ''}</td>
                                    <td>
                                        <div>{get_invoice_status_html(data?.status)}</div>
                                    </td>

                                    <td>
                                        <div>{`${getCurrencySymbol(data?.base_currency) || ''} ${data?.invoice_amount || ''}`}</div>
                                    </td>
                                    {/* <td className="text-center">
                                        <Tippy content="Delete">
                                            <button type="button">
                                                <svg>...</svg>
                                            </button>
                                        </Tippy>
                                    </td> */}
                                </tr>
                            );
                        })}
                    </tbody>
                </table> </div>
            </div>
        </>
    );
};

export default List_invoices_table_mini;
