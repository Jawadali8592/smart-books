'use client';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_email_template_placeholders_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getPlaceholders_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconInfoCircle from '@/components/icon/icon-info-circle';
import IconSearch from '@/components/icon/icon-search';
import IconX from '@/components/icon/icon-x';
import { Loader } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const EmailPlaceholders = ({ isOpen, setIsOpen, onSelect , type }) => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const { isPending, isError, data, refetch } = useQuery({
        queryKey: [getPlaceholders_rq_key, type],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_email_template_placeholders_api_path}`, { type: type });
            return data;
        },
        staleTime: 20 * 1000,
        cacheTime: 5 * 1000, // 5 minutes
        retry: 2, // Retry twice on failure
        refetchOnMount: true,
    });

    if (isPending) {
        return (
            <>
                <div className="flex items-center justify-center">
                    <Loader />
                </div>
            </>
        );
    }
    if (isError) {
        console.log(isError);
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    const placeholders = data?.payload;
    return (
        <>
            <div className="absolute right-0 top-[40px] z-10 w-[300px]  rounded-md border dark:border-black bg-white shadow-md dark:bg-black md:w-[500px] lg:w-[700px]">
                <div className="flex justify-between border-b dark:border-b-dark p-2 md:p-3">
                    <p className="text-[18px] dark:text-dark-light font-bold">Insert Placeholders</p>
                    <button
                        onClick={() => {
                            setIsOpen(false);
                        }}
                    >
                        <IconX className="cursor-pointer text-danger" />
                    </button>
                </div>
                <div>
                    <div className="m-1">
                        <p className="m-2 mt-2 dark:text-dark-light text-[14px]">
                            <span>
                                <IconInfoCircle className="mr-1 inline" />
                            </span>
                            Click on a placeholder button below to insert it to current contents.
                        </p>
                    </div>
                    <div className="flex justify-end mb-3 mr-3">
                        <div className="relative w-[300px] rounded-md border">
                            <input
                                type="search"
                                className="peer form-input w-full border-none bg-gray-100 placeholder:tracking-widest sm:bg-transparent ltr:pl-9 ltr:pr-9 ltr:sm:pr-4 rtl:pl-9 rtl:pr-9 rtl:sm:pl-4"
                                placeholder="Search"
                            />
                            <button type="button" className="absolute inset-0 h-9 w-9 appearance-none peer-focus:text-primary ltr:right-auto rtl:left-auto">
                                <IconSearch className="mx-auto" />
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="table-responsive mb-5 h-[300px]">
                        <table className="table-hover">
                            <thead>
                                <tr className='dark:text-dark-light'>
                                    <th>Placeholder</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                {placeholders.map((data) => {
                                    return (
                                        <>
                                            <h1 className="m-2 mx-4 text-lg font-semibold text-primary">{data?.groupName || ''}</h1>
                                            {data?.placeholders?.map((key) => {
                                                return (
                                                    <>
                                                        <tr className="cursor-pointer" key={key || ''}>
                                                            <td>
                                                                <div
                                                                    className="whitespace-nowrap dark:text-dark-light"
                                                                    onClick={() => {
                                                                        onSelect(key);
                                                                    }}
                                                                >
                                                                    {key || ''}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </>
                                                );
                                            })}
                                        </>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EmailPlaceholders;
