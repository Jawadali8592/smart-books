'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import { list_heading_row_style, list_row_style, table_heading_row_style, td_style, th_style, tr_style } from '@/books-utilities/components/global/global_style_variables/global_table_style_variables';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';
import { items_page_path } from '@/books-utilities/links/ALL_links';
import main_url_hook from '@/books-utilities/context/main_url_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useCallback } from 'react';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Searchbuttons from '../Searchbuttons';
import NoItems from './NoItems';
import FiltersAndSearchOfitems from './Filters/FiltersAndSearchOfitems';
import Global_listing_table_sm from '../../global/global_custom_tables/Global_listing_table_sm';
import PerfectScrollbar from 'react-perfect-scrollbar';

const List_table_items = ({ list_items, mobile_view, totalCount }) => {
    const { start_routing } = custom_router_hook();

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const current = new URLSearchParams(Array.from(searchParams.entries()));

    // let pay_obj = {
    //     id: '1234567',
    //     name: 'Product 1',
    //     sales_desc: 'description',
    //     purchase_cost: 0,
    //     sale_price: 20,
    //     organization: { base_currency: 'GBP' },  
    //     unit: 'pcs',
    // };
    const truncateText = (text, wordLimit = 10) => {
        if (!text) return '';
        const words = text.split(' ');
        if (words.length <= wordLimit) return text;
        return words.slice(0, wordLimit).join(' ') + '...';
    };

    const HeadRowData = [
        { accessor: 'name', title: 'Name', sortable: true },
        { accessor: 'type', title: 'Type' },
        { accessor: 'sales_desc', title: 'Sales Description' },
        { accessor: 'purchase_cost_with_currency', title: 'Purchase Cost', sortable: true },
        { accessor: 'sale_price_with_currency', title: 'Sale Price' },
        { accessor: 'unit', title: 'UNIT' },
    ];

    const list = list_items;

    const table_list = list?.map((obj) => {
        let currency = getCurrencySymbol(obj?.organization?.base_currency);
        obj.sale_price_with_currency = `${currency} ${obj?.sale_price || 0}`;
        obj.purchase_cost_with_currency = `${currency} ${obj?.purchase_cost || 0}`;
        obj.sales_desc = truncateText(obj?.sales_desc, 10);
        return obj;
    });

    // console.log(table_list)

    const router = useRouter();

    const { main_url } = main_url_hook();

    async function onRowClick_fn(obj, index) {
        if (obj?.id) {
            const path = main_url + items_page_path + `/${obj.id}`;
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

    if (list?.length == 0) {
        return (
            <>
                <NoItems />
            </>
        );
    }

    if (mobile_view) {
        return (
            <div className="h-full">
                <PerfectScrollbar className="h-full overflow-y-scroll pb-10">
                    <div className="h-[50vh] 2xl:h-[70vh]">
                        {table_list?.map((obj, index) => {
                            return (
                                <div className="pr-4">
                                    <Global_listing_table_sm obj={obj}>
                                        <div
                                            className="w-full "
                                            onClick={() => {
                                                onRowClick_fn(obj, index);
                                            }}
                                        >
                                            <div className="flex flex-wrap items-center  justify-between pb-1">
                                                <div
                                                    className="flex items-center gap-1"
                                                    onClick={(e) => e.stopPropagation()} // Prevent div click event when checkbox is clicked
                                                >
                                                    <h2 className="text-[14px] font-bold dark:text-dark-light">{obj?.name || ''}</h2>
                                                </div>

                                                <div className="flex items-center gap-2 pl-7 pt-1 dark:text-dark-light">
                                                    <h2 className="text-[14px] font-bold">{obj?.sale_price_with_currency || ''}</h2>
                                                </div>
                                            </div>

                                            <div className="mt-1 flex flex-wrap items-center justify-between dark:text-dark-light ">
                                                <h2 className="text-[12px]">
                                                    <span className="text-[#837E86] dark:text-dark-light">{obj?.type || ''}</span>
                                                </h2>
                                                {/* <h2 className="text-end ">{obj?.status || ''}</h2> */}
                                            </div>
                                        </div>
                                    </Global_listing_table_sm>
                                </div>
                            );
                        })}
                    </div>
                </PerfectScrollbar>
            </div>
        );
    }

    if (!mobile_view) {
        return (
            <>
                <div className="">
                    <>
                        {/* {!mobile_view && <Searchbuttons />} */}

                        <Global_listing_table
                            HeadRowData={HeadRowData}
                            rowData={table_list}
                            initial_sort_by={'name'}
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
    }
};

export default List_table_items;