'use client';
import { cred, rec } from '@/books-utilities/components/global/SVGS/AllSvgs';

import { Suspense, useState } from 'react';
import Invoice_template from './Invoice_template';
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import { receivables_path } from '@/books-utilities/links/ALL_links';
import Journal_entry_template_for_single_entity from '@/books-utilities/components/global/journal_templates/for_single_entity/Journal_entry_template_for_single_entity';
import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';
import InvoiceNav from './invoiceNav';
// import InvoicePaymentsmini from './InvoicePaymentsmini';
import dynamic from 'next/dynamic';
import { Loader } from '@mantine/core';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';

import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import GetCustomerCreditsAmount from '@/books-utilities/components/customers/customerCredits/GetCustomerCreditsAmount';
import ApplyCreditsToSingleInvoiceBtn from '../../ApplyCustomerCredits/ApplyCreditsToSingleInvoiceBtn';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import IconInfoCircle from '@/components/icon/icon-info-circle';
import MarkSentInvoice from './child_components/MarkSentInvoice';
import WriteOffInvoice from './child_components/writeoff/WriteOffInvoice';
import CancelWriteOffInvoice from './child_components/writeoff/CancelWriteOffInvoice';
import useInvoiceModule from '@/store/module-hooks/InvoiceAccess';
import GeneratePaymentLinkOfInvoice from './child_components/onlinePayments/GeneratePaymentLinkOfInvoice';
import IconBellBing from '@/components/icon/icon-bell-bing';

const InvoicePaymentsmini = dynamic(() => import('./InvoicePaymentsmini'), {
    ssr: false,
});

const CreditsAppliedOnInvoice_mini = dynamic(() => import('../CreditsApplied/CreditsAppliedOnInvoice_mini'), {
    ssr: false,
});

