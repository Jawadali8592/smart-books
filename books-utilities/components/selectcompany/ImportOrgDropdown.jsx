'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';

import React from 'react';
import Link from 'next/link';

const ImportOrgDropdown = ({ id }) => {
    const appsOptions = [
        // {
        //     name: 'CRM',
        //     url: '/crm',
        // },
        // {
        //     name: 'Sign',
        //     url: '/sign',
        // },
        // {
        //     name: 'Connect',
        //     url: '/connect',
        // },
        {
            name: 'Smartbooks',
            url: '',
        },
    ];

    return (
        <div>
            <div className="dropdown">
                <Dropdown
                    btnClassName="border px-3 py-2 rounded-lg bg-[#4361ee] text-white"
                    button={
                        <>
                            Access
                            <span>
                                <IconCaretDown className="inline-block ltr:ml-1 rtl:mr-1" />
                            </span>
                        </>
                    }
                >
                    <ul className="!min-w-[170px]">
                        {appsOptions?.map((items, index) => (
                            <div key={index}>
                                <Link className="block w-full" href={`${items?.url}/${id}/org/create`}>
                                    <li>
                                        <button type="button">{items?.name}</button>
                                    </li>
                                </Link>
                            </div>
                        ))}
                    </ul>
                </Dropdown>
            </div>
        </div>
    );
};

export default ImportOrgDropdown;
