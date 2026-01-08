import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { small_bottom_arrow } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { manual_journals_page_path } from '@/books-utilities/links/ALL_links';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { manual_journals_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import IconEdit from '@/components/icon/icon-edit';
import IconPrinter from '@/components/icon/icon-printer';
import Link from 'next/link';
import React from 'react';
import Single_journal_template from './Single_journal_template';
import Single_journal_dropdown_one from './header_buttons/dropdowns/Single_journal_dropdown_one';
import PrintOrpdf_journal from './DownloadOrPrint/PrintOrpdf_journal';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';

const Main_single_journal_view = async ({ params }) => {
    let journal_id = params['journal-id'];

    let journal = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${manual_journals_api_path}${journal_id ? `/${journal_id}` : ''}`);
        journal = data?.payload?.journal;
        // console.log(expense)
    } catch (error) {
        console.log(error.message);
    }

    if (!journal) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }
    // console.log(journal);
    return (
        <>
            <div className="sticky top-0 z-10 mx-4 mt-2 rounded-md  bg-white py-2 shadow-md dark:bg-black">
                {/* head */}
                {/* <div className="flex w-full items-center justify-between  border-b p-2 dark:bg-dark">
                    <div></div>
                    <div>
                        <Side_single_entity_view_back_button path={manual_journals_page_path} />
                    </div>
                </div> */}
                <div className="flex items-center justify-between p-2">
                    <div className="mr-3 flex gap-2">
                        <div className="border-r">
                            <DynamicLinkCover
                                link={`${journal?.id}/edit`}
                                className="m-1 flex cursor-pointer items-center justify-center rounded-md p-2  px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white dark:text-dark-light"
                            >
                                <IconEdit className="mr-2" />
                                Edit
                            </DynamicLinkCover>
                        </div>
                        <div className="border-r">
                            <PrintOrpdf_journal journal={journal} />
                        </div>
                        <Single_journal_dropdown_one journal={journal} />
                    </div>
                </div>
                {/* head */}
            </div>
            <div className=" my-4 py-4">
                <PDFWrapper pdfName="MyJournal.pdf">
                    <Single_journal_template journal={journal} />
                </PDFWrapper>
            </div>
        </>
    );
};

export default Main_single_journal_view;