const Main_invoice = ({ invoice }) => {
    // console.log(invoice)
    const [tabs, setTabs] = useState('invoice');
    const isSendInvoice = useInvoiceModule('send_invoice');

    // const sampleTransactions = [
    //   {
    //     account_id: "f706fab8-8ec3-4f56-b784-48cd5e21025b",
    //     amount: 2327.97,
    //     chart_of_account: { account_name: "Accounts Receivable" },
    //     is_credit: false,
    //     id: "bf48c298-1090-43fa-bdf3-00b0320c4ff8",
    //   },
    //   {
    //     account_id: "f706fab8-8ec3-4f56-b784-48cd5e21025b",
    //     amount: 2400.50,
    //     chart_of_account: { account_name: "Sales" },
    //     is_credit: true,
    //     id: "bf48c298-1090-43fa-bdf3-00b0320c4ff8",
    //   },
    //   {
    //     account_id: "38b5cb00-f991-480c-9778-12686cfa8988",
    //     amount: 200,
    //     chart_of_account: { account_name: "Shipping Charge" },
    //     is_credit: true,
    //     id: "bf48c298-1090-43fa-bdf3-00b0320c4ff8",
    //   },
    // ];
    // console.log(invoice);
    if (!invoice) {
        return <Resource_not_found />;
    }

    const updatedAt = invoice?.updatedAt ? new Date(invoice?.updatedAt) : null;
    const currentTime = new Date();
    const timeDifference = updatedAt ? currentTime - updatedAt : null; // Difference in milliseconds

    return (
        <>
            <div className="sticky  z-10 m-2 rounded-md bg-white shadow-md dark:bg-black">
                {/* 
                head */}
                <div className="flex w-full items-center justify-between border-b  p-2 dark:bg-black">
                    <div>
                        <h1 className="px-5 text-lg font-semibold dark:text-dark-light">{invoice?.inv_ID || ''}</h1>
                    </div>
                    <div>
                        <Side_single_entity_view_back_button path={receivables_path} />
                    </div>
                </div>

                <InvoiceNav setTabs={setTabs} tabs={tabs} invoice={invoice} />

                {/* head */}
            </div>
            {/* head */}

            {/* head */}
            <div className=" my-5 flex flex-col items-start justify-center gap-4 lg:flex-row lg:justify-center ">
                <div className="mx-auto w-full p-2 md:w-[100%]">
                    {/*  draft  div*/}
                    <div>
                        {isSendInvoice && (
                            <>
                                {invoice?.draft && (
                                    <div className=" mb-5 flex w-full items-center justify-center">
                                        <div className="flex w-full items-center justify-between rounded border border-white-light bg-white p-5 shadow-[4px_6px_10px_-3px_#bfc9d4] dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                            <div className="">
                                                {invoice?.sending_schedule_date && (
                                                    <>
                                                        <h6 className="mb-2 text-base font-semibold text-black dark:text-white-light">
                                                            Invoice is scheduled to be sent on{' '}
                                                            <span className="badge mx-5 bg-primary/10 py-1.5 text-primary dark:bg-primary dark:text-white">
                                                                {convert_date(invoice?.sending_schedule_date) || ''}
                                                            </span>
                                                        </h6>
                                                    </>
                                                )}
                                                <h6 className="text-base font-semibold text-black dark:text-white-light">Send this Invoice to your customer or mark it as Sent.</h6>
                                            </div>

                                            <div className="flex justify-end gap-2 text-right ">
                                                <MarkSentInvoice invoice={invoice} />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}

                        {invoice?.reminder_status ? (
                            <>
                                <div className="flex w-full items-center justify-between rounded border border-white-light bg-white p-5 shadow-[4px_6px_10px_-3px_#bfc9d4] dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                    <h6 className="badge mx-5 bg-primary/10 py-1.5 text-primary dark:bg-primary dark:text-white">Invoice Reminders are activated </h6>
                                </div>
                            </>
                        ) : null}
                    </div>
                    {/*  draft  div */}

                    {tabs === 'invoice' ? (
                        <>
                            {/* {invoice?.invoice_balance > 0 && invoice?.payment_link && invoice?.can_paid && (timeDifference || 0) < 3600000 ? (
                                <>
                                    <div className="relative flex flex-wrap items-center rounded border !border-warning bg-warning-light px-3 text-warning before:absolute before:top-1/2 before:-mt-2 before:border-b-8 before:border-l-8 before:border-t-8 before:border-b-transparent before:border-l-inherit before:border-t-transparent dark:bg-warning-dark-light ltr:border-l-[64px] ltr:before:left-0 rtl:border-r-[64px] rtl:before:right-0 rtl:before:rotate-180">
                                        <span className="absolute inset-y-0 m-auto h-6 w-6 text-white ltr:-left-11 rtl:-right-11">
                                            <IconBellBing className="h-6 w-6" />
                                        </span>
                                        <span className="ltr:pr-2 rtl:pl-2">
                                            <strong className="ltr:mr-1 rtl:ml-1">Warning!</strong>Always Update payment link when you update invoice.
                                        </span>
                                        <button type="button" className="hover:opacity-80 ltr:ml-auto rtl:mr-auto">
                                            <div className="list-none my-2 rounded-md bg-warning text-white dark:bg-black">
                                                <GeneratePaymentLinkOfInvoice invoice={invoice} />
                                            </div>
                                        </button>
                                    </div>
                                </>
                            ) : null} */}

                            <PDFWrapper pdfName="MyInvoice.pdf">
                                <Invoice_template invoice={invoice} />
                            </PDFWrapper>
                        </>
                    ) : null}

                    {tabs == 'payments' && (
                        <>
                            {invoice?.draft ? (
                                <>
                                    <div className="bg-white p-5 text-center dark:bg-black">
                                        <p className="font-semibold">
                                            Invoice status is in <strong>Draft</strong>
                                        </p>{' '}
                                        <div className="mt-5">
                                            <p className="my-1 text-light_grey">
                                                <IconInfoCircle className="inline h-4 w-4" /> Invoices with status <strong>Sent</strong> can access the payments feature.
                                            </p>
                                            <p className="my-1 text-light_grey">
                                                <IconInfoCircle className="inline h-4 w-4" /> Try changing the Invoice status to <strong>Sent</strong>.
                                            </p>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="px-0 dark:border-[#1b2e4b]">
                                        <div className="panel invoice-table">
                                            <div className="mb-4.5 flex flex-col gap-5 px-5 md:flex-row md:items-center">
                                                {invoice?.invoice_balance > 0 ? (
                                                    <>
                                                        <div className="flex flex-wrap items-center gap-3">
                                                            <DynamicLinkCover link={`${invoice?.id}/payment`} className={''}>
                                                                <div className="btn cursor-pointer items-center gap-2 text-[14px] font-semibold shadow-none hover:border-primary">
                                                                    <svg height="19" width="20" fill="none" viewBox="0 0 20 19" xmlns="http://www.w3.org/2000/svg">
                                                                        <path
                                                                            d="M12.8076 11.9899C12.6553 11.9899 12.5092 12.0504 12.4015 12.1581C12.2938 12.2658 12.2333 12.4119 12.2333 12.5642C12.2333 12.7166 12.2938 12.8627 12.4015 12.9704C12.5092 13.0781 12.6553 13.1386 12.8076 13.1386H15.105C15.2573 13.1386 15.4034 13.0781 15.5111 12.9704C15.6188 12.8627 15.6793 12.7166 15.6793 12.5642C15.6793 12.4119 15.6188 12.2658 15.5111 12.1581C15.4034 12.0504 15.2573 11.9899 15.105 11.9899H12.8076ZM1.89526 6.8209C1.89526 6.05928 2.19781 5.32886 2.73636 4.79031C3.2749 4.25177 4.00532 3.94922 4.76694 3.94922H15.105C15.8666 3.94922 16.597 4.25177 17.1356 4.79031C17.6741 5.32886 17.9767 6.05928 17.9767 6.8209V12.5642C17.9767 13.3259 17.6741 14.0563 17.1356 14.5948C16.597 15.1334 15.8666 15.4359 15.105 15.4359H4.76694C4.00532 15.4359 3.2749 15.1334 2.73636 14.5948C2.19781 14.0563 1.89526 13.3259 1.89526 12.5642V6.8209ZM16.828 7.39523V6.8209C16.828 6.36393 16.6465 5.92567 16.3233 5.60255C16.0002 5.27942 15.5619 5.09789 15.105 5.09789H4.76694C4.30997 5.09789 3.87172 5.27942 3.54859 5.60255C3.22547 5.92567 3.04393 6.36393 3.04393 6.8209V7.39523H16.828ZM3.04393 8.5439V12.5642C3.04393 13.0212 3.22547 13.4595 3.54859 13.7826C3.87172 14.1057 4.30997 14.2873 4.76694 14.2873H15.105C15.5619 14.2873 16.0002 14.1057 16.3233 13.7826C16.6465 13.4595 16.828 13.0212 16.828 12.5642V8.5439H3.04393Z"
                                                                            fill="currentColor"
                                                                        />
                                                                    </svg>
                                                                    <h2 className="mt-[2px] text-[14px] font-[600]">Record Payment</h2>
                                                                </div>
                                                            </DynamicLinkCover>

                                                            <GetCustomerCreditsAmount
                                                                customerId={invoice?.customer_id}
                                                                className="flex  text-[12px] font-[400]  text-gray-800"
                                                                otherComponents={<ApplyCreditsToSingleInvoiceBtn invoiceInfo={invoice} />}
                                                            />

                                                            <WriteOffInvoice invoice={invoice} />
                                                        </div>
                                                    </>
                                                ) : null}

                                                {invoice?.write_off_amount > 0 ? (
                                                    <>
                                                        <CancelWriteOffInvoice invoice={invoice} />
                                                    </>
                                                ) : null}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="my-2">
                                        {invoice && (
                                            <>
                                                <InvoicePaymentsmini filterbyinvoice={invoice} />
                                            </>
                                        )}
                                    </div>
                                    <div className="my-4">
                                        {invoice && (
                                            <>
                                                <CreditsAppliedOnInvoice_mini filterbyinvoice={invoice} />
                                            </>
                                        )}
                                    </div>
                                </>
                            )}
                        </>
                    )}
                </div>
                {/* <TodoComponent /> */}
            </div>
            <div>
                {invoice?.journal_transactions ? (
                    <div className=" rounded-md bg-white shadow-md dark:bg-black">
                        <Journal_entry_template_for_single_entity transactions={invoice?.journal_transactions} />
                    </div>
                ) : (
                    <>
                        {invoice?.is_void && (
                            <>
                                <p className="mx-5 text-light_black">Journal entries will not be available for Invoices in the Void state.</p>
                            </>
                        )}
                    </>
                )}
            </div>
        </>
    );
};

export default Main_invoice;
