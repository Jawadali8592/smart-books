'use client';
import React, { useState } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'tippy.js/dist/tippy.css';
import 'react-quill/dist/quill.snow.css';
import Link from 'next/link';
import OverviewSvg from './svgs/OverviewSvg';
import ActicitesSvg from './svgs/ActicitesSvg';
import CommentsSvg from './svgs/CommentsSvg';
import TransectionsSvg from './svgs/TransectionsSvg';
import MailsSvg from './svgs/MailsSvg';
import StatementsSvg from './svgs/StatementsSvg';
import { usePathname } from 'next/navigation';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';

const ContactCustmerSideBar = () => {
    const pathname = usePathname();
    const newPath = pathname.split('/').slice(0, -1).join('/');
    const [selectedTab, setSelectedTab] = useState('overview');

    const links = [
        { url: `${newPath}/overview`, name: 'Overview', slug: 'overview', svg: <OverviewSvg className="h-5 w-5 shrink-0" /> },
        // { url: `${newPath}/activity-feed`, name: 'Activites', slug: 'activites', svg: <ActicitesSvg className="h-5 w-5 shrink-0" /> },
        // { url: `${newPath}/comments`, name: 'Comments', slug: 'comments', svg: <CommentsSvg className="h-5 w-5 shrink-0" /> },
        { url: `${newPath}/transactions`, name: 'Transactions', slug: 'transactions', svg: <TransectionsSvg className="h-5 w-5 shrink-0" /> },
        // { url: `${newPath}/mails`, name: 'Mails', slug: 'mails', svg: <MailsSvg className="h-5 w-5 shrink-0" /> },
        // { url: `${newPath}/uuid`, name: 'Statement', slug: 'statement', svg: <StatementsSvg className="h-5 w-5 shrink-0" /> },
    ];

    return (
        <div>
            <div
                className={`panel dark:gray-50 absolute z-10 hidden h-full w-[250px] max-w-full flex-none space-y-3 overflow-hidden p-4  xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md `}
            >
                <div className="flex h-full flex-col pb-16 sm:h-[calc(100vh_-_300px)]">
                    <div className="pb-5">
                        <button className="btn btn-primary w-full" type="button">
                            New Contact
                        </button>
                    </div>
                    <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                        <div className="space-y-1">
                            {links.map((link, i) => (
                                <DynamicLinkCover
                                    key={i}
                                    link={link?.url ? link?.url : '#'}
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        selectedTab === link.slug ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    }`}
                                >
                                    <div
                                        className="flex items-center"
                                        onClick={() => {
                                            setSelectedTab(link.slug);
                                        }}
                                    >
                                        {link.svg}
                                        <div className="ltr:ml-3 rtl:mr-3">{link.name}</div>
                                    </div>
                                </DynamicLinkCover>
                            ))}
                        </div>
                    </PerfectScrollbar>

                 
                </div>
            </div>
        </div>
    );
};

export default ContactCustmerSideBar;
