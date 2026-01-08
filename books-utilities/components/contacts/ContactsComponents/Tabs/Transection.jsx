'use client';
import { arrowleft, arrowRight } from '@/books-utilities/components/global/SVGS/AllSvgs';
import React, { useState } from 'react';
import AnimateHeight from 'react-animate-height';

const Transection = () => {
    const [currentMenu, setCurrentMenu] = useState('');
    const [height, setHeight] = useState(0);

    const toggleMenu = (menu) => {
        setCurrentMenu((prev) => (prev === menu ? '' : menu));
    };

    const invoices = {
        InvoicesHead: [
            {
                name: 'Date',
                divider: 'col-span-1',
            },
            {
                name: 'Invoice Number',
                divider: 'col-span-1',
            },
            {
                name: 'Order Number',
                divider: 'col-span-1',
            },
            {
                name: 'Amount',
                divider: 'col-span-1',
            },
            {
                name: 'Balance Due',
                divider: 'col-span-1',
            },
            {
                name: 'Status',
                divider: 'col-span-1',
            },
        ],
        InvoicesData: [
            {
                date: '09/01/2024',
                invoiceNumber: 'INV-000001',
                orderNumber: 'ORD-001122',
                amount: '£500.00',
                balanceDue: '£100.00',
                status: 'Draft',
            },
            {
                date: '09/02/2024',
                invoiceNumber: 'INV-000002',
                orderNumber: 'ORD-001123',
                amount: '£1500.00',
                balanceDue: '£0.00',
                status: 'Paid',
            },
            {
                date: '09/01/2024',
                invoiceNumber: 'INV-000001',
                orderNumber: 'ORD-001122',
                amount: '£500.00',
                balanceDue: '£100.00',
                status: 'Draft',
            },
            {
                date: '09/04/2024',
                invoiceNumber: 'INV-000004',
                orderNumber: 'ORD-001125',
                amount: '£200.00',
                balanceDue: '£200.00',
                status: 'Sent',
            },
            {
                date: '09/05/2024',
                invoiceNumber: 'INV-000005',
                orderNumber: 'ORD-001126',
                amount: '£1000.00',
                balanceDue: '£0.00',
                status: 'Paid',
            },
            {
                date: '09/06/2024',
                invoiceNumber: 'INV-000006',
                orderNumber: 'ORD-001127',
                amount: '£850.00',
                balanceDue: '£850.00',
                status: 'Sent',
            },
            {
                date: '09/07/2024',
                invoiceNumber: 'INV-000007',
                orderNumber: 'ORD-001128',
                amount: '£400.00',
                balanceDue: '£0.00',
                status: 'Paid',
            },
        ],
    };

    const CustomerPayments = {
        PaymentsHead: [
            {
                name: 'Date',
                divider: 'col-span-1',
            },
            {
                name: 'Payment Number',
                divider: 'col-span-1',
            },
            {
                name: 'Reference Number',
                divider: 'col-span-1',
            },
            {
                name: 'Payment Mode',
                divider: 'col-span-1',
            },
            {
                name: 'Amount Received',
                divider: 'col-span-1',
            },
            {
                name: 'Unused Amount',
                divider: 'col-span-1',
            },
        ],
        PaymentsData: [
            {
                date: '09/06/2023',
                paymentNumber: '2',
                referenceNumber: '-',
                paymentMode: 'Bank Transfer',
                amountReceived: '£100.00',
                unusedAmount: '£100.00',
            },
            {
                date: '09/06/2023',
                paymentNumber: '3',
                referenceNumber: '-',
                paymentMode: 'Credit Card',
                amountReceived: '£100.00',
                unusedAmount: '£100.00',
            },
            {
                date: '09/06/2023',
                paymentNumber: '4',
                referenceNumber: '-',
                paymentMode: 'Paypal',
                amountReceived: '£146.11',
                unusedAmount: '£100.00',
            },
        ],
    };

    const Qoutes = {
        QuotesHead: [
            {
                name: 'Date',
                divider: 'col-span-1',
            },
            {
                name: 'Quote#',
                divider: 'col-span-1',
            },
            {
                name: 'Reference Number',
                divider: 'col-span-2',
            },
            {
                name: 'Amount',
                divider: 'col-span-1',
            },
            {
                name: 'Status',
                divider: 'col-span-1',
            },
        ],
        QuotesData: [
            {
                date: '09/06/2023',
                quoteNumber: 'QT-000001',
                referenceNumber: 'Expired',
                amount: '08/22/2024',
                status: 'Sent',
            },
        ],
    };

    const CreditNote = {
        CreditNotesHead: [
            {
                name: 'Credit Date',
                divider: 'col-span-1',
            },
            {
                name: 'Credit Note Number',
                divider: 'col-span-1',
            },
            {
                name: 'Reference Number',
                divider: 'col-span-1',
            },
            {
                name: 'Balance',
                divider: 'col-span-1',
            },
            {
                name: 'Amount',
                divider: 'col-span-1',
            },
            {
                name: 'Status',
                divider: 'col-span-1',
            },
        ],
        CreditNotesData: [
            {
                creditDate: '09/06/2023',
                creditNoteNumber: 'CN-000001',
                referenceNumber: '-',
                balance: '£10.00',
                amount: '£10.00',
                status: 'Open',
            },
        ],
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid':
                return 'bg-green-100 text-green-600';
            case 'Sent':
                return 'bg-purple-100 text-purple-600';

            case 'Draft':
                return 'bg-purple-100 text-purple-600';
            default:
                return '';
        }
    };

    return (
        <div>
            <h3 className="mb-4 font-bold text-[#4361EE]">Go to transactions</h3>

            {/* invoices */}
            <div className="mb-4">
                <button type="button" className={`${currentMenu === 'Invoices' ? 'active' : ''} nav-link  group w-full rounded-lg bg-[#EFF0F6] px-4 py-3`} onClick={() => toggleMenu('Invoices')}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">Invoices</span>
                        </div>
                        <div className={`${currentMenu !== 'Invoices' ? ' -rotate-90 transition-all duration-300 rtl:rotate-90' : ''}`}>
                            {/* Caret icon can go here */}
                            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </button>

                <AnimateHeight duration={300} height={currentMenu === 'Invoices' ? 'auto' : 0}>
                    <div className="mt-1 mb-7">
                        <div className="grid grid-cols-6 bg-[#888EA812] px-3 py-2">
                            {invoices.InvoicesHead.map((value, index) => (
                                <div className={`${value.divider}`} key={index}>
                                    <span className={'text-xs'}>{value.name}</span>
                                </div>
                            ))}
                        </div>

                        {invoices.InvoicesData.map((invoice, index) => (
                            <div className="grid grid-cols-6 px-3 py-3 border-b border-slate-200" key={index}>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{invoice.date}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-blue-600 cursor-pointer text-slate-400 hover:underline">{invoice.invoiceNumber}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{invoice.orderNumber || '-'}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="px-2 py-1 text-xs text-slate-400">{invoice.amount}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{invoice.balanceDue}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className={`rounded-3xl px-2 py-1 text-xs text-slate-400 ${getStatusColor(invoice.status)}`}>{invoice.status}</span>
                                </div>
                            </div>
                        ))}
                        <div className="grid grid-cols-6 p-3">
                            <div className="block col-span-1 text-xs text-slate-400">Total Count</div>
                            <div className="text-md col-span-1 block  cursor-pointer font-bold text-[#4361EE]">View</div>
                            <div className="flex items-end justify-end col-span-4">
                                <div className="flex items-center gap-1 p-1 border rounded-2xl border-slate-300">
                                    <span className="cursor-pointer">{arrowleft}</span>
                                    <span className="text-xs text-slate-400">
                                        {'1'}-{'5'}
                                    </span>
                                    <span className="cursor-pointer">{arrowRight}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimateHeight>
            </div>

            {/* Payments */}
            <div className="mb-4">
                <button
                    type="button"
                    className={`${currentMenu === 'Customer Payments' ? 'active' : ''} nav-link  group w-full rounded-lg bg-[#EFF0F6] px-4 py-3`}
                    onClick={() => toggleMenu('Customer Payments')}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">Customer Payments</span>
                        </div>
                        <div className={`${currentMenu !== 'Customer Payments' ? ' -rotate-90 transition-all duration-300 rtl:rotate-90' : ''}`}>
                            {/* Caret icon can go here */}
                            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </button>

                <AnimateHeight duration={300} height={currentMenu === 'Customer Payments' ? 'auto' : 0}>
                    <div className="mt-1 mb-7">
                        <div className="grid grid-cols-6 bg-[#888EA812] px-3 py-2">
                            {CustomerPayments.PaymentsHead.map((value, index) => (
                                <div className={`${value.divider}`} key={index}>
                                    <span className={'text-xs'}>{value.name}</span>
                                </div>
                            ))}
                        </div>

                        {CustomerPayments.PaymentsData.map((value, index) => (
                            <div className="grid grid-cols-6 px-3 py-3 border-b border-slate-200" key={index}>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{value.date}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-blue-600 cursor-pointer text-slate-400 hover:underline">{value.paymentNumber}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{value.referenceNumber || '-'}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="px-2 py-1 text-xs text-slate-400">{value.paymentMode}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{value.amountReceived}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{value.unusedAmount}</span>
                                </div>
                            </div>
                        ))}
                        <div className="grid grid-cols-6 px-3 py-3">
                            <div className="block col-span-1 text-xs text-slate-400">Total Count</div>
                            <div className="text-md col-span-1 block  cursor-pointer font-bold text-[#4361EE]">View</div>
                            <div className="flex items-end justify-end col-span-4">
                                <div className="flex items-center gap-1 p-1 border rounded-2xl border-slate-300">
                                    <span className="cursor-pointer">{arrowleft}</span>
                                    <span className="text-xs text-slate-400">
                                        {'1'}-{'5'}
                                    </span>
                                    <span className="cursor-pointer">{arrowRight}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimateHeight>
            </div>

            {/* Qoutes */}
            <div className="mb-4">
                <button type="button" className={`${currentMenu === 'Quotes' ? 'active' : ''} nav-link  group w-full rounded-lg bg-[#EFF0F6] px-4 py-3`} onClick={() => toggleMenu('Quotes')}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">Quotes</span>
                        </div>
                        <div className={`${currentMenu !== 'Quotes' ? ' -rotate-90 transition-all duration-300 rtl:rotate-90' : ''}`}>
                            {/* Caret icon can go here */}
                            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </button>

                <AnimateHeight duration={300} height={currentMenu === 'Quotes' ? 'auto' : 0}>
                    <div className="mt-1 mb-7">
                        <div className="grid grid-cols-6 bg-[#888EA812] px-3 py-2">
                            {Qoutes.QuotesHead.map((value, index) => (
                                <div className={`${value.divider}`} key={index}>
                                    <span className={'text-xs'}>{value.name}</span>
                                </div>
                            ))}
                        </div>

                        {Qoutes.QuotesData.map((value, index) => (
                            <div className="grid grid-cols-6 px-3 py-3 border-b border-slate-200" key={index}>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{value.date}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-blue-600 cursor-pointer text-slate-400 hover:underline">{value.quoteNumber}</span>
                                </div>
                                <div className="col-span-2">
                                    <span className="text-xs text-slate-400">{value.referenceNumber || '-'}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="px-2 py-1 text-xs text-slate-400">{value.amount}</span>
                                </div>

                                <div className="col-span-1">
                                    <span className={`rounded-3xl px-2 py-1 text-xs text-slate-400 ${getStatusColor(value.status)}`}>{value.status}</span>
                                </div>
                            </div>
                        ))}
                        <div className="grid grid-cols-6 px-3 py-3">
                            <div className="block col-span-1 text-xs text-slate-400">Total Count</div>
                            <div className="text-md col-span-1 block  cursor-pointer font-bold text-[#4361EE]">View</div>
                            <div className="flex items-end justify-end col-span-4">
                                <div className="flex items-center gap-1 p-1 border rounded-2xl border-slate-300">
                                    <span className="cursor-pointer">{arrowleft}</span>
                                    <span className="text-xs text-slate-400">
                                        {'1'}-{'5'}
                                    </span>
                                    <span className="cursor-pointer">{arrowRight}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimateHeight>
            </div>

            {/* Credit Notes */}

            <div className="mb-4">
                <button
                    type="button"
                    className={`${currentMenu === 'Credit Notes' ? 'active' : ''} nav-link  group w-full rounded-lg bg-[#EFF0F6] px-4 py-3`}
                    onClick={() => toggleMenu('Credit Notes')}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">Credit Notes</span>
                        </div>
                        <div className={`${currentMenu !== 'Credit Notes' ? ' -rotate-90 transition-all duration-300 rtl:rotate-90' : ''}`}>
                            {/* Caret icon can go here */}
                            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </button>

                <AnimateHeight duration={300} height={currentMenu === 'Credit Notes' ? 'auto' : 0}>
                    <div className="mt-1 mb-7">
                        <div className="grid grid-cols-6 bg-[#888EA812] px-3 py-2">
                            {CreditNote.CreditNotesHead.map((value, index) => (
                                <div className={`${value.divider}`} key={index}>
                                    <span className={'text-xs'}>{value.name}</span>
                                </div>
                            ))}
                        </div>

                        {CreditNote.CreditNotesData.map((value, index) => (
                            <div className="grid grid-cols-6 px-3 py-3 border-b border-slate-200" key={index}>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{value.creditDate}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-blue-600 cursor-pointer text-slate-400 hover:underline">{value.creditNoteNumber}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{value.referenceNumber || '-'}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="px-2 py-1 text-xs text-slate-400">{value.balance}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className="text-xs text-slate-400">{value.amount}</span>
                                </div>
                                <div className="col-span-1">
                                    <span className={`rounded-3xl px-2 py-1 text-xs text-slate-400 ${getStatusColor(value.status)}`}>{value.status}</span>
                                </div>
                            </div>
                        ))}
                        <div className="grid grid-cols-6 px-3 py-3">
                            <div className="block col-span-1 text-xs text-slate-400">Total Count</div>
                            <div className="text-md col-span-1 block  cursor-pointer font-bold text-[#4361EE]">View</div>
                            <div className="flex items-end justify-end col-span-4">
                                <div className="flex items-center gap-1 p-1 border rounded-2xl border-slate-300">
                                    <span className="cursor-pointer">{arrowleft}</span>
                                    <span className="text-xs text-slate-400">
                                        {'1'}-{'5'}
                                    </span>
                                    <span className="cursor-pointer">{arrowRight}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimateHeight>
            </div>
        </div>
    );
};

export default Transection;
