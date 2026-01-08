import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import Main_create_journal_form from '@/books-utilities/components/smart-hub/journals/create_journals/Main_create_journal_form';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { manual_journals_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';

const page = async ({ params }) => {
    let journal_id = params['journal-id'];

    let journal = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${manual_journals_api_path}${journal_id ? `/${journal_id}` : ''}`);
        journal = data?.payload?.journal;
        // console.log(expense)
    } catch (error) {
        console.log(error.message);
    }
    // console.log(journal)

    if (!journal) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }
    return (
        <>
            <div>
                <Main_create_journal_form journal_to_edit_ssr={journal} edit={true} />
            </div>
        </>
    );
};

export default page;
