'use client';
import Link from 'next/link';
import React, { Suspense, useState } from 'react';
import SettingsSideBar from './SettingsSideBar';
import VatSettingsContent from './vat_settings/VatSettingsContent';
import VATRates from './vatrates/VATRates';
import SettingsHeader from './SettingsHeader';
import dynamic from 'next/dynamic';
import { Loader } from '@mantine/core';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';

const Vat_FilingsSettings = dynamic(() => import('./vat_filings_settings/Vat_FilingsSettings'), {
    ssr: false,
});

export default function Setting_main_layout() {
    const [selectedTab, setSelectedTab] = useState('rates');
    const [addTax, setAddTax] = useState(false);

    return (
        <div className="p-6">
            <div className="flex items-center justify-between  gap-4 ">
                <ul className=" flex items-center space-x-2 text-[14px] font-[600] rtl:space-x-reverse ">
                    <li>
                        <Link href="/" className="text-primary hover:underline">
                            Settings
                        </Link>
                    </li>
                    <li className="text-light_grey before:content-['.'] ltr:before:mr-2 rtl:before:ml-2">
                        <span>VAT</span>
                    </li>
                </ul>

                <DynamicLinkCover link={'/home'} applybaseurl={true} className={'btn btn-danger btn-sm shadow-none'}>
                    Close Settings
                </DynamicLinkCover>
            </div>

            <div className="mt-5 flex   w-full">
                <div className="">
                    <SettingsSideBar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
                </div>
                <div className=" ml-3  w-full pl-2">
                    <SettingsHeader add={selectedTab === 'rates'} addTax={addTax} setAddTax={setAddTax} />

                    <div className="  h-full w-full flex-1 ">
                        {selectedTab === 'rates' && (
                            <div className="h-fit  bg-white p-2 pb-5 shadow-sm dark:bg-black">
                                <VATRates />
                            </div>
                        )}
                        {selectedTab === 'settings' && (
                            <div className="h-fit  max-w-[820px] bg-white p-2 pb-5 dark:bg-black">
                                <VatSettingsContent />
                            </div>
                        )}
                        {selectedTab === 'filing' && (
                            <div className="h-full p-2  pb-5">
                                <Suspense fallback={<Loader />}>
                                    <Vat_FilingsSettings />
                                </Suspense>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
