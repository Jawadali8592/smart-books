'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { hmrc_filings_page_path } from '@/books-utilities/links/ALL_links';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { vat_returns_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_vat_returns } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import DeleteVatReturn from '../delete_vat_returns/DeleteVatReturn';
import { Loader } from '@mantine/core';
import Image from 'next/image';

const List_vat_returns = ({ query_filters }) => {
    let filters = query_filters;
    // Fetch accounts using React Query

    const { start_routing } = custom_router_hook();

    const { isPending, isError, data } = useQuery({
        queryKey: [rq_get_vat_returns], // Use your query key
        queryFn: async () => {
            return get_api_template(`${process.env.BACKEND_URL}${vat_returns_api_path}`);
        },
        staleTime: 10000, // 10 seconds, adjust as needed
        cacheTime: 0, // 10 seconds, adjust as needed
        retry: 2,
        refetchOnMount: true,
    });

    const HeadRowData = [
        { accessor: 'type', title: 'Type' },
        { accessor: 'period', title: 'period' },
        { accessor: 'status', title: 'Status' },
    ];
    const list = data?.payload;

    const table_list = list?.map((obj) => {

        obj.period = (
            <span>
                {convert_date(obj?.start_date)}-{convert_date(obj?.end_date)}
            </span>
        );

        // obj.status = obj?.status;
        return obj;
    });

    const { main_url } = main_url_hook();
    async function onRowClick_fn(obj, index) {
        if (obj?.id) {
            const path = main_url + hmrc_filings_page_path + `/${obj.id}`;
            start_routing(path, 'push');
        }
    }

    if (isPending) {
        return (
            <>
                <div className="flex justify-center">
                    <Loader />
                </div>
            </>
        );
    }
    if (isError) {
        return (
            <>
                <div className="flex justify-center">
                    <Resource_not_found />
                </div>
            </>
        );
    }

    if (Array.isArray(list) && list?.length == 0) {
        return (
            <>
                <div className="flex h-[400px] w-full items-center justify-center bg-white dark:bg-black ">
                    <div className=" m-10 p-[100px] ">
                       
                        <Image src={'/books/assets/images/fillings/noobj.webp'} width={1000} height={1000} className="mx-auto h-[100px] w-[100px] " />
                       
                        <p className="my-5 text-center text-[14px] font-[500] dark:text-dark-light">No Obligations found</p>
                        <p className="text-center text-light_grey text-[14px] font-[500]">You have no current tax obligations for your clients</p>
                    </div>
                </div>
            </>
        );
    }
    return (
        <>
            {' '}
            {data?.payload ? (
                <>
                    <div className="w-full border-slate-300">
                        {/* <>
                            <Global_listing_table HeadRowData={HeadRowData} rowData={table_list} initial_sort_by={'type'} onRowClick_fn={onRowClick_fn} />
                        </> */}
                      
                      <div className='overflow-x-auto'>

                    
                      
                        <table className="min-w-[700px] bg-white dark:bg-black">
                            <thead className="sticky top-0 bg-gray-200 dark:bg-dark">
                                <tr>
                                    <th>Type</th>
                                    <th>Period</th>
                                    <th className="text-center">Status</th>
                                    <th className="text-center"></th>
                                    <th className="text-center"></th>
                                </tr>
                            </thead>
                            <tbody className="overflow-y-auto">
                                {list.map((obj) => {
                                    if (obj.filed == filters?.filed) {
                                        return (
                                            <>
                                                <tr key={obj.id} className="cursor-pointer">
                                                    <td>
                                                        <span>{obj?.type || ''}</span>
                                                    </td>
                                                    <td>
                                                        <span>
                                                            {convert_date(obj?.start_date)}-{convert_date(obj?.end_date)}
                                                        </span>
                                                    </td>

                                                    <td className="w-[15px] text-center">
                                                        <span className={`badge badge-outline-${obj.filed ? 'success':'danger'} capitalize`}>{obj.status || ''}</span>
                                                    </td>

                                                    <td className="w-[15px] text-center">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                onRowClick_fn(obj);
                                                            }}
                                                            className="btn btn-outline-info btn-sm"
                                                        >
                                                            View
                                                        </button>
                                                    </td>
                                                    <td className="w-[15px] text-center">
                                                        <DeleteVatReturn vat_return={obj} />
                                                    </td>
                                                </tr>
                                            </>
                                        );
                                    }
                                })}
                            </tbody>
                        </table>

                          </div>
                    </div>
                </>
            ) : null}
        </>
    );
};

export default List_vat_returns;
