'use client';
import React from 'react';
import Link from 'next/link';
import HomeHead from '@/components/Home/HomeHead';
import HomeQuickAccess from '@/components/Home/HomeQuickAccess';
import HomeNewsandUpdates from '@/components/Home/HomeNewsandUpdates';
import Logo1 from './logoSvgs/Logo1';
import Logo2 from './logoSvgs/Logo2';
import Logo3 from './logoSvgs/Logo3';
import Logo4 from './logoSvgs/Logo4';
import Logo5 from './logoSvgs/Logo5';
import Logo6 from './logoSvgs/Logo6';
import Logo7 from './logoSvgs/Logo7';
import Logo8 from './logoSvgs/Logo8';
import IconCaretDown from '@/components/icon/icon-caret-down';


const Apps = async ({ user_session  }) => {
    const AppsAndProducts = [
        // {
        //     logo: '/console-logos/smartbooks.png',
        //     desc: 'Revolutionize your accounting with Bryxo SmartBooks.',
        //     url: defaultCompanyId ? `/books/${defaultCompanyId}/home` : '/org/create',
        // },
        {
            head: 'SmartBooks',
            logo: <Logo1 />,
            desc: 'A comprehensive accounting solution for SMEs and accountants, offering invoicing, expense tracking, VAT, and tax compliance.',
            url: '/books',
        },

        {
            head: 'Practice Manager',
            logo: <Logo2 />,
            desc: 'A cloud-based practice management solution for accountants and legal practices',
            url: '',
        },
        {
            head: 'Connect',
            logo: <Logo3 />,
            desc: 'A unified communication platform for customer engagement, integrating channels like WhatsApp, email, SMS, and more.',
            url: '',
        },
        {
            head: 'Sign',
            logo: <Logo4 />,
            desc: 'A proposal and document management tool for legally binding electronic signatures with audit trails.',
            url: '',
        },
        {
            head: 'CRM',
            logo: <Logo5 />,
            desc: 'Convert more, build lasting relationships, and grow your business resiliently.',
            url: '',
        },
        {
            head: 'People',
            logo: <Logo6 />,
            desc: 'An HR platform that helps businesses manage payroll, employee records, performance reviews, compliance',
            url: '/people/overview',
        },
        {
            head: 'Assure',
            logo: <Logo7 />,
            desc: 'A compliance app designed to manage regulatory and legal compliance across different business areas.',
            url: '/insights/books',
        },
        {
            head: 'Pay',
            logo: <Logo8 />,
            desc: 'A payments platform for handling invoicing, billings, subscriptions, and financial transactions.',
            url: '',
        },
    ];

    // const MoreFromBryxo = [
    //     {
    //         logo: '/console-logos/bp.png',
    //         desc: 'Free company information including registered office address.',
    //         url: '',
    //     },
    //     {
    //         logo: '/console-logos/invoicehub.png',
    //         desc: 'Make attractive, professional Invoices in a single click with the invoice generator.',
    //         url: '',
    //     },

    //     {
    //         logo: '/console-logos/bm.png',
    //         desc: 'Free company information including registered office address.',
    //         url: '',
    //     },
    //     {
    //         logo: '/console-logos/mis.png',
    //         desc: 'Free company information including registered office address.',
    //         url: '',
    //     },
    //     {
    //         logo: '/console-logos/bryxoMain.png',
    //         desc: 'Make attractive, professional Invoices in a single click with the invoice generator.',
    //         url: '',
    //     },

    //     {
    //         logo: '/console-logos/api.png',
    //         desc: 'Free company information including registered office address.',
    //         url: '',
    //     },
    // ];


    return (
        <div className="rounded-2xl p-7">
            <HomeHead user={user_session || null} />
            <HomeQuickAccess />
            <div className="mt-10">
                <h1 className="mb-5 flex items-center gap-3 text-xl font-bold">
                    Discover what you can do <IconCaretDown />
                </h1>
                <div className="rounded-md border border-[#ebedf2] bg-white p-1 py-5 dark:border-[#191e3a] dark:bg-black md:p-4">
                    <div className="grid grid-cols-1 items-center justify-center gap-4 md:grid-cols-3 lg:grid-cols-4">
                        {AppsAndProducts.map((value, index) => (
                            <div key={index} className="h-full">
                                <Link className="block h-full w-full" href={value?.url ? value?.url : '#'}>
                                    <div className="flex h-full cursor-pointer flex-col gap-2.5 rounded-2xl border border-slate-200 px-6 py-3 shadow-sm hover:border-[#4361EE]">
                                        <div className="flex items-center gap-3">
                                            {value?.logo}
                                            <h3 className="font-poppins text-xl font-medium md:text-2xl">{value?.head}</h3>
                                        </div>
                                        <p>{value.desc}</p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* <div className="mt-10">
                <h1 className="mb-10 text-xl font-bold">More from Bryxo</h1>
                <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-4">
                    {MoreFromBryxo.map((value, index) => (
                        <div key={index}>
                            <Link className="block w-full" href={value.url}>
                                <div key={index} onClick={() => router.push(value.url)} className="cursor-pointer rounded-2xl border border-slate-200 px-6 py-3 shadow-sm hover:border-[#4361EE]">
                                    <div>
                                        <img src={value.logo} className="mb-3" alt="" />
                                    </div>
                                    <p>{value.desc}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div> */}
            <HomeNewsandUpdates />
            <div>
                <button className="mt-10 rounded-lg bg-[#4361EE] px-4 py-2 text-white">All Apps</button>
            </div>
        </div>
    );
};

export default Apps;
