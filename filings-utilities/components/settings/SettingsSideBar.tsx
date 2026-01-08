'use client';
import React from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'tippy.js/dist/tippy.css';
import 'react-quill/dist/quill.snow.css';
import Vatsvgsidebar from './vatrates/vatsvg/Vatsvgsidebar';
import Vatratesvgsidebar from './vatrates/vatsvg/Vatratesvgsidebar';
import Makingtaxdigital from './vatrates/vatsvg/Makingtaxdigital';

const SettingsSideBar = ({ setSelectedTab, selectedTab }) => {
    const links = [
        { name: 'VAT', slug: 'settings',svg:<Vatsvgsidebar/> },
        { name: 'Making Tax Digital for VAT ', slug: 'filing',svg:<Makingtaxdigital/> },
        { name: 'VAT Rates', slug: 'rates',svg:<Vatratesvgsidebar/> },
    ];

    return (
        <div>
            <div
                className={`panel dark:gray-50 absolute z-10 hidden h-full w-[250px] max-w-full flex-none space-y-3 overflow-hidden p-4  xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md `}
            >
                <div className="flex h-full flex-col pb-16 sm:h-[calc(100vh_-_300px)]">
                    <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                        <div className='btn btn-primary'>Tax Manager</div>
                        <div className="space-y-1 mt-3">
                            {links.map((link, i) => (
                                <button
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        selectedTab === link.slug ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    } `}
                                    onClick={() => {
                                        setSelectedTab(link.slug);
                                    }}
                                >
                                    <div className="flex items-center">
                                        <div>{link.svg}</div>
                                        <div className="ltr:ml-3 rtl:mr-3">{link.name}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </PerfectScrollbar>
                </div>
            </div>
        </div>
    );
};

export default SettingsSideBar;
