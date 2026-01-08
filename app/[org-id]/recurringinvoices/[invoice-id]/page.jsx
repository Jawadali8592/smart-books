import All_expenses_main from '@/books-utilities/components/expenses/list_all/All_expenses_main';
import Main_single_expense_view from '@/books-utilities/components/expenses/Single_expense_view/Main_single_expense_view';
import ListingsWrapperMobileView from '@/books-utilities/components/invoices/all/list_invoice_one/ListingsWrapperMobileView';
import List_recurring_invoices_main from '@/books-utilities/components/recurring/recurring_invoices/list/List_recurring_invoices_main';
import Main_single_recurring_invoice_view from '@/books-utilities/components/recurring/recurring_invoices/single_view/Main_single_recurring_invoice_view';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_expense_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import React, { Suspense } from 'react';

export const metadata = {
    title: 'Reccurring Invoice | SmartBooks',
};

const page = async ({ params }) => {
    return (
        <>
            <div className="flex w-full flex-col  pl-4   mt-3 lg:flex-row">
                <div>
                    <ListingsWrapperMobileView mobile_view={true} title="Select Invoices">
                        <Suspense
                            fallback={
                                <div className="flex items-center border border-red-950 justify-center">
                                    <WheelLoaderIcon className="h-5 w-5" />
                                </div>
                            }
                        >
                            <List_recurring_invoices_main mobile_view={true} />
                        </Suspense>
                    </ListingsWrapperMobileView>
                </div>

                <div style={{ height: '90vh' }} className="w-full  overflow-auto">
                    <Main_single_recurring_invoice_view params={params} />
                </div>
            </div>
        </>
    );
};

export default page;
