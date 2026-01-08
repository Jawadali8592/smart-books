'use client';
import React, { useState } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'tippy.js/dist/tippy.css';
import 'react-quill/dist/quill.snow.css';
import Link from 'next/link';
import Accountdetailsvgsidebar from './svg/Accountdetailsvgsidebar';
import Brandingsvgsidebar from './svg/Brandingsvgsidebar';
import Currenciessvgsidebar from './svg/Currenciessvgsidebar';




const Settingsidebar = () => {
    const [selectedTab, setSelectedTab] = useState('details');

    const links = [
        { url: 'account-details', name: 'Account Details', slug: 'details', svg: <Accountdetailsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: 'branding', name: 'Branding', slug: 'branding', svg: <Brandingsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: 'currencies', name: 'Currencies', slug: 'currencies', svg: <Currenciessvgsidebar className="h-5 w-5 shrink-0" /> },
        // { url: '#', name: 'Branches', slug: 'branches', svg: <Currenciessvgsidebar className="h-5 w-5 shrink-0" />  },
        // { url: '#', name: 'Approvals', slug: 'approvals', svg: <Currenciessvgsidebar className="h-5 w-5 shrink-0" /> },
        
    ];

    return (
        <div>
            <div
                className={`panel dark:gray-50 absolute z-10 hidden h-full w-[250px] max-w-full flex-none space-y-3 overflow-hidden p-4  xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md `}
            >
                <div className="flex h-full flex-col pb-16 sm:h-[calc(100vh_-_300px)]">
                    {/* <div className="pb-5">
                        <button className="btn btn-primary w-full" type="button">
                            New Contact
                        </button>
                    </div> */}
                    <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                        <div className="space-y-1">
                            {links.map((link, i) => (
                                <Link
                                    href={link?.url ? link?.url : '#'}
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        selectedTab === link.slug ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    }`}
                                    onClick={() => {
                                        setSelectedTab(link.slug);
                                    }}
                                >
                                    <div className="flex items-center">
                                        {link.svg}
                                        <div className="ltr:ml-3 rtl:mr-3">{link.name}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </PerfectScrollbar>

                    {/* <div className="absolute bottom-0 w-full p-4 ltr:left-0 rtl:right-0">
                        <button
                            type="button"
                            className="group flex w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary"
                        >
                            <div className="flex items-center">
                              
                                <div className="ltr:ml-3 rtl:mr-3">Sales Settings</div>
                            </div>
                        </button>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default Settingsidebar;
