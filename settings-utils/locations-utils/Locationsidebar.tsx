'use client';
import React, { useState } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'tippy.js/dist/tippy.css';
import 'react-quill/dist/quill.snow.css';
import Link from 'next/link';

import Sitesvgsidebar from './location-svg/Sitesvgsidebar';


import Preferredsvgsidebar from './location-svg/Preferredsvgsidebar';
import Notesvgsidebar from './location-svg/Notesvgsidebar';
import Positionsvgsidebar from './location-svg/Positionsvgsidebar';
import Locationsvgsidebar from './location-svg/Locationsvgsidebar';
import Incidentsvgsidebvar from './location-svg/Incidentsvgsidebvar';
import Contactsvgsidebar from './location-svg/Contactsvgsidebar';
import Rolesvgsidebar from './location-svg/Rolesvgsidebar';
import Clocksvgsidebart from './location-svg/Clocksvgsidebart';
import Documentsvgsidebar from './location-svg/Documentsvgsidebar';

const Locationsidebar = ({ orgid }) => {
    const [selectedTab, setSelectedTab] = useState('product');

    const links = [
        { url: `/${orgid}/settings/locations/site-details`, name: 'Site Details', slug: 'site', svg: <Sitesvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `/${orgid}/settings/locations/contact`, name: 'Contact', slug: 'contact', svg: <Contactsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `/${orgid}/inventory/items/new-product/description`, name: 'Preferred Staff', slug: 'staff', svg: <Preferredsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `/${orgid}/inventory/items/new-product/parameters`, name: 'Notes', slug: 'Notes', svg: <Notesvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `/${orgid}/inventory/items/new-product/photos`, name: 'Site Positions', slug: 'positions', svg: <Positionsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `/${orgid}/inventory/items/new-product/variants`, name: 'Location / Checkpoints', slug: 'checkpoints', svg: <Locationsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `/${orgid}/inventory/items/new-product/channels-data`, name: 'Incident Report', slug: 'incident', svg: <Incidentsvgsidebvar className="h-5 w-5 shrink-0" /> },
        { url: `/${orgid}/inventory/items/new-product/relationship`, name: 'Role Template', slug: 'template', svg: <Rolesvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `/${orgid}/inventory/items/new-product/channels-data`, name: 'Clock in Questions', slug: 'clock', svg: <Clocksvgsidebart className="h-5 w-5 shrink-0" /> },
        { url: `/${orgid}/inventory/items/new-product/relationship`, name: 'Sites Documents', slug: 'documents', svg: <Documentsvgsidebar className="h-5 w-5 shrink-0" /> },
    ];

    return (
        <div>
            <div
                className={`panel dark:gray-50 absolute z-10 hidden h-full w-[250px] max-w-full flex-none space-y-3 overflow-hidden p-4  xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md `}
            >
                <div className="flex h-full flex-col pb-16 sm:h-[calc(100vh_-_300px)]">
                    <div className="pb-5">
                        <button className="btn btn-primary w-full" type="button">
                            Add New Site
                        </button>
                    </div>
                    <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                        <div className="space-y-1">
                            {links.map((link, i) => (
                                <Link
                                    href={link?.url ? link?.url : '#'}
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        selectedTab === link.slug ? 'bg-gray-100 font-bold text-primary dark:bg-[#181F32] dark:text-primary' : ''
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
                </div>
            </div>
        </div>
    );
};

export default Locationsidebar;
