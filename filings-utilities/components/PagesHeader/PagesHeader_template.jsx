'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Image from 'next/image';
import React from 'react';
import { useSelector } from 'react-redux';

const PagesHeader_template = () => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    return (
        <>
            <div className=" flex mb-4 w-full flex-wrap justify-center gap-4 rounded-md border dark:border-dark border-slate-50 bg-white px-3 py-4 shadow-sm dark:bg-dark-dark-light sm:justify-between md:p-8">
                <div className="flex flex-wrap items-center gap-4">
                    <h1 className=" font-bold text-light_black  text-[18px] dark:text-dark-light">VAT Returns </h1>
                    <Image cla src={'/books/assets/images/fillings/makingdigitalta.webp'} alt="Image" width={165} height={34} className="flex-shrink-0 dark:hidden  object-contain" />
                    <Image  src={'/books/assets/images/fillings/darkmtdlogo.webp'} alt="Image" width={165} height={34} className="flex-shrink-0 dark:block  hidden  object-contain" />
                
                
                </div>
                {/* <div className="flex flex-wrap items-center gap-4">
                    <Dropdown
                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                        btnClassName="btn btn-outline-primary dropdown-toggle"
                        button={
                            <>
                                Edit VAT
                                <span>
                                    <IconCaretDown className="inline-block ltr:ml-1 rtl:mr-1" />
                                </span>
                            </>
                        }
                    >
                        <ul className="!min-w-[200px] bg-white p-2 dark:bg-black">
                            <li className="rounded-md p-2 hover:bg-primary hover:bg-opacity-10">
                                <button type="button">Edit settings</button>
                            </li>
                            <li className="rounded-md p-2 hover:bg-primary hover:bg-opacity-10">
                                <button type="button">Edit rates</button>
                            </li>
                        </ul>
                    </Dropdown>
                    <button type="button" className="btn btn-outline-primary">
                        Add tax
                    </button>
                </div> */}
            </div>
        </>
    );
};

export default PagesHeader_template;
