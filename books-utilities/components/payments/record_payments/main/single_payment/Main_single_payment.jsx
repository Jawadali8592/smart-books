'use client';
import {
    clock_timer_svg,
    CompanySelectDropDownEdit,
    cross_red_svg,
    downloadIcon,
    page_icon,
    recieptIcon,
    RefundIcon,
    send_svg,
    share_svg,
    small_bottom_arrow,
    three_dots_svg,
} from '@/books-utilities/components/global/SVGS/AllSvgs';
import Image from 'next/image';
import React, { Suspense, useState } from 'react';
import Payment_template from './Payment_template';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_recordpayments_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Three_dots_dropdown from './dropdown_one/Three_dots_dropdown';
import Back_button from './dropdown_one/Back_button';
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import { record_payments_path } from '@/books-utilities/links/ALL_links';
import Journal_entry_template_for_single_entity from '@/books-utilities/components/global/journal_templates/for_single_entity/Journal_entry_template_for_single_entity';
import Link from 'next/link';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import IconEdit from '@/components/icon/icon-edit';
import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';
import { Loader } from '@mantine/core';
import dynamic from 'next/dynamic';
import PrintAndPdf_PaymentDropdown from './downloadorprints/PrintAndPdf_PaymentDropdown';

const Fetch_payment_refunds = dynamic(() => import('../../../refunds/fetchPaymentsRefunds/Fetch_payment_refunds'), {
    ssr: false,
});

const Main_single_payment = ({ paymentdata }) => {
    let { payment, paymentRefunds } = paymentdata;

    const [tabs, setTabs] = useState(1);

    // console.log(payment);
    // console.log(paymentRefunds);
    if (!payment) {
        return <Resource_not_found />;
    }

    return (
        <>
            <div className="sticky top-0 z-10 m-2 rounded-md bg-white py-2 shadow-md dark:bg-black">
                {/* head */}
                {/* <div className="flex w-full items-center justify-between border border-b p-2">
                  
                    <div>
                        <Side_single_entity_view_back_button path={record_payments_path} />
                    </div>
                </div> */}
                <div className="flex flex-wrap items-center justify-between p-2">
                    <div className="mr-3 flex flex-wrap gap-1">
                        {/* <button
                            onClick={() => {
                                setTabs(1);
                            }}
                            type="button"
                            className="m-1 flex cursor-pointer items-center justify-center rounded-md border-r p-2 px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
                        >
                            <i className="mr-1">{recieptIcon}</i>
                        </button> */}

                        <div className="border-r">
                            <DynamicLinkCover
                                className=" m-1 flex items-center justify-center gap-2 rounded-md   p-2 px-3 hover:bg-primary hover:text-white dark:text-dark-light"
                                link={`${payment?.id}/edit`}
                            >
                                <IconEdit className="mr-1  w-4" />
                                <p className="font-helvatica text-[14px] ">Edit</p>
                            </DynamicLinkCover>
                        </div>

                        <div className="border-r">
                            <button
                                onClick={() => {
                                    setTabs(2);
                                }}
                                type="button"
                                className="m-1 flex cursor-pointer items-center justify-center gap-2 rounded-md  p-2 px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white dark:text-dark-light"
                            >
                                <i className="mr-1">{RefundIcon}</i>
                                <p className="font-helvatica text-[14px] ">Refund</p>
                            </button>
                        </div>

                        <div className="border-r">
                            <PrintAndPdf_PaymentDropdown payment={payment} />
                        </div>

                        <div className="border-r">
                            <DynamicLinkCover
                                className=" m-1 flex items-center justify-center gap-2 rounded-md p-2   px-3 hover:bg-primary hover:text-white dark:text-dark-light"
                                link={`${payment?.id}/email`}
                            >
                                <i className="mr-1">{send_svg}</i>
                                <p className="font-helvatica text-[14px] ">Send</p>
                            </DynamicLinkCover>
                        </div>
                    </div>

                    <div className="flex items-center ">
                        <Three_dots_dropdown payment={payment} />
                    </div>
                </div>
                {/* head */}
            </div>

            <div className="mt-5">
                <div className="mx-2 ">
                    {tabs == 1 && (
                        <>
                            <PDFWrapper pdfName="MyPayment.pdf">
                                <Payment_template payment={payment} />
                            </PDFWrapper>
                        </>
                    )}
                    {tabs == 2 && (
                        <>
                            <Suspense
                                fallback={
                                    <div className="flex justify-center">
                                        <Loader />
                                    </div>
                                }
                            >
                                <Fetch_payment_refunds filterbypayment={payment} />
                            </Suspense>
                        </>
                    )}

                    <div>
                        <Journal_entry_template_for_single_entity transactions={payment?.journal_transactions} />
                        {payment?.otherPaymentsJournalEntries && payment?.otherPaymentsJournalEntries?.length > 0 ? (
                            <>
                                {payment?.otherPaymentsJournalEntries?.map((obj) => {
                                    return (
                                        <>
                                            <Journal_entry_template_for_single_entity transactions={obj} />
                                        </>
                                    );
                                })}
                            </>
                        ) : (
                            <></>
                        )}
                        {paymentRefunds?.refunds_journal_transaction ? (
                            <>
                                <Journal_entry_template_for_single_entity transactions={paymentRefunds?.refunds_journal_transaction} />
                            </>
                        ) : null}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Main_single_payment;
