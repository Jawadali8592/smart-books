'use client';
import {
    clock_timer_svg,
    CompanySelectDropDownEdit,
    cross_red_svg,
    downloadIcon,
    page_icon,
    send_svg,
    share_svg,
    small_bottom_arrow,
    three_dots_svg,
} from '@/books-utilities/components/global/SVGS/AllSvgs';
import Image from 'next/image';
import React from 'react';
// import Payment_template from "./Payment_template";
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { credit_notes_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Single_credit_note_template from './Single_credit_note_template';
import Credit_note_back_button from './buttons/Credit_note_back_button';
import Related_credits_component from './dropdowns/related_credits/Related_credits_component';
import Apply_credit_button from './dropdowns/Apply_credit/Apply_credit_button';
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import { creditnotes_path } from '@/books-utilities/links/ALL_links';
import DeleteCreditNote from './deletes/DeleteCreditNote';
import Journal_entry_template_for_single_entity from '../../global/journal_templates/for_single_entity/Journal_entry_template_for_single_entity';
import PrintAndPdf_CreditNoteDropdown from './DowloadOrPrint/PrintAndPdf_CreditNoteDropdown';
import PDFWrapper from '../../global/print-pdf/PDFWrapper';
import DynamicLinkCover from '../../global/Link_component/DynamicLinkCover';
// import Three_dots_dropdown from "./dropdown_one/Three_dots_dropdown";
// import Back_button from "./dropdown_one/Back_button";

const Mian_single_credit_note_view = async ({ credit_note }) => {
    // console.log(credit_note);
    // console.log(credit_note?.contact?.id + 'custmer id');
    if (!credit_note) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    return (
        <div className="mx-5 mt-4">
            <div className="sticky top-0 z-10  rounded-[6px] bg-white py-2 shadow-cardbox dark:bg-black">
                {/* head */}
                {/* <div className="flex w-full items-center justify-between border border-b p-2">
                    <div></div>

                    <div>
                        <Side_single_entity_view_back_button path={creditnotes_path} />
                    </div>
                </div> */}
                <div className="flex flex-wrap items-center justify-between p-2">
                    <div className="mr-3 flex flex-wrap">
                        <div className="h-fit border-r">
                            <DynamicLinkCover link={`${credit_note?.id}/edit`}>
                                <div className="m-1 mx-1 flex cursor-pointer items-center justify-start gap-1 rounded-md  p-2 px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white dark:text-dark-light">
                                    <i className="mr-1">{CompanySelectDropDownEdit}</i>
                                    <p className="font-helvatica text-[14px] ">Edit</p>
                                </div>
                            </DynamicLinkCover>
                        </div>

                        {/* <div className="m-1 mx-1 flex cursor-pointer gap-1 items-center justify-start rounded-md border-r p-2 px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white">
                            <i className="mr-1">{send_svg}</i>
                            <p className="font-helvatica text-[14px] ">Send</p>
                            <i className="ml-1">{small_bottom_arrow}</i>
                        </div> */}

                        <div className="border-r">
                            <Apply_credit_button customer_id={credit_note?.contact?.id} credit_note_id={credit_note?.id} amount={credit_note?.remaining_credit_amount} />
                        </div>
                        <div className="border-r">
                            <PrintAndPdf_CreditNoteDropdown creditnote_info={credit_note} />
                        </div>

                        <div className="m-1 mx-1 flex cursor-pointer items-center justify-start rounded-md  p-1 px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white">
                            <DeleteCreditNote creditnote_info={credit_note} />
                        </div>
                    </div>

                    <div className="flex items-center ">{/* <Three_dots_dropdown payment={payment} /> */}</div>
                </div>
                {/* head */}
            </div>

            <div className="">
                <div className="mt-5">
                    <div className="mx-auto mb-5 ">
                        <Related_credits_component credit_note={credit_note} />
                    </div>
                    <PDFWrapper pdfName="MyCreditNote.pdf">
                        <Single_credit_note_template creditnote={credit_note} />
                    </PDFWrapper>
                </div>
            </div>
            <div className="mt-5">
                <Journal_entry_template_for_single_entity transactions={credit_note?.journal_transactions} />
            </div>
        </div>
    );
};

export default Mian_single_credit_note_view;
