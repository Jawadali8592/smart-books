'use client';
import React from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'tippy.js/dist/tippy.css';
// import 'react-quill-new/dist/quill.snow.css';

import Productsvgsidebar from '../svg/Productsvgsidebar';
import Salessvgsidebar from '../svg/Salessvgsidebar';
import Descriptionsvgsidebar from '../svg/Descriptionsvgsidebar';
import Parametersvgsidebar from '../svg/Parametersvgsidebar';
import Photosvgsidebar from '../svg/Photosvgsidebar';
import Variantssvgsidebar from '../svg/Variantssvgsidebar';
import Channelsvgsidebar from '../svg/Channelsvgsidebar';
import Relationshipsvgsidebar from '../svg/Relationshipsvgsidebar';

// svgs

const InventoryAddSidebar = ({ setSelectedTab, selectedTab }) => {


    const links = [
        {  name: 'Product', slug: 'product', svg: <Productsvgsidebar className="h-5 w-5 shrink-0" /> },
        {  name: 'Sales and warehouse', slug: 'sales', svg: <Salessvgsidebar className="h-5 w-5 shrink-0" /> },
        {  name: 'Descriptions', slug: 'descriptions', svg: <Descriptionsvgsidebar className="h-5 w-5 shrink-0" /> },
        {  name: 'Parameters', slug: 'parameters', svg: <Parametersvgsidebar className="h-5 w-5 shrink-0" /> },
        {  name: 'Photos', slug: 'photos', svg: <Photosvgsidebar className="h-5 w-5 shrink-0" /> },
        {  name: 'Variants', slug: 'variants', svg: <Variantssvgsidebar className="h-5 w-5 shrink-0" /> },
        {  name: 'Channels data', slug: 'channels', svg: <Channelsvgsidebar className="h-5 w-5 shrink-0" /> },
        {  name: 'Relationships', slug: 'relationships', svg: <Relationshipsvgsidebar className="h-5 w-5 shrink-0" /> },
    ];



    return (
        <div>
            <div
                className={`panel dark:gray-50 absolute z-10 hidden h-[700px] w-[250px] max-w-full flex-none space-y-3 overflow-hidden p-4  xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md `}
            >
                <div className="flex h-[600px] flex-col pb-16">
                    {/* <div className="pb-5">
                        <button className="btn btn-primary w-full" type="button">
                            One-on-One
                        </button>
                    </div> */}
                    <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                        <div className="space-y-1">
                            {links.map((link, i) => (
                                <button
                                    type="button"
                                    key={i}
                                    disabled={link?.disbale}
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        selectedTab === link.slug ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    } ${link?.disbale ? 'cursor-not-allowed' : ''} `}
                                    onClick={() => {
                                        setSelectedTab(link.slug);
                                    }}
                                >
                                    <div className="flex items-center">
                                        {link.svg}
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

export default InventoryAddSidebar;
