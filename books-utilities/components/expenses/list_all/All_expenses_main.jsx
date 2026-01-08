import React, { Suspense } from 'react';
import All_expenses_header from './header/All_expenses_header';
import { all_expenses_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import List_expenses_table from './table_view/List_expenses_table';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import FiltersAndSearchOfExpenses from './filters/FiltersAndSearchOfExpenses';

const All_expenses_main = async ({ mobile_view, queryParams }) => {
    let expenses = undefined;
    let totalCount = 0;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${all_expenses_api_path}`, { ...queryParams });

        expenses = data?.payload?.expenses;
        totalCount = data?.payload?.totalCount;
    } catch (error) {
        console.log(error.message);
    }
    // console.log(expenses);
    return (
        <>
            <div className={`mx-auto h-full  ${mobile_view ? 'p-3' : 'p-5'}`}>
                <All_expenses_header mobile_view={mobile_view} />
                <div className={`mt-6 h-[85%] ${mobile_view ? '' : 'p-5'}  bg-white  dark:bg-black`}>
                    {!mobile_view && (
                        <>
                            {' '}
                            <FiltersAndSearchOfExpenses />
                        </>
                    )}

                    <div className="mt-5 h-[85%] ">
                        <Suspense
                            fallback={
                                <div className="flex justify-center">
                                    <WheelLoaderIcon className="h-5 w-5" />
                                </div>
                            }
                        >
                            <List_expenses_table expenses_all={expenses} mobile_view={mobile_view} totalCount={totalCount} />
                        </Suspense>
                    </div>
                </div>
            </div>
        </>
    );
};

export default All_expenses_main;