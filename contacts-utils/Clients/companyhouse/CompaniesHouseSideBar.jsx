'use client';
import IconSearch from '@/components/icon/icon-search';
import IconX from '@/components/icon/icon-x';
import React, { useState, useTransition } from 'react';

export default function CompaniesHouseSideBar({ children, register, watch, setValue, org_id }) {
    const [IsOpen, setIsOpen] = useState(null);
    const [Ispending, StartTransition] = useTransition()
    const [Comapanies, setComapanies] = useState(null);
    const SetValuesInForm = (company) => {
        setValue("company_name", company?.title || "")
        setValue("company_number", company?.company_number || "")
        setValue("address_1", company?.address?.address_line_1 || "")
        setValue("post_code", company?.address?.postal_code || "")
        setValue("city", company?.address?.locality || "")
        setValue("country", { label: company?.address?.country, value: company?.address?.country } || "")
        setIsOpen(false)
    }

    return (
        <>
       
            {IsOpen &&
                <div className="fixed inset-0 z-40 flex items-center justify-end bg-black bg-opacity-50 text-black">
                    <div className="px-[24px] py-[18px] h-full w-full max-w-[460px] overflow-y-auto bg-white dark:bg-gray-900">
                        <div className='flex justify-between items-center gap-[20px]'>
                            <button type='button' onClick={() => setIsOpen(false)}><IconX /></button>
                        </div>
                        <div className='mt-[35px] flex flex-col gap-[4px]'>
                            <div>
                                <div className="flex">
                                    <input
                                        id={"company_name_number"}
                                        placeholder={"Company name or number"}
                                        type={"text"}
                                        {...register("company_name_number")}
                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none flex-1 ltr:rounded-l-md rtl:rounded-r-md"
                                    />
                                    <button
                                        type='button'
                                        onClick={() => { GetCompaniesData() }}
                                        disabled={!watch("company_name_number")}
                                        className="h-auto disabled:opacity-70 disabled:cursor-not-allowed gap-[5px] rounded-r-sm bg-[#eee] flex justify-center items-center rounded-none px-3 font-semibold border border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                    >
                                        <IconSearch />
                                        <span>Search</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        {Ispending ?
                            <div className='h-96 flex justify-center items-center'>
                                <span className="animate-spin border-4 border-primary border-l-transparent rounded-full w-10 h-10 inline-block align-middle m-auto mb-10"></span>
                            </div>
                            :
                            <div className='mt-[14px] h-[700px] overflow-y-auto'>
                                {Comapanies && Comapanies?.items?.length !== 0 &&
                                    <>{Comapanies?.items?.map((company, index) => (
                                        <button
                                            type='button'
                                            onClick={() => { SetValuesInForm(company, index) }}
                                            className='cursor-pointer px-[14px] py-[11px] flex justify-between w-full items-center' key={index}>
                                            <h6 className='text-left truncate text-[#252525] text-[14px] font-[600]'>
                                                {company?.title || ""}
                                            </h6>
                                            <div className=' flex items-center gap-[14px]'>
                                                <span className='text-[12px] font-[400] truncate'>{company?.company_number || ""}</span>
                                                <span className='text-[12px] font-[400] truncate'>{company?.address?.address_line_1}</span>
                                            </div>
                                        </button>
                                    ))}</>
                                }
                            </div>
                        }
                    </div>
                </div>
            }
        </>
    );
}