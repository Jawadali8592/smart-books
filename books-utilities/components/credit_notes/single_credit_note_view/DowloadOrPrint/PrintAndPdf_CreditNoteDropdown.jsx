'use client';
import React from 'react';
import Dropdown from '@/components/dropdown';
import { downloadIcon, small_bottom_arrow } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { useSelector } from 'react-redux';
import IconPrinter from '@/components/icon/icon-printer';
import print_report_hook from '@/books-utilities/context/print_report_states';
import IconCaretDown from '@/components/icon/icon-caret-down';

const PrintAndPdf_CreditNoteDropdown = ({ creditnote_info }) => {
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
                       btnClassName="m-1  flex gap-2 cursor-pointer items-center justify-start dark:text-dark-light  rounded-md p-2 px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white dropdown-toggle"
                       button={
                           <>
                               <span className="">{downloadIcon}</span>
                               Download
                               <IconCaretDown/>
                           </>
                       }
                >
                    <ul className="!min-w-[170px] ">
                        <li className='p-1'>
                            <button
                            className='border rounded-[6px] hover:!text-white hover:!bg-primary'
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

export default PrintAndPdf_CreditNoteDropdown;
