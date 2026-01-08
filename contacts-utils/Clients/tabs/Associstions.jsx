'use client';
import LinkGoToSvg from '@/components/icon/LinkGoToSvg';
import PlusMailSvg from '@/console-utilities/components/Email/mailsvgs/PlusMailSvg';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

export default function Associstions({ setTabs, watch, control, org_id, setValue, register, errors }) {
    const [data, setData] = useState([
        {
            name: 'Companies',
            list: [],
            placeholder: {
                name: 'Secure Security Guards Ltd',
                link: '#',
                linkname: 'Securesecurityguards.com',
            },
            onclick: () => {},
        },
        {
            name: 'Contacts',
            list: [],
            onclick: () => {},
        },
        {
            name: 'Deal',
            list: [],
            onclick: () => {},
        },
        {
            name: 'Tickets',
            list: [],
            onclick: () => {},
        },
    ]);

    return (
        <div className="p-[24px]">
            <h2 className="text-[18px] font-[700] text-[#0E1726]">Associstions</h2>
            <div className="mt-5">
                {data.map((item, i) => (
                    <div key={i} className="mt-4">
                        <div className="flex items-start justify-between gap-4">
                            <p className="font-bold text-primary">
                                {item.name} ({item.list.length})
                            </p>
                            <button className="flex items-center gap-1" type="button" onClick={item.onclick}>
                                <PlusMailSvg /> <p>Add</p>
                            </button>
                        </div>
                        <div className="mt-2  min-h-[110px] rounded-md border p-2 md:p-4">
                            {item.list.length > 0
                                ? ''
                                : item?.placeholder && (
                                      <div>
                                          <span className="bg-primary bg-opacity-5 p-1 px-2 text-primary">Primary</span>
                                          <p className="mt-3 font-semibold text-primary">{item?.placeholder.name}</p>
                                          <Link href={item?.placeholder?.link ? item?.placeholder?.link : '#'} className="flex items-center gap-2 font-semibold text-white-dark" legacybehavior>
                                              {item?.placeholder.linkname} <LinkGoToSvg className="h-3 w-3" />
                                          </Link>
                                      </div>
                                  )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
