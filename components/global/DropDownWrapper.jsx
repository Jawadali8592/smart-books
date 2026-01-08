"use client"
import React from 'react';

import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';

const DropDownWrapper = ({ iconOrText = 'dropdownText', children }) => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    return (
        <div className="dropdown">
            <Dropdown
                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                btnClassName="btn p-0 rounded-none border-0 shadow-none dropdown-toggle text-black dark:text-white-dark hover:text-primary dark:hover:text-primary"
                button={iconOrText}
            >
                <ul className="!min-w-[170px]">{children}</ul>
            </Dropdown>
        </div>
    );
};

export default DropDownWrapper;
