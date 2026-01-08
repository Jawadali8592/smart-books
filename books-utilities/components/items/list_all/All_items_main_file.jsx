import React from 'react';
import Items_page_header from './header/Items_page_header';
import List_table_items from './List_table_items';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_products_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Link from 'next/link';
import Cardsitems from '../Cardsitems';
import FiltersAndSearchOfitems from './Filters/FiltersAndSearchOfitems';

const All_items_main_file = async ({ mobile_view, queryParams }) => {
    let Items = undefined;
    let totalCount = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_products_api_path}`, { ...queryParams });
        Items = data?.payload?.items;
        totalCount = data?.payload?.totalCount;
    } catch (error) {
        console.log(error.message);
    }

    // console.log(totalCount);
    // console.log(Items);

    return (
        <>
            <div className={`mx-auto ${mobile_view ? '' : 'pt-5'} w-[97%] `}>
                <span className={` ${mobile_view ? ' ' : 'mt-5 py-3'} `}>
                    <Link href={'#'} className="text-primary">
                        Products and Services .{' '}
                    </Link>
                    Items
                </span>

                <div className="my-5">
                    <Items_page_header mobile_view={mobile_view} />
                </div>
                {/* {!mobile_view && <Cardsitems />} */}

                <div className={`w-full rounded-[6px] bg-white ${mobile_view ? '' : 'p-6'}  shadow-sm dark:bg-black`}>
                    <div className="mb-4">{!mobile_view && <FiltersAndSearchOfitems />}</div>

                    <div className="">
                        <>
                            <List_table_items list_items={Items} mobile_view={mobile_view} totalCount={totalCount} />
                        </>
                    </div>
                </div>
            </div>
        </>
    );
};

export default All_items_main_file;
