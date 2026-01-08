import React from 'react';
import Dropdown2 from '@/components/dropdown2';
import { GridIconSvg } from '@/components/GlobalSvg';
import Link from 'next/link';
import {
    blaze,
    session,
    notesvg,
    invoicesvg2,
    mailsvg,
    report,
    customersvg,
    createsvg,
    fillingss,
    mail,
    protect,
    webos,
    certivuys,
    console,
    crm,
    insight,
    hirenza,
    invoiehub,
    launch,
    onenumber,
    pay,
    people,
    practicemanager,
    sign,
} from './AppsDropdownSvgs';

export default function Appsmenu() {
    const appItems = [
        { id: 1, icon: console, label: 'Console', link: 'https://console.bryxo.com' },
        { id: 2, icon: practicemanager, label: 'Wowl AI', link: 'https://wowl.ai' },
        { id: 3, icon: crm, label: 'CRM', link: 'https://console.bryxo.com/crm' },
        { id: 4, icon: crm, label: 'Connect', link: 'https://connect.bryxo.com' },
        { id: 5, icon: sign, label: 'Sign', link: 'https://console.bryxo.com/sign' },
        { id: 6, icon: people, label: 'People', link: 'https://console.bryxo.com/people' },
        { id: 7, icon: invoiehub, label: 'Invoicehub', link: 'https://invoicehub.uk' },

        { id: 8, icon: onenumber, label: 'OneNumber', link: 'https://onenumber.bryxo.com' },
        { id: 9, icon: practicemanager, label: 'PracticeManager', link: 'https://console.bryxo.com/practice' },
        { id: 10, icon: insight, label: 'InsightBase', link: 'https://insightbase.com' },
        { id: 11, icon: pay, label: 'Pay', link: 'https://console.bryxo.com/pay' },
        { id: 12, icon: blaze, label: 'Blaze', link: 'https://hosthustler.com' },
        { id: 13, icon: launch, label: 'Launch', link: 'https://startupwise.co' },
        { id: 14, icon: hirenza, label: 'Hirenza', link: 'https://hirenza.com' },

        { id: 15, icon: certivuys, label: 'Certivus', link: 'https://certivus.com' },
        { id: 16, icon: session, label: 'Sessions', link: 'https://sessions.im' },
        { id: 17, icon: webos, label: 'WebOs', link: 'https://webos.bryxo.com' },
        { id: 18, icon: fillingss, label: 'Filings', link: 'https://console.bryxo.com/filings' },
        { id: 19, icon: protect, label: 'Protect', link: 'https://protectmybrand.co' },
        { id: 20, icon: launch, label: 'Vision', link: 'https://console.bryxo.com/vision' },
        { id: 21, icon: mail, label: 'Mail', link: 'https://bryxomail.com' },
    ];

    // Data for the shortcut menu at the bottom
    const shortcuts = [
        { id: 1, icon: notesvg, label: 'Note', link: 'https:///notebooks' },
        { id: 2, icon: invoicesvg2, label: 'Chat', link: 'https:///chat' },
        { id: 3, icon: mailsvg, label: 'Mail', link: 'https:///mailbox' },
        { id: 4, icon: report, label: 'Task', link: 'https:///todolist' },
        { id: 5, icon: customersvg, label: 'Customer Support', link: '' },
        { id: 6, icon: createsvg, label: 'Create more', link: 'https://bryxo.com/products' },
    ];
    return (
        <Dropdown2
            button={
                <button className="hidden rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60 sm:block">
                    <div className="cursor-pointer"> {GridIconSvg}</div>
                </button>
            }
        >
            <div className="rounded-[10px] bg-white px-4 py-[22px] shadow-lg">
                {/* Search Bar */}
                <div className="relative mb-4 flex w-full rounded-lg border border-gray-300 px-4 py-2 ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                        <path
                            d="M17.3866 19.092C17.7747 19.4801 18.3737 18.881 17.9856 18.5014L14.8218 15.3291C15.9319 14.1013 16.5454 12.5043 16.5429 10.8491C16.5429 7.14528 13.5309 4.1333 9.82711 4.1333C6.12331 4.1333 3.11133 7.14528 3.11133 10.8491C3.11133 14.5529 6.12331 17.5649 9.82711 17.5649C11.4976 17.5649 13.0416 16.949 14.2227 15.9281L17.3866 19.092ZM3.95418 10.8491C3.95418 7.60931 6.59493 4.97699 9.82627 4.97699C13.066 4.97699 15.6984 7.60931 15.6984 10.8491C15.6984 14.0889 13.066 16.7212 9.82627 16.7212C6.59493 16.7212 3.95418 14.0889 3.95418 10.8491Z"
                            fill="#2D2D63"
                        />
                    </svg>
                    <input type="text" placeholder="Find Bryxo Apps" className=" w-full rounded-lg px-4 pl-10 text-gray-700 focus:outline-none" />

                    <span className="absolute right-3 top-1/2 -translate-y-1/2 transform font-semibold text-[#2D2D63]">⌘ K</span>
                </div>

                {/* Main App List */}
                <div className=" p-2">
                    <div className="grid grid-cols-6 gap-3 lg:grid-cols-7">
                        {appItems.map((app) => (
                            <Link href={app.link} key={app.id} className="mt-3 flex cursor-pointer flex-col items-center">
                                <div className="flex-shrink-0">{app.icon}</div>
                                <span className="mt-1 text-[10px] font-medium">{app.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Bottom Shortcuts */}
                <div className="mt-6 flex items-center justify-between space-x-4  rounded-lg bg-gray-100 p-4 pr-6">
                    {shortcuts.map((shortcut) => (
                        <Link href={shortcut.link} key={shortcut.id} className="flex flex-col  items-center">
                            <div className="text-2xl">{shortcut.icon}</div>
                            <span className="mt-1 text-xs text-gray-700">{shortcut.label}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </Dropdown2>
    );
}
