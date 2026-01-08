'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import React, { Suspense, useState } from 'react';
import { useSelector } from 'react-redux';

import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import { create_vat_return_form_modal_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import List_vat_returns from './VatFilings/vat_returns/list_vat_returns/List_vat_returns';

import dynamic from 'next/dynamic';
import { Loader } from '@mantine/core';
import CreateVatReturnOnline_hmrc from './VatFilings/vat_returns/generate_returns/CreateVatReturnOnline_hmrc';
import CreateVatReturn from './VatFilings/vat_returns/generate_returns/CreateVatReturn';

const FiledHRMC = dynamic(() => import('./FiledHRMC'), {
    ssr: false,
});

const Vat_returns_main = dynamic(() => import('./VatFilings/vat_returns/Vat_returns_main'), {
    ssr: false,
});

export default function Tab({ tax_settings }) {
    const [tabs, setTabs] = useState('filed');
    const toggleTabs = (name) => {
        setTabs(name);
    };
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    return (
        <div className=''>
            <div className="mb-5 flex flex-wrap items-center justify-center gap-6  border-b border-[#ebedf2] md:flex-nowrap md:justify-between">
                <ul className="overflow-y-auto whitespace-nowrap  font-semibold dark:border-[#191e3a] sm:flex">
                    <li className="inline-block">
                        <button
                            onClick={() => toggleTabs('activity')}
                            className={`lg:text-md flex gap-2 border-b border-transparent p-4 text-xs hover:border-primary hover:text-primary ${
                                tabs === 'activity' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            Activity
                        </button>
                    </li>
                    {/* <li className="inline-block">
                        <button
                            onClick={() => toggleTabs('financials')}
                            className={`lg:text-md flex gap-2 border-b border-transparent p-4 text-xs hover:border-primary hover:text-primary ${
                                tabs === 'financials' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            Financials
                        </button>
                    </li> */}
                    <li className="inline-block">
                        <button
                            onClick={() => toggleTabs('filed')}
                            className={`lg:text-md flex gap-2 border-b border-transparent p-4 text-xs hover:border-primary hover:text-primary ${
                                tabs === 'filed' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            Filed
                        </button>
                    </li>
                    {/* <li className="inline-block">
                        <button
                            onClick={() => toggleTabs('mtdConnectionErrors')}
                            className={`lg:text-md flex gap-2 border-b border-transparent p-4 text-xs hover:border-primary hover:text-primary ${
                                tabs === 'mtdConnectionErrors' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            MTD Connection Errors
                        </button>
                    </li> */}
                </ul>
                {tabs === 'activity' && (
                    <div className="flex items-center justify-end gap-4  p-1">
                {/* <button className="btn bg-white shadow-none dark:bg-black">Share Feedback</button> */}
                {tax_settings?.online_filings ? <CreateVatReturnOnline_hmrc/> : <CreateVatReturn />}
            </div>
)}


            </div>
            <div>
                {tabs === 'filed' && (
                    <>
                        <Suspense fallback={<Loader />}>
                            <FiledHRMC tax_settings={tax_settings} />
                        </Suspense>
                    </>
                )}
            </div>
            <div>
                {tabs === 'activity' && (
                    <>
                        <Suspense fallback={<Loader />}>
                            <Vat_returns_main tax_settings={tax_settings} />
                        </Suspense>
                    </>
                )}
            </div>
        </div>
    );
}
