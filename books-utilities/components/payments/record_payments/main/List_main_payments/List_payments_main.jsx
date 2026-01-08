import React, { Suspense } from 'react';
import Header from './Header';
import List_table from './List_table';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_recordpayments_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import FiltersAndSearchOfPayments from './Filters/FiltersAndSearchOfPayments';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { receivables_path, record_payments_path } from '@/books-utilities/links/ALL_links';

const List_payments_main = async ({ mobile_view, queryParams }) => {
    let payments = undefined;
    let totalCount = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_recordpayments_api_path}`, { ...queryParams });
        payments = data?.payload?.payments;
        totalCount = data?.payload?.totalCount;
    } catch (error) {
        console.log(error.message);
    }
    // console.log(JSON.stringify(payments))

    return (
        <>
            <div className="mx-auto h-full p-2 md:p-4">
                {mobile_view && (
                    <DynamicLinkCover link={record_payments_path} applybaseurl={true} className="mb-3 flex cursor-pointer items-center gap-[4px] text-[14px] font-[600] text-primary">
                        <svg height="16" width="17" fill="none" viewBox="0 0 17 16" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.6689 12L6.66895 8L10.6689 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Payments
                    </DynamicLinkCover>
                )}

                <Header mobile_view={mobile_view} />
                <div className={`mt-6 h-[85%]  ${mobile_view ? '' : 'p-5'} bg-white dark:bg-black`}>
                    {!mobile_view ? (
                        <>
                            <FiltersAndSearchOfPayments />
                        </>
                    ) : null}

                    <Suspense
                        fallback={
                            <div className="flex justify-center">
                                <WheelLoaderIcon className="h-5 w-5" />
                            </div>
                        }
                    >
                        <List_table payments={payments} mobile_view={mobile_view} totalCount={totalCount} />
                    </Suspense>
                </div>
            </div>
        </>
    );
};

export default List_payments_main;
