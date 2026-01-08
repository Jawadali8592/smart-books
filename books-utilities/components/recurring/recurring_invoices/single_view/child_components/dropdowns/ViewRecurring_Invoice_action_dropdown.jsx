'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import React from 'react';
import { useSelector } from 'react-redux';

import Pause_resume_invoice from './Pause_resume_invoice';

const ViewRecurring_Invoice_action_dropdown = ({ invoice }) => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    return (
        <div className="dropdown">
            <Dropdown
                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                btnClassName=" dropdown-toggle"
                button={
                    <>
                        <svg height="15" width="4" fill="none" viewBox="0 0 4 15" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M2.1155 3.41683C1.74648 3.41683 1.39258 3.27023 1.13165 3.0093C0.870712 2.74837 0.724121 2.39446 0.724121 2.02545C0.724121 1.65643 0.870712 1.30253 1.13165 1.04159C1.39258 0.780659 1.74648 0.634068 2.1155 0.634068C2.48452 0.634068 2.83842 0.780659 3.09935 1.04159C3.36029 1.30253 3.50688 1.65643 3.50688 2.02545C3.50688 2.39446 3.36029 2.74837 3.09935 3.0093C2.83842 3.27023 2.48452 3.41683 2.1155 3.41683ZM2.1155 8.98234C1.74648 8.98234 1.39258 8.83575 1.13165 8.57481C0.870712 8.31388 0.724121 7.95998 0.724121 7.59096C0.724121 7.22194 0.870712 6.86804 1.13165 6.60711C1.39258 6.34617 1.74648 6.19958 2.1155 6.19958C2.48452 6.19958 2.83842 6.34617 3.09935 6.60711C3.36029 6.86804 3.50688 7.22194 3.50688 7.59096C3.50688 7.95998 3.36029 8.31388 3.09935 8.57481C2.83842 8.83575 2.48452 8.98234 2.1155 8.98234ZM2.1155 14.5479C1.74648 14.5479 1.39258 14.4013 1.13165 14.1403C0.870712 13.8794 0.724121 13.5255 0.724121 13.1565C0.724121 12.7875 0.870712 12.4336 1.13165 12.1726C1.39258 11.9117 1.74648 11.7651 2.1155 11.7651C2.48452 11.7651 2.83842 11.9117 3.09935 12.1726C3.36029 12.4336 3.50688 12.7875 3.50688 13.1565C3.50688 13.5255 3.36029 13.8794 3.09935 14.1403C2.83842 14.4013 2.48452 14.5479 2.1155 14.5479Z"
                                fill="currentColor"
                            />
                        </svg>
                    </>
                }
            >
                <ul className="!min-w-[170px] mt-6 ">
                    <li className='hover:bg-primary mx-2 hover:!text-white rounded-[6px]'>
                        <Pause_resume_invoice invoice={invoice} />
                    </li>
                    {/* <li>
                        <button type="button">Another action</button>
                    </li>
                    <li>
                        <button type="button">Something else here</button>
                    </li>
                    <li>
                        <button type="button">Separated link</button>
                    </li> */}
                </ul>
            </Dropdown>
        </div>
    );
};

export default ViewRecurring_Invoice_action_dropdown;
