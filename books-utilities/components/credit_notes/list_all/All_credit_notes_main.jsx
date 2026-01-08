import React from 'react';
import All_credit_notes_header from './header/All_credit_notes_header';
import List_credit_notes from './table_view/List_credit_notes';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_credit_notes_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Resource_not_found from '../../global/msg_components/Resource_not_found';
import CreditNotesFilters from './Filters/CreditNotesFilters';
import DynamicLinkCover from '../../global/Link_component/DynamicLinkCover';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { credit_notes, receivables_path } from '@/books-utilities/links/ALL_links';

const All_credit_notes_main = async ({ mobile_view, queryParams }) => {
    let credit_notes_all = undefined;
    let totalCount = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_credit_notes_api_path}`, { ...queryParams });
        credit_notes_all = data?.payload?.credit_notes;
        totalCount = data?.payload?.totalCount;
    } catch (error) {
        console.log(error.message);
    }
    if (!credit_notes_all) {
        return <Resource_not_found />;
    }

    // console.log(JSON.stringify(credit_notes_all))
    // console.log(totalCount)
    // console.log(credit_notes_all)
    return (
        <>
            <div className={`mx-auto ${mobile_view ? "pb-3 px-3 ":"p-6"} w-full `}>
               
                {mobile_view ? (
                    <span>
                        <DynamicLinkCover link={credit_notes} applybaseurl={true} className={`flex gap-1 items-center  ${mobile_view ? "pb-3" :""}  text-primary`}>
                            <span>
                                <IconCaretDown className="rotate-[90deg]" />
                            </span>
                            <span>Credit Notes</span>
                        </DynamicLinkCover>
                    </span>
                ) : null}

                <All_credit_notes_header mobile_view={mobile_view} />
           
                <div className=" mt-3">
                    <List_credit_notes credit_notes_all={credit_notes_all} mobile_view={mobile_view} totalCount={totalCount} />
                </div>
            </div>
        </>
    );
};

export default All_credit_notes_main;
