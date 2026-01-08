import All_credit_notes_main from '@/books-utilities/components/credit_notes/list_all/All_credit_notes_main';
import Mian_single_credit_note_view from '@/books-utilities/components/credit_notes/single_credit_note_view/Mian_single_credit_note_view';
import ListingsWrapperMobileView from '@/books-utilities/components/invoices/all/list_invoice_one/ListingsWrapperMobileView';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { credit_notes_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import React, { Suspense } from 'react';

export const metadata = {
    title: 'Credit Notes | SmartBooks',
};

const page = async ({ params }) => {
    let creditnote_id = params['creditnote-id'];
    // console.log(creditnote_id)
    let credit_note = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${credit_notes_base_api_path}${creditnote_id ? `/${creditnote_id}` : ''}`);

        credit_note = data?.payload?.credit_note;
    } catch (error) {
        console.log(error.message);
    }
    // console.log(credit_note);

    return (
        <>
            <div className="flex w-full flex-col lg:flex-row">
                <div className="ml-4 mt-2">
                    <ListingsWrapperMobileView mobile_view={true} title="Select CreditNote">
                        <Suspense
                            fallback={
                                <div className="flex h-screen items-center justify-center ">
                                    <WheelLoaderIcon className="h-5 w-5" />
                                </div>
                            }
                        >
                            <All_credit_notes_main mobile_view={true} />
                        </Suspense>
                    </ListingsWrapperMobileView>{' '}
                </div>

                <div style={{ height: '90vh' }} className="w-full overflow-auto ">
                    {/* <Main_invoice invoice={invoice} /> */}
                    <Mian_single_credit_note_view credit_note={credit_note} />
                </div>
            </div>
        </>
    );
};

export default page;
