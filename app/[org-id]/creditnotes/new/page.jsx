import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import FullPageModal from '@/books-utilities/components/global/global_modals/page_modals/FullPageModal';
import { invoiceIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { creditnotes_path } from '@/books-utilities/links/ALL_links';
import get_default_ref_id_ssr from '@/books-utilities/utils/actions/get_default_ref_id';

import { num_of_counts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import dynamic from 'next/dynamic';
import React, { Suspense } from 'react';

const Main_credit_form = dynamic(() => import('@/books-utilities/components/credit_notes/add_new/Main_credit_form'), {
    ssr: true,
});

export const metadata = {
    title: 'Create New | Credit Notes | SmartBooks',
};

const Page = async () => {
    const default_number = await get_default_ref_id_ssr('creditnote');

    const pageHeaderForCreateCreditNote = (
        <>
            <div className="flex items-center gap-2">
               
                {invoiceIcon}

                <h2 className="text-[18px] dark:text-dark-light font-semibold">Create Credit Note</h2>
            </div>

            <div className="flex items-center gap-3  ">
                <Side_single_entity_view_back_button path={creditnotes_path} />
            </div>
        
        </>

    );

    return (
        <>
            {default_number && (
                <>
                    <Suspense
                        fallback={
                            <>
                                <div className="flex w-screen items-center justify-center m-10">
                                    <WheelLoaderIcon />
                                </div>
                            </>
                        }
                    >
                        <div className="relative z-40">
                            <FullPageModal navbar={pageHeaderForCreateCreditNote}>
                                <Main_credit_form default_ref_id_ssr={default_number} />
                            </FullPageModal>
                        </div>
                    </Suspense>
                </>
            )}
        </>
    );
};

export default Page;
