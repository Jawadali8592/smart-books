import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import FullPageModal from '@/books-utilities/components/global/global_modals/page_modals/FullPageModal';
import { invoiceIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { creditnotes_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { credit_notes_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import dynamic from 'next/dynamic';
import React, { Suspense } from 'react';

const Main_credit_form = dynamic(() => import('@/books-utilities/components/credit_notes/add_new/Main_credit_form'), {
    ssr: true,
});

const page = async ({ params }) => {
    let creditnote_id = params['creditnote-id'];
    const refresh = await revalidate();
    // console.log(creditnote_id)
    let credit_note = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${credit_notes_base_api_path}${creditnote_id ? `/${creditnote_id}` : ''}`);

        credit_note = data?.payload?.credit_note;
    } catch (error) {
        console.log(error.message);
    }
    // console.log(credit_note);
    const pageHeaderForEditeCreditNote = (
        <>
            <div className="flex items-center gap-2">
                {invoiceIcon}

                <h2 className="text-[18px] font-semibold dark:text-dark-light">Edit Credit Note</h2>
            </div>

            <div className="flex items-center gap-3  ">
                <Side_single_entity_view_back_button path={creditnotes_path} />
            </div>
        </>
    );

    return (
        <>
            {credit_note && (
                <>
                    <Suspense
                        fallback={
                            <>
                                <div className="flex w-screen items-center justify-center">
                                    <WheelLoaderIcon />
                                </div>
                            </>
                        }
                    >
                        <div className="container relative z-40">
                            <FullPageModal navbar={pageHeaderForEditeCreditNote}>
                                <Main_credit_form creditNote_to_edit={credit_note} editMode={true} />
                            </FullPageModal>
                        </div>
                    </Suspense>
                </>
            )}
        </>
    );
};

export default page;
