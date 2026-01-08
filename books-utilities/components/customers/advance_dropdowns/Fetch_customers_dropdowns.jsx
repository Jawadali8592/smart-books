'use client';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import selected_customer_hook from '@/books-utilities/context/customer_states';

import { ten_s, twenty_s } from '@/books-utilities/utils/all_stale_time/Stale_times';

import { get_contacts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_customers } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import React, { memo, useState, useRef, useContext, useEffect } from 'react';
import { searchIcon } from '../../global/SVGS/AllSvgs';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';

export default function Fetch_customers_dropdowns({ isOpen, setIsOpen, on_select, contact_type }) {
    // const { state1, setState1 } = useContext(Context);

    const [searchQuery, setSearchQuery] = useState('');

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    // const filteredOptions = options?.filter((option) => option?.name.toLowerCase().includes(searchQuery.toLowerCase()));

    var searchref = useRef(null);

    const { isPending, error, data, refetch } = useQuery({
        queryKey: [rq_get_customers, isOpen],
        queryFn: async () => {
            let apidata = await get_api_template(`${process.env.BACKEND_URL}${get_contacts_api_path}`, {
                fields: ['id', 'name', 'cusID', 'email', 'firstname', 'lastname', 'currency'],
            });
            return apidata;
        },
        staleTime: 5000,
        cacheTime: 0, // Ensures the data is cleared when component unmounts
        refetchOnMount: true, // Refetches when the component mounts
        retry: 2,
    });
    // const [contacts, setContacts] = useState(() => data?.payload?.contacts ?? []);
    const contacts = data?.payload?.contacts ?? [];
    // console.log(contacts)

    if (isPending) {
        return (
            <>
                {' '}
                <div className="m-5 flex justify-center">
                    <WheelLoaderIcon className="h-5 w-5" />
                </div>{' '}
            </>
        );
    }
    if (error) {
        return (
            <>
                <div className="flex justify-center">
                    <p className="text-center text-[14px] text-red-800">{error?.message}</p>
                </div>{' '}
            </>
        );
    }

    return (
        <>
            {/* <div className="border-low mb-[10px] mt-[10px] flex items-center justify-start gap-[10px] rounded-[7px] p-[5px] text-[16px] font-[400] text-[#837E86] dark:text-white">
                <span className="text-black dark:text-white">{searchIcon}</span>
                <input
                    ref={searchref}
                    type="search"
                    className="w-full bg-white outline-none dark:bg-black"
                    placeholder="Select or add Customer"
                    value={searchQuery}
                    autoFocus
                    onChange={handleSearchChange}
                />
            </div> */}

            <div className="mx-5 mt-5 max-h-[200px]  overflow-y-auto">
                {contacts?.length > 0 && (
                    <>
                        <p className="text-light_grey font-semibold mb-1">Recent</p>
                    </>
                )}
                {contacts?.map((option, index) => {
                    if (option.contact_type == contact_type) {
                        return (
                            <>
                                <div
                                    onClick={() => {
                                        on_select(option);
                                    }}
                                    key={index}
                                    id="option"
                                    className="flex mb-1 cursor-pointer items-center rounded-[7px]  
                                        dark:text-white"
                                >
                                    {/* <i className="m-1 w-[35px]">
                                        <Image
                                            src={`https://cloud.appwrite.io/v1/avatars/initials?name=${option?.name}&background=2D2D63`}
                                            alt="profile_img"
                                            width={100}
                                            height={100}
                                            className="h-[35px] w-[35px] rounded-full"
                                        />
                                    </i> */}

                                    <div className=" w-full  group   rounded-[6px] pl-1">
                                        <p className="font-helvatica text-[14px] py-1.5 w-full group-hover:text-primary font-semibold dark:text-white">
                                            {option?.name}
                                            {/* {option?.firstname ? `| ${option?.firstname}` : ''} */}
                                        </p>
                                        {/* <p className="font-helvatica text-[12px] text-[#2D2D63] dark:text-white">
                                            {option?.email} {option?.cusID ? `| ${option?.cusID}` : ''}
                                        </p> */}
                                    </div>
                                </div>
                            </>
                        );
                    }
                })}
                {contacts?.length < 1 ? (
                    <>
                        <div className="flex justify-center">No {contact_type}</div>
                    </>
                ) : (
                    ''
                )}
            </div>
        </>
    );
}
