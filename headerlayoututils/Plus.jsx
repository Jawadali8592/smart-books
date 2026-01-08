import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import {
    creditnotes_path,
    customers_page_path,
    expenses_path,
    hmrc_filings_page_path,
    items_page_path,
    manual_journals_page_path,
    reccurring_invoices_path,
    receivables_path,
    record_payments_path,
    suppliers_page_path,
} from '@/books-utilities/links/ALL_links';
import Dropdown from '@/components/dropdown';
import { BankingIcon, ExpensesIcon, GeneralIcon, PlusIconSvg, PlusIconSvgWhite, IncomeIcon } from '@/components/GlobalSvg';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Link from 'next/link';
import { useState } from 'react';

export default function Plus() {
    const [activeMenu, setActiveMenu] = useState('General');
    const colfirst = [
        {
            id: 1,
            name: 'Add Users',
            href: '',
        },
        {
            id: 2,
            name: 'Item',
            href: items_page_path,
        },
        {
            id: 3,
            name: 'Journal Entry',
            href: manual_journals_page_path,
        },
        {
            id: 4,
            name: 'VAT Filing',
            href: hmrc_filings_page_path,
        },
    ];

    const colSecond = [
        {
            id: 1,
            name: 'Customer',
            href: customers_page_path,
        },
        {
            id: 2,
            name: 'Invoice',
            href: receivables_path,
        },
        {
            id: 3,
            name: 'Quote',
            href: '',
        },
        {
            id: 4,
            name: 'Recurring Invoice',
            href: reccurring_invoices_path,
        },
        {
            id: 5,
            name: 'Customer Payment',
            href: record_payments_path,
        },
        {
            id: 6,
            name: 'Credit Note',
            href: creditnotes_path,
        },
    ];

    const colThird = [
        {
            id: 1,
            name: 'Supplier',
            href: suppliers_page_path,
        },
        {
            id: 2,
            name: 'Expenses Claim',
            href: expenses_path,
        },
        {
            id: 3,
            name: 'Purchase order',
            href: '',
        },
        {
            id: 4,
            name: 'Supplier Credit',
            href: '',
        },
        {
            id: 5,
            name: 'Supplier Refund',
            href: '',
        },
    ];

    const colFourth = [
        {
            id: 1,
            name: 'Bank Transfer',
            href: '',
        },
        {
            id: 2,
            name: 'Receipts',
            href: '',
        },
        {
            id: 3,
            name: 'Upload transactions',
            href: '',
        },
        {
            id: 4,
            name: 'Connect account',
            href: '',
        },
    ];
    return (
        <Dropdown
            button={
                <button className="block rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60">
                    <div className="cursor-pointer dark:hidden">{PlusIconSvg}</div>
                    <div className="hidden cursor-pointer dark:block">{PlusIconSvgWhite}</div>
                </button>
            }
        >
            {/* mobile dropdown start */}
            <div className="absolute -right-14 z-50 mt-3 block w-[260px] rounded-md border-[0.5px] border-gray-300 bg-white py-[5px] shadow-[0px_24px_50px_0px_rgba(0,0,0,0.05)] lg:hidden">
                <div className="flex w-full flex-col items-start gap-1">
                    <div className="flex w-full flex-col items-start">
                        <button
                            onClick={() => setActiveMenu((prev) => (prev === 'General' ? null : 'General'))}
                            type="button"
                            className="flex h-[44px] w-full items-center justify-between bg-white-light/[0.3] px-6 transition-all"
                        >
                            <div className="flex items-center gap-2">
                                <GeneralIcon />
                                <span className="text-sm/normal font-semibold text-black">General</span>
                            </div>
                            <IconCaretDown className={`size-5 text-white-dark transition-transform duration-300 ${activeMenu === 'General' ? 'rotate-180' : ''}`} />
                        </button>

                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeMenu === 'General' ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="general-tab flex w-full flex-col gap-1 px-4 py-1">
                                {colfirst.map(({ name, href, id }) => (
                                    <DynamicLinkCover key={id} link={href} applybaseurl={true}>
                                        <div className="inline-flex w-full items-center gap-2.5 rounded-md p-2.5 text-sm/normal font-normal text-light_black_two transition-all duration-150 ease-in hover:bg-pink">
                                            {name}
                                        </div>
                                    </DynamicLinkCover>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex w-full flex-col items-start">
                        <button
                            onClick={() => setActiveMenu((prev) => (prev === 'Income' ? null : 'Income'))}
                            type="button"
                            className="flex h-[44px] w-full items-center justify-between bg-white-light/[0.3] px-6 transition-all"
                        >
                            <div className="flex items-center gap-2">
                                <IncomeIcon />
                                <span className="text-sm/normal font-semibold text-black">Income</span>
                            </div>
                            <IconCaretDown className={`size-5 text-white-dark transition-transform duration-300 ${activeMenu === 'Income' ? 'rotate-180' : ''}`} />
                        </button>

                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeMenu === 'Income' ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="general-tab flex w-full flex-col gap-1 px-4 py-1">
                                {colSecond.map(({ name, href, id }) => (
                                    <DynamicLinkCover key={id} link={href} applybaseurl={true}>
                                        <div className="inline-flex w-full items-center gap-2.5 rounded-md p-2.5 text-sm/normal font-normal text-light_black_two transition-all duration-150 ease-in hover:bg-pink">
                                            {name}
                                        </div>
                                    </DynamicLinkCover>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex w-full flex-col items-start gap-1">
                        <button
                            onClick={() => setActiveMenu((prev) => (prev === 'Expenses' ? null : 'Expenses'))}
                            type="button"
                            className="flex h-[44px] w-full items-center justify-between bg-white-light/[0.3] px-6"
                        >
                            <div className="flex w-full items-center gap-2">
                                <ExpensesIcon />
                                <span className="text-sm/normal font-semibold text-black">Expenses</span>
                            </div>
                            <IconCaretDown className={`size-5 text-white-dark ${activeMenu === 'Expenses' ? 'rotate-180' : ''}`} />
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeMenu === 'Expenses' ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="Expenses-tab flex w-full flex-col gap-1 px-4">
                                {colThird.map(({ name, href, id }) => (
                                    <DynamicLinkCover key={id} link={href} applybaseurl={true}>
                                        <div className="inline-flex w-full items-center gap-2.5 rounded-md p-2.5 text-sm/normal font-normal text-light_black_two transition-all duration-150 ease-in hover:bg-pink">
                                            {name}
                                        </div>
                                    </DynamicLinkCover>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex w-full flex-col items-start gap-1">
                        <button
                            onClick={() => setActiveMenu((prev) => (prev === 'Banking' ? null : 'Banking'))}
                            type="button"
                            className="flex h-[44px] w-full items-center justify-between bg-white-light/[0.3] px-6"
                        >
                            <div className="flex w-full items-center gap-2">
                                <BankingIcon />
                                <span className="text-sm/normal font-semibold text-black">Banking</span>
                            </div>
                            <IconCaretDown className={`size-5 text-white-dark ${activeMenu === 'Banking' ? 'rotate-180' : ''}`} />
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeMenu === 'Banking' ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="Expenses-tab flex w-full flex-col gap-1 px-4">
                                {colFourth.map(({ name, href, id }) => (
                                    <DynamicLinkCover key={id} link={href} applybaseurl={true}>
                                        <div className="inline-flex w-full items-center gap-2.5 rounded-md p-2.5 text-sm/normal font-normal text-light_black_two transition-all duration-150 ease-in hover:bg-pink">
                                            {name}
                                        </div>
                                    </DynamicLinkCover>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* mobile dropdown end */}

            <div className="absolute -right-14 z-50 mt-3 hidden w-max rounded-md border-[0.5px] border-gray-300 bg-white py-[5px] shadow-[0px_24px_50px_0px_rgba(0,0,0,0.05)] lg:block">
                <div className="grid h-full w-full grid-cols-4 gap-2">
                    {/* general tab start */}
                    <div className="flex h-[387px] flex-col items-start gap-1 border-r-[0.5px] border-[#252525]/25 px-6 py-2.5">
                        <div className="flex w-full items-center gap-2 p-2.5">
                            <GeneralIcon />
                            <span className="text-sm/normal font-semibold text-black">General</span>
                        </div>
                        <div className="general-tab flex w-full max-w-max flex-col gap-1">
                            {colfirst.map(({ name, href, id }) => (
                                <DynamicLinkCover key={id} link={href} applybaseurl={true}>
                                    <div className="inline-flex max-w-max items-center gap-2.5 rounded-md p-2.5 text-sm/normal font-normal text-light_black_two transition-all duration-150 ease-in hover:bg-pink">
                                        {name}
                                    </div>
                                </DynamicLinkCover>
                            ))}
                        </div>
                    </div>
                    {/* general tab end */}

                    {/* income tab start */}
                    <div className="flex h-full flex-col items-start gap-1 border-r-[0.5px] border-[#252525]/25 px-6 py-2.5">
                        <div className="flex w-full items-center gap-2 p-2.5">
                            <IncomeIcon />
                            <span className="text-sm/normal font-semibold text-black">Income</span>
                        </div>
                        <div className="general-tab flex w-full max-w-max flex-col gap-1">
                            {colSecond.map(({ name, href, id }) => (
                                <DynamicLinkCover key={id} link={href} applybaseurl={true}>
                                    <div className="inline-flex max-w-max items-center gap-2.5 rounded-md p-2.5 text-sm/normal font-normal text-light_black_two transition-all duration-150 ease-in hover:bg-pink">
                                        {name}
                                    </div>
                                </DynamicLinkCover>
                            ))}
                        </div>
                    </div>
                    {/* income tab end */}

                    {/* Expenses tab start */}
                    <div className="flex h-full flex-col items-start gap-1 border-r-[0.5px] border-[#252525]/25 px-6 py-2.5">
                        <div className="flex w-full items-center gap-2 p-2.5">
                            <ExpensesIcon />
                            <span className="text-sm/normal font-semibold text-black">Expenses</span>
                        </div>
                        <div className="general-tab flex w-full max-w-max flex-col gap-1">
                            {colThird.map(({ name, href, id }) => (
                                <DynamicLinkCover key={id} link={href} applybaseurl={true}>
                                    <div className="inline-flex max-w-max items-center gap-2.5 rounded-md p-2.5 text-sm/normal font-normal text-light_black_two transition-all duration-150 ease-in hover:bg-pink">
                                        {name}
                                    </div>
                                </DynamicLinkCover>
                            ))}
                        </div>
                    </div>
                    {/* Expenses tab end */}

                    {/* Banking tab start */}
                    <div className="flex h-full flex-col items-start gap-1 px-6 py-2.5">
                        <div className="flex w-full items-center gap-2 p-2.5">
                            <BankingIcon />
                            <span className="text-sm/normal font-semibold text-black">Banking</span>
                        </div>
                        <div className="general-tab flex w-full max-w-max flex-col gap-1">
                            {colFourth.map(({ name, href, id }) => (
                                <DynamicLinkCover key={id} link={href} applybaseurl={true}>
                                    <div className="inline-flex max-w-max items-center gap-2.5 rounded-md p-2.5 text-sm/normal font-normal text-light_black_two transition-all duration-150 ease-in hover:bg-pink">
                                        {name}
                                    </div>
                                </DynamicLinkCover>
                            ))}
                        </div>
                    </div>
                    {/* Banking tab end */}
                </div>
            </div>
        </Dropdown>
    );
}
