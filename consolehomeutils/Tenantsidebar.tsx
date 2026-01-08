'use client';
import React, { useState } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'tippy.js/dist/tippy.css';
import 'react-quill/dist/quill.snow.css';
import Link from 'next/link';
// import User1 from '@/people-utils/Components/svg/user/User1';
// import User2 from '@/people-utils/Components/svg/user/User2';
// import User4 from '@/people-utils/Components/svg/user/User4';
// import User6 from '@/people-utils/Components/svg/user/User6';
// import User7 from '@/people-utils/Components/svg/user/User7';
// import User8 from '@/people-utils/Components/svg/user/User8';
// import User9 from '@/people-utils/Components/svg/user/User9';
// import User10 from '@/people-utils/Components/svg/user/User10';
// import User11 from '@/people-utils/Components/svg/user/User11';
// import User12 from '@/people-utils/Components/svg/user/User12';
// import User13 from '@/people-utils/Components/svg/user/User13';
// import User14 from '@/people-utils/Components/svg/user/User14';
// import User5 from '@/people-utils/Components/svg/user/User5';
// import User3 from '@/people-utils/Components/svg/user/User3';
// import SettingsSvg from '@/people-utils/Components/svg/SettingsSvg';
import Profilehome from '@/components/icon/subsidebar/Profilehome';
import Brandinghome from '@/components/icon/subsidebar/Brandinghome';
import Domainshome from '@/components/icon/subsidebar/Domainshome';
import EMAILSVGSIDEBAR from '@/components/icon/subsidebar/EMAILSVGSIDEBAR';
import Brancheshome from '@/components/icon/subsidebar/Brancheshome';
import Currencies from '@/components/icon/subsidebar/Currencies';
import Approvalshome from '@/components/icon/subsidebar/Approvalshome';
// svgs


const Tenantsidebar = () => {
    const [selectedTab, setSelectedTab] = useState('personal');

    const links = [
        { url: '#', name: 'Profile', slug: 'personal', svg: <Profilehome className="h-5 w-5 shrink-0" /> },
        { url: '#', name: 'Branding', slug: 'job', svg: <Brandinghome className="h-5 w-5 shrink-0" /> },
        { url: '#', name: 'Domains', slug: 'financial', svg: <Domainshome className="h-5 w-5 shrink-0" /> },
        { url: '#', name: 'Emails', slug: 'docs', svg: <EMAILSVGSIDEBAR className="h-5 w-5 shrink-0" /> },
        { url: '#', name: 'Branches', slug: 'compliance', svg: <Brancheshome className="h-5 w-5 shrink-0" /> },
        { url: '#', name: 'Currencies', slug: 'benefits', svg: <Currencies className="h-5 w-5 shrink-0" /> },
        { url: '#', name: 'Approvals', slug: 'review', svg: <Approvalshome className="h-5 w-5 shrink-0" /> },

    ];

    return (
        <div>
            <div
                className={`panel dark:gray-50 absolute z-10 hidden h-full w-[250px] max-w-full flex-none space-y-3 overflow-hidden p-4  xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md `}
            >
                <div className="flex h-full flex-col pb-16 sm:h-[calc(100vh_-_200px)]">
                    <div className="pb-5">
                        <button className="btn btn-primary w-full" type="button">
                            Workspace
                        </button>
                    </div>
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

                    <div className="absolute bottom-0 w-full p-4 ltr:left-0 rtl:right-0">
                        <button
                            type="button"
                            className="group flex w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary"
                        >
                            <div className="flex items-center">
                                {/* <SettingsSvg /> */}
                                <div className="ltr:ml-3 rtl:mr-3">Sales Settings</div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tenantsidebar;
