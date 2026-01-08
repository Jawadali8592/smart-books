'use client';
import React, { Suspense } from 'react';
import Invoice_profile_side from './child_components/Invoice_profile_side';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import List_invoices_table_mini from '@/books-utilities/components/invoices/all/list_invoice_one/invoices_table/List_invoices_table_mini';
import Invoice_template from '@/books-utilities/components/invoices/single_invoice/invoice_section/Invoice_template';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import { invoicesvg } from '@/headerlayoututils/SVG';
import { invoicedropdownsvg } from '@/books-utilities/components/global/SVGS/AllSvgs';

const Single_recurring_invoice_view = ({ invoice, upcomingInvoice }) => {
    // console.log(invoice);
    let childInvoices = invoice?.invoices || [];
    // console.log(childInvoices)
    // function upcomingInvoice() {

    // }

    return (
        <>
            <Tab.Group>
                <Tab.List className=" flex flex-wrap border-b border-slate-200">
                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <button
                                className={`${
                                    selected ? 'border-b !border-primary font-semibold text-primary !outline-none' : ''
                                } -mb-[1px] flex items-center border-transparent p-5 py-2 before:inline-block hover:border-b hover:!border-primary hover:text-primary`}
                            >
                                Overview
                            </button>
                        )}
                    </Tab>
                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <button
                                className={`${
                                    selected ? 'border-b !border-primary font-semibold text-primary !outline-none' : ''
                                } -mb-[1px] flex items-center border-transparent p-5 py-2 before:inline-block hover:border-b hover:!border-primary hover:text-primary`}
                            >
                                Upcoming Invoice
                            </button>
                        )}
                    </Tab>
                </Tab.List>

                <Tab.Panels className="h-full">
                    <Tab.Panel className="h-full">
                        <div className="flex h-full">
                            <div className="h-full w-full">
                                <Invoice_profile_side invoice={invoice} />
                                <div className="my-10"></div>
                                <div className="flex justify-between pb-[14px]">
                                    <div className="flex items-center gap-[8px] ">
                                        <h2 className="text-[14px] font-bold">Invoices</h2>
                                        {invoicedropdownsvg}
                                    </div>

                                    <h2 className="text-[14px] font-[700] text-primary">View all</h2>
                                </div>
                                <List_invoices_table_mini invoices={childInvoices} />

<div className="mt-32">
                    <div className="mx-auto flex items-center justify-center gap-3">
                        <p className="text-[8px] dark:text-dark-light">POWERED BY</p>
                        <img src={'/books/assets/images/invoicebooks.webp'} height={'14'} width={'90'} unoptimized={true} alt="invoice_logo" />
                    </div>
                </div>


                            </div>
                        </div>
                    </Tab.Panel>
                    <Tab.Panel className="h-full">
                        <div>
                            <Suspense
                                fallback={
                                    <div className="flex justify-center">
                                        <WheelLoaderIcon className="mt-10 h-10 w-10" />
                                    </div>
                                }
                            >
                                <Invoice_template invoice={upcomingInvoice} />
                            </Suspense>
                        </div>
                    </Tab.Panel>
                </Tab.Panels>
            </Tab.Group>
        </>
    );
};

export default Single_recurring_invoice_view;
