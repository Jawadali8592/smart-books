import ListingsWrapperMobileView from '@/books-utilities/components/invoices/all/list_invoice_one/ListingsWrapperMobileView';
import All_items_main_file from '@/books-utilities/components/items/list_all/All_items_main_file';
import Main_single_item from '@/books-utilities/components/items/Single_item/Main_single_item';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import React, { Suspense } from 'react';

export const metadata = {
    title: 'Item Name | Inventory | SmartBooks',
};

const page = ({ params }) => {
    return (
        <>
            <div className="flex w-full flex-col  p-4 lg:flex-row">
                <ListingsWrapperMobileView mobile_view={true} title="Select Expenses">
                    <Suspense
                        fallback={
                            <div className="flex h-full items-center justify-center">
                                <WheelLoaderIcon className="h-5 w-5" />
                            </div>
                        }
                    >
                        <All_items_main_file mobile_view={true} />
                    </Suspense>
                </ListingsWrapperMobileView>

                <div style={{ height: '90vh' }} className="w-full  overflow-auto">
                    <Main_single_item params={params} />
                </div>
            </div>
        </>
    );
};

export default page;
