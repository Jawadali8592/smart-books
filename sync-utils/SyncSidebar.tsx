'use client';

import React, { useState } from 'react';

import PerfectScrollbar from 'react-perfect-scrollbar';
import 'tippy.js/dist/tippy.css';
import 'react-quill/dist/quill.snow.css';
import AllPeople from './svg/AllPeople';
import Link from 'next/link';
import PersonalSvg from './svg/PersonalSvg';
import OrgChart from './svg/OrgChart';
import Tracker from './svg/Tracker';
import Compliance from './svg/Compliance';
import Documents from './svg/Documents';
import Immigration from './svg/Immigration';
import Background from './svg/Background';
import Equipment from './svg/Equipment';
import Coworking from './svg/Coworking';
import Customsvg from './svg/Customsvg';

const SyncSidebar = () => {
    const [isShowMailMenu, setIsShowMailMenu] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedTab, setSelectedTab] = useState('personal');

    return (
        <div>
            <div className={`overlay absolute z-[5] hidden h-full w-full rounded-md bg-black/60 ${isShowMailMenu ? '!block xl:!hidden' : ''}`} onClick={() => setIsShowMailMenu(!isShowMailMenu)}></div>
            <div
                className={`panel dark:gray-50 absolute z-10 hidden h-full w-[250px] max-w-full flex-none space-y-3 overflow-hidden p-4 xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md ${
                    isShowMailMenu ? '!block' : ''
                }`}
            >
                <div className="flex h-full flex-col pb-16">
                  
                    <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                        <div className="space-y-1">
                            <Link
                                href={'/people'}
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'personal' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('personal');
                                }}
                            >
                                <div className="flex items-center">
                                    <PersonalSvg className="h-5 w-5 shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">BryxoApps</div>
                                </div>
                            </Link>
                            <Link
                                href={'/people/all'}
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'all' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('all');
                                }}
                            >
                                <div className="flex items-center">
                                    <AllPeople className="h-5 w-5 shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">Featured</div>
                                </div>
                                <div className="whitespace-nowrap rounded-md bg-primary-light px-2 py-0.5 font-semibold dark:bg-[#060818]">24</div>
                            </Link>

                            <Link
                                href={'/people/org'}
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'orgChart' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('orgChart');
                                }}
                            >
                                <div className="flex items-center">
                                    <OrgChart className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">All Apps</div>
                                </div>
                            </Link>

                            <Link
                                href={'/people/tracker'}
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'tracker' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('tracker');
                                }}
                            >
                                <div className="flex items-center">
                                    <Tracker className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">HRIS</div>
                                </div>
                            </Link>
                            <Link
                                href={'/people/compliance'}
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'compliance' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('compliance');
                                }}
                            >
                                <div className="flex items-center">
                                    <Compliance className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">ATS</div>
                                </div>
                            </Link>
                            <button
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'documents' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('documents');
                                }}
                            >
                                <div className="flex items-center">
                                    <Documents className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">Accounting</div>
                                </div>
                            </button>
                            <button
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'immigration' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('immigration');
                                }}
                            >
                                <div className="flex items-center">
                                    <Immigration className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">Ticketing</div>
                                </div>
                            </button>
                            <button
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'background' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('background');
                                }}
                            >
                                <div className="flex items-center">
                                    <Background className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">CRM</div>
                                </div>
                            </button>
                            <button
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'equipment' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('equipment');
                                }}
                            >
                                <div className="flex items-center">
                                    <Equipment className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">Marketing Automation</div>
                                </div>
                            </button>
                            <button
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'coworking' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('coworking');
                                }}
                            >
                                <div className="flex items-center">
                                    <Coworking className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">File Storage</div>
                                </div>
                            </button>




                            <button
                                type="button"
                                className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                    !isEdit && selectedTab === 'coworking' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                }`}
                                onClick={() => {
                                    setSelectedTab('coworking');
                                }}
                            >
                                <div className="flex items-center">
                                    <Customsvg className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">Custom Integrations</div>
                                </div>
                            </button>

                        </div>
                    </PerfectScrollbar>
                </div>
            </div>
        </div>
    );
};

export default SyncSidebar;
