'use client';
import React from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { referfriend } from '@/signutils/utils/SVG';





const Mianpage = () => {
    const myapps = [
        {
            logo: '/console-logos/smartbooks.png',
            desc: 'Revolutionize your accounting with Bryxo SmartBooks.',
            url: '/books',
        },

        {
            logo: '/console-logos/pm.png',
            desc: 'Automate your administration with practice management.',
            url: '#',
        },
        {
            logo: '/console-logos/connect.png',
            desc: 'Comprehensive VoIP phone system for enterprise & small business. ',
            url: '#',
        },
    ];
    const AppsAndProducts = [
        {
            logo: '/console-logos/on.png',
            desc: 'Automate your administration with practice management.',
            url: '',
        },
        {
            logo: '/console-logos/people.png',
            desc: 'People eliminates the friction from running a business.',
            url: '',
        },
        {
            logo: '/console-logos/rs.png',
            desc: 'Efficiently manage your sponsorship compliance with our all-in-one UKVI Home.',
            url: '',
        },
        {
            logo: '/console-logos/insight.png',
            desc: 'Free company information including registered office address.',
            url: '/insights/books',
        },
        {
            logo: '/console-logos/blaze.png',
            desc: 'Make attractive, professional Invoices in a single click with the invoice generator.',
            url: '',
        },
        {
            logo: '/console-logos/dt.png',
            desc: 'Make attractive, professional Invoices in a single click with the invoice generator.',
            url: '',
        },
    ];

    const MoreFromBryxo = [
        {
            logo: '/console-logos/bp.png',
            desc: 'Free company information including registered office address.',
            url: '',
        },
        {
            logo: '/console-logos/invoicehub.png',
            desc: 'Make attractive, professional Invoices in a single click with the invoice generator.',
            url: '',
        },

        {
            logo: '/console-logos/bm.png',
            desc: 'Free company information including registered office address.',
            url: '',
        },
        {
            logo: '/console-logos/mis.png',
            desc: 'Free company information including registered office address.',
            url: '',
        },
        {
            logo: '/console-logos/bryxoMain.png',
            desc: 'Make attractive, professional Invoices in a single click with the invoice generator.',
            url: '',
        },

        {
            logo: '/console-logos/api.png',
            desc: 'Free company information including registered office address.',
            url: '',
        },
        {
            logo: '/console-logos/mis.png',
            desc: 'Free company information including registered office address.',
            url: '',
        },
        {
            logo: '/console-logos/bryxoMain.png',
            desc: 'Make attractive, professional Invoices in a single click with the invoice generator.',
            url: '',
        },

        {
            logo: '/console-logos/api.png',
            desc: 'Free company information including registered office address.',
            url: '',
        },
        {
            logo: '/console-logos/mis.png',
            desc: 'Free company information including registered office address.',
            url: '',
        },
        {
            logo: '/console-logos/bryxoMain.png',
            desc: 'Make attractive, professional Invoices in a single click with the invoice generator.',
            url: '',
        },

        {
            logo: '/console-logos/api.png',
            desc: 'Free company information including registered office address.',
            url: '',
        },
    ];


    
        const [selectedItems, setSelectedItems] = useState([]);

    const handleCheckboxChange = (index) => {
        if (selectedItems.includes(index)) {
            setSelectedItems(selectedItems.filter((item) => item !== index));
        } else {
            setSelectedItems([...selectedItems, index]);
        }
    };

    return (
        <div className="rounded-2xl dark:bg-black bg-white p-7">
            <div className="mb-10">
                <div className="flex justify-end pb-5">
                <Link
                        href={selectedItems.length > 0 ? "/tag-partner/submit" : "#"}
                        className={`btn btn-primary flex w-fit gap-2 ${
                            selectedItems.length === 0 ? "pointer-events-none opacity-50" : ""
                        }`}
                    >
                        {referfriend}
                        Tag your Partner
                    </Link>
                </div>
                <h1 className="mb-10 text-xl font-bold text-[#2D2D63]">My Apps & Solutions</h1>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-4">
                    {myapps.map((value, index) => (
                        <div key={index} className="flex items-start gap-3 rounded-2xl border border-slate-200 px-6 py-3 shadow-sm hover:border-[#4361EE]">
                            <Link className="block w-full" href={value.url}>
                                <div className="w-full cursor-pointer     ">
                                    <div>
                                        <img src={value.logo} className="mb-3" alt="" />
                                    </div>
                                    <p>{value.desc}</p>
                                </div>
                            </Link>
                            <input  onChange={() => handleCheckboxChange(index)} type="checkbox" className="cursor-pointer" />
                        </div>
                    ))}
                </div>

                <div className="mt-6 h-[1px] w-full bg-[#E0E6ED]"></div>
                <h1 className="mb-10 mt-3 text-xl font-bold">Featured Products & Solutions</h1>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-4">
                    {AppsAndProducts.map((value, index) => (
                        <div key={index}>
                            <Link className="block w-full" href={value.url}>
                                <div className="cursor-pointer rounded-2xl border border-slate-200 px-6 py-3 shadow-sm hover:border-[#4361EE]">
                                    <div>
                                        <img src={value.logo} className="mb-3" alt="" />
                                    </div>
                                    <p>{value.desc}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-10">
                <h1 className="mb-10 text-xl font-bold">More from Bryxo</h1>
                <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-4">
                    {MoreFromBryxo.map((value, index) => (
                        <div key={index}>
                            <Link className="block w-full" href={value.url}>
                                <div key={index} className="cursor-pointer rounded-2xl border border-slate-200 px-6 py-3 shadow-sm hover:border-[#4361EE]">
                                    <div>
                                        <img src={value.logo} className="mb-3" alt="" />
                                    </div>
                                    <p>{value.desc}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <button className="rounded-lg bg-[#4361EE] px-4 py-2 text-white">All Apps</button>
            </div>
        </div>
    );
};

export default Mianpage;
