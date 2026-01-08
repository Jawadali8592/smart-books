'use client';
import IconSearch from '@/components/(theme)/icon/icon-search';
import IconX from '@/components/(theme)/icon/icon-x';
import React, { useState, useTransition } from 'react';

export default function AddButtonSidebar({ children, data, setData, options, i }) {
    const [IsOpen, setIsOpen] = useState(null);
    // const [Ispending, StartTransition] = useTransition();
    // const [Comapanies, setComapanies] = useState(null);
    // const SetValuesInForm = (company) => {
    //     setValue('company_name', company?.title || '');
    //     setValue('company_number', company?.company_number || '');
    //     setValue('address_1', company?.address?.address_line_1 || '');
    //     setValue('post_code', company?.address?.postal_code || '');
    //     setValue('city', company?.address?.locality || '');
    //     setValue('country', { label: company?.address?.country, value: company?.address?.country } || '');
    //     setIsOpen(false);
    // };
    // const GetCompaniesData = async () => {
    //     StartTransition(async () => {
    //         try {
    //             const data = await GetCompanyDataFromCompanyHouse({
    //                 name: watch('company_name_number'),
    //             });
    //             setComapanies(data?.payload);
    //         } catch (error) {
    //             setComapanies(null);
    //         }
    //     });
    // };
    return (
        <>
            <div
                className="cursor-pointer"
                onClick={async () => {
                    setIsOpen(true);
                    // const data = await GetCompanyDataFromCompanyHouse({
                    //     name: watch('company_name_number'),
                    // });
                    // setComapanies(data?.payload);
                }}
            >
                {children}
            </div>
            {IsOpen && (
                <div className="fixed inset-0 z-40 flex items-center justify-end bg-black bg-opacity-50 text-black">
                    <div className="h-full w-full max-w-[460px] overflow-y-auto bg-white px-[24px] py-[18px] dark:bg-gray-900">
                        <div className="flex items-center justify-between gap-[20px]">
                            <button type="button" onClick={() => setIsOpen(false)}>
                                <IconX />
                            </button>
                        </div>
                        <div className="mt-[35px] flex flex-col gap-[4px]">
                            <div>
                                <div className="flex">
                                    <input
                                        id={'company_name_number'}
                                        placeholder={'Company name or number'}
                                        type={'text'}
                                        // {...register('company_name_number')}
                                        className="form-input flex-1 ltr:rounded-l-md ltr:rounded-r-none rtl:rounded-l-none rtl:rounded-r-md"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            // GetCompaniesData();
                                        }}
                                        // disabled={!watch('company_name_number')}
                                        className="flex h-auto items-center justify-center gap-[5px] rounded-none rounded-r-sm border border-white-light bg-[#eee] px-3 font-semibold disabled:cursor-not-allowed disabled:opacity-70 dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                    >
                                        <IconSearch />
                                        <span>Search</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
