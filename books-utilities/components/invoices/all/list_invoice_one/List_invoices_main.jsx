import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_invoices_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { Suspense } from 'react';
import All_invoices_header from './header/All_invoices_header';
import List_invoices_table from './invoices_table/List_invoices_table';

import FilterAndSearchComponent from './filters/FilterAndSearchComponent';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import dynamic from 'next/dynamic';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { receivables_path } from '@/books-utilities/links/ALL_links';
import IconCaretDown from '@/components/icon/icon-caret-down';

const InvoiceCards = dynamic(() => import('./invoice-cards/InvoiceCards'), {
    ssr: true,
});

const List_invoices_main = async ({ mobile_view, queryParams }) => {
    let invoices = undefined;
    let totalCount = 0;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_invoices_api_path}`, { fields: 'basic', ...queryParams });
        invoices = data?.payload?.invoices_list;
        totalCount = data?.payload?.totalCount;
    } catch (error) {
        console.log(error.message);
    }

    // console.log(invoices)

    if (!invoices) {
        return <Resource_not_found />;
    }

    return (
        <>
            <div className="mx-auto h-full px-6 pb-6 ">
                {mobile_view ? (
                    <span>
                        <DynamicLinkCover link={receivables_path} applybaseurl={true} className="flex items-center gap-1 text-primary">
                            <span>
                                <IconCaretDown className="rotate-[90deg]" />
                            </span>
                            <span>Invoices</span>
                        </DynamicLinkCover>
                    </span>
                ) : null}

                <div className="mt-4">
                    <All_invoices_header mobile_view={mobile_view} />
                </div>

                {mobile_view ? null : (
                    <>
                        <Suspense fallback={<WheelLoaderIcon />}>
                            <InvoiceCards />
                        </Suspense>
                    </>
                )}

                {/* list invoices start */}
                <div className={`mt-6 h-[85%]   bg-white dark:bg-black ${mobile_view ? '' : ' p-6'}`}>
                    <div className={` ${mobile_view ? '' : 'pb-6'}`}>{mobile_view ? null : <FilterAndSearchComponent />}</div>

                    <Suspense
                        fallback={
                            <div className="flex justify-center">
                                <WheelLoaderIcon className="h-5 w-5" />
                            </div>
                        }
                    >
                        <List_invoices_table invoices={invoices} mobile_view={mobile_view} totalCount={totalCount} />
                    </Suspense>
                </div>
                {/* list invoices end */}
            </div>
        </>
    );
};

export default List_invoices_main;
