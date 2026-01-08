'use client';
import { bt } from './SVG';
import CUSTOMIZE from './CUSTOMAIZE';
import CLOCK from './CLOCK';
import SHARE from './SHARE';
import { clock, closeround, custom, dropdownsvg, share } from './SVG';
import { useSelector } from 'react-redux';
import React, { useState } from 'react';
import Link from 'next/link';

import Dropdown from '@/components/dropdown';
import print_report_hook from '@/books-utilities/context/print_report_states';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { manual_journals_page_path, reports_page_path } from '@/books-utilities/links/ALL_links';
import main_url_hook from '@/books-utilities/context/main_url_states';

export default function BUSSINESSOVERVIEW({ text = '',name='Business Overview', showall = true }) {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const [isModalOpen2, setIsModalOpen2] = useState(false);

    const openModal = () => {
        setIsModalOpen2(true);
    };

    const closeModal = () => {
        setIsModalOpen2(false);
    };

    const [isModalOpen3, setIsModalOpen3] = useState(false);

    const openModal3 = () => {
        setIsModalOpen3(true);
    };

    const closeModal3 = () => {
        setIsModalOpen3(false);
    };

    const [isModalOpen4, setIsModalOpen4] = useState(false);

    const openModal4 = () => {
        setIsModalOpen4(true);
    };

    const closeModal4 = () => {
        setIsModalOpen4(false);
    };
    const { main_url } = main_url_hook();
    const { current_print_report, set_current_print_report } = print_report_hook();

    return (
        <div className="">
            <div className=" flex w-full flex-wrap items-center justify-between rounded-md bg-[#4361EE12] pr-2">
                <div className="flex gap-3 p-6">
                    <div className="w-fit rounded-[6px] bg-primary p-5">{bt}</div>
                    <div>
                        <h3 className="text-[14px] font-bold text-[#888EA8] dark:text-dark-light">{name}</h3>

                        <h3 className="mt-2 text-[14px] font-bold text-[#888EA8]">
                            <span className="text-primary ">{text}</span>
                        </h3>
                    </div>
                </div>

                <div>
                    <div className=" flex  items-center gap-3 px-4 md:mt-0 md:flex-nowrap md:px-6 xl:px-0">
                        {/* {showall && (
                            <>
                                {' '}
                                <div onClick={openModal} className="cursor-pointer rounded-full bg-[#E0E6ED]  p-2">
                                    {custom}
                                </div>
                        
                                <CUSTOMIZE isOpen={isModalOpen2} onClose={closeModal} />
                                <div onClick={openModal3} className="rounded-full bg-[#E0E6ED] p-2">
                                    {clock}
                                </div>
                                <CLOCK isOpen={isModalOpen3} closeModal3={closeModal3} />
                            </>
                        )}

                        <div onClick={openModal4} className="rounded-full bg-[#E0E6ED] p-2">
                            {share}
                        </div>

                        <SHARE isOpen={isModalOpen4} closeModal4={closeModal4} /> */}

                        {/* <div    className="flex items-center gap-1 rounded-[6px] border border-primary p-2 px-4 text-[14px] font-medium text-primary">Export{dropdownsvg}</div> */}

                        <div className="dropdown flex p-4">
                            <Dropdown
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="z-0"
                                button={
                                    <>
                                        <div className="relative flex items-center gap-1 rounded-[6px] border border-primary p-2 px-4 text-[14px] font-medium text-primary">Export{dropdownsvg}</div>
                                    </>
                                }
                            >
                                <ul className="absolute -right-14 !min-w-[200px] ">
                                    {/* <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"> */}
                                    <div className="px-2 py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                        <button
                                            onClick={() => {
                                                set_current_print_report(!current_print_report);
                                            }}
                                            className="block w-full dark:text-dark-light rounded-[6px] px-4 py-2.5 text-left text-sm  text-gray-700 hover:bg-primary hover:font-medium hover:text-white"
                                            role="menuitem"
                                        >
                                            PDF
                                        </button>
                                        {/* <a href="#" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary  rounded-[6px] hover:font-medium hover:text-white" role="menuitem">
                                            XLSX (Microsoft Excel)
                                        </a>
                                        <a href="#" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary  rounded-[6px] hover:font-medium hover:text-white" role="menuitem">
                                            XLS (Microsoft Excel)
                                        </a>
                                        <a href="#" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary  rounded-[6px] hover:font-medium hover:text-white" role="menuitem">
                                            Export to Bryxo Sheet
                                        </a> */}
                                        {/* <div className="border-t border-gray-200"></div> */}
                                        <button
                                            onClick={() => {
                                                set_current_print_report(!current_print_report);
                                            }}
                                            className="block w-full dark:text-dark-light rounded-[6px] px-4 py-2.5 text-left text-sm  text-gray-700 hover:bg-primary hover:font-medium hover:text-white"
                                            role="menuitem"
                                        >
                                            print
                                        </button>
                                        {/* <a href="#" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary  rounded-[6px] hover:font-medium hover:text-white" role="menuitem">
                                            Print Preference
                                        </a> */}
                                    </div>
                                    {/* </div> */}
                                </ul>
                            </Dropdown>
                        </div>
                        <div className="pr-3">
                            <DynamicLinkCover className={''} link={main_url + reports_page_path}>
                                {closeround}
                            </DynamicLinkCover>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
