import React from 'react';
import All_journals_page_header from './header/All_journals_page_header';
import { manual_journals_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import List_journals_table from './table_view/List_journals_table';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { manual_journals_page_path } from '@/books-utilities/links/ALL_links';
import IconCaretDown from '@/components/icon/icon-caret-down';

const All_journals_main = async ({ responsiveView }) => {
    let Journals = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${manual_journals_api_path}`);
        Journals = data?.payload?.Journals;
        // console.log(expenses);
    } catch (error) {
        console.log(error.message);
    }
    // console.log(Journals);
    return (
        <div className="">
            <div className="mx-auto  w-full md:w-[97%]">
                {!responsiveView && (
                    <h2 className="py-6 text-[14px] font-bold">
                        <span className="text-primary">SmartHub</span> . Manual Journal
                    </h2>
                )}

                {responsiveView && (
                    <span className=''>
                        <DynamicLinkCover link={manual_journals_page_path} applybaseurl={true} className="flex pb-2 items-center gap-1 text-primary">
                            <span className=''>
                                <IconCaretDown className="rotate-[90deg]" />
                            </span>
                            <span>Manual Journals</span>
                        </DynamicLinkCover>
                    </span>
                )}

                <All_journals_page_header responsiveView={responsiveView} />
                <div className="">
                    <List_journals_table journals_all={Journals} responsiveView={responsiveView} />
                </div>
            </div>
        </div>
    );
};

export default All_journals_main;
