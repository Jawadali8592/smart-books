'use client';
import React from 'react';
import Dropdown from '@/components/dropdown';
import { downloadIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { useSelector } from 'react-redux';
import IconPrinter from '@/components/icon/icon-printer';
import print_report_hook from '@/books-utilities/context/print_report_states';
import IconCaretDown from '@/components/icon/icon-caret-down';

const PrintAndPdf_PaymentDropdown = ({ payment }) => {
    const { current_print_report, set_current_print_report } = print_report_hook();
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const printPaymentfn = () => {
        set_current_print_report(!current_print_report);
    };
    return (
        <>
            <div className="dropdown">
                <Dropdown
                      placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                      btnClassName="m-1  flex gap-2  dark:text-dark-light cursor-pointer items-center justify-start rounded-md p-2 px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white dropdown-toggle"
                      button={
                          <>
                              <span className="">{downloadIcon}</span>
                              Download
                              <IconCaretDown/>
                          </>
                      }
                >
                    <ul className="!min-w-[170px] p-2">
                        <li className='mx-2 '>
                            <button
                                type="button"
                                className='hover:!text-white hover:!bg-primary  rounded-[6px]'
                                onClick={() => {
                                    printPaymentfn();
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

export default PrintAndPdf_PaymentDropdown;
