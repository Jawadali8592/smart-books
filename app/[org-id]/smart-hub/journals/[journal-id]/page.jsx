import ListingsWrapperMobileView from '@/books-utilities/components/invoices/all/list_invoice_one/ListingsWrapperMobileView';
import All_journals_main from '@/books-utilities/components/smart-hub/journals/Fetch_journals/All_journals_main';
import Main_single_journal_view from '@/books-utilities/components/smart-hub/journals/Single_journal_view/Main_single_journal_view';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import React, { Suspense } from 'react';

const page = async ({ params }) => {
    return (
        <div className='pt-4'>
            <div className="flex w-full flex-col px-4 lg:flex-row">
                <ListingsWrapperMobileView mobile_view={true} title="Select Expenses">
                    <Suspense
                        fallback={
                            <div className="flex h-full items-center justify-center">
                                <WheelLoaderIcon className="h-5 w-5" />
                            </div>
                        }
                    >
                        <All_journals_main responsiveView={true} />
                    </Suspense>
                </ListingsWrapperMobileView>

                <div style={{ height: '90vh' }} className="w-full overflow-auto">
                    <Main_single_journal_view params={params} />
                </div>
            </div>
        </div>
    );
};

export default page;
