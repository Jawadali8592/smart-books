'use client';
import React from 'react';
import Dropdown from '@/components/dropdown';
import { downloadIcon, small_bottom_arrow } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { useSelector } from 'react-redux';
import IconPrinter from '@/components/icon/icon-printer';
import print_report_hook from '@/books-utilities/context/print_report_states';
import IconCaretDown from '@/components/icon/icon-caret-down';

const PrintPdfDropdownExpense = ({ expenseinfo }) => {
    const { current_print_report, set_current_print_report } = print_report_hook();
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const printCreditNotefn = () => {
        set_current_print_report(!current_print_report);
    };
    return (
        <>
            <div className="dropdown">
                <Dropdown
                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                        btnClassName="m-1  flex gap-1 cursor-pointer items-center justify-start border dark:text-dark-light rounded-md p-2 px-3 hover:border-primary hover:text-primary focus:border-primary focus:text-primary dropdown-toggle"
                        button={
                            <>
                                <span className="">{downloadIcon}</span>
                                Download
                                <IconCaretDown/>
                            </>
                        }
                >
                    <ul className="!min-w-[170px]">
                        <li className='rounded-[6px] group  hover:bg-primary'>
                            <button
                            className=' group-hover:text-white dark:text-dark-light' 
                                type="button"
                                onClick={() => {
                                    printCreditNotefn();
                                }}
                            >
                                {' '}
                                <IconPrinter className="mr-2 h-4 w-4" /> Print
                            </button>
                        </li>
                    </ul>
                </Dropdown>
            </div>
        </>
    );
};

export default PrintPdfDropdownExpense;
