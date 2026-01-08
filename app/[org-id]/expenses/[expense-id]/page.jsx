import All_expenses_main from '@/books-utilities/components/expenses/list_all/All_expenses_main';
import Main_single_expense_view from '@/books-utilities/components/expenses/Single_expense_view/Main_single_expense_view';
import ListingsWrapperMobileView from '@/books-utilities/components/invoices/all/list_invoice_one/ListingsWrapperMobileView';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_expense_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import React, { Suspense } from 'react';

export const metadata = {
    title: 'CGS | Expenses | SmartBooks',
};

const page = async ({ params }) => {
    return (
        <div>


<h2 className='px-5 pt-5 pb-3 text-[14px] font-[600]'><span className='text-primary'>Expense</span> .  View Expense</h2>

            <div className="flex w-full flex-col lg:flex-row px-4">
              
                    <ListingsWrapperMobileView mobile_view={true} title="Select Expenses">
                        <Suspense
                            fallback={
                                <div className="flex h-full items-center justify-center">
                                    <WheelLoaderIcon className="h-5 w-5" />
                                </div>
                            }
                        >
                            <All_expenses_main mobile_view={true} />
                        </Suspense>
                    </ListingsWrapperMobileView>
            

                <div style={{ height: '90vh' }} className="w-full overflow-auto">
                    <Main_single_expense_view params={params} />
                </div>
            </div>
        </div>
    );
};

export default page;
