import IconCashBanknotes from '@/components/icon/icon-cash-banknotes';
import { useSelector } from 'react-redux';
import Resource_not_found from '../../msg_components/Resource_not_found';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { getUnpaidInvoices_chart_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_unpaidInvoices_chart_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useQuery } from '@tanstack/react-query';
import TotalReceivablesSkeletonLoader from './SuspenseSkeletons/TotalReceivablesSkeletonLoader';
import { useEffect, useState } from 'react';

const TotalReceivablesChart = () => {
    const isDark = useSelector((state) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const [showLoader, setShowLoader] = useState(true);

    const { isPending, isError, data, refetch, isLoading, isSuccess } = useQuery({
        queryKey: [getUnpaidInvoices_chart_rq_key],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_unpaidInvoices_chart_api_path}`);
            return data;
        },
        staleTime: 20 * 1000,
        cacheTime: 50 * 1000,
        refetchOnMount: true,
        refetchOnWindowFocus: true,
        retry: 2,
    });

    // useEffect(() => {
    //     if (isSuccess && data?.payload) {
    //         const timer = setTimeout(() => {
    //             setShowLoader(false);
    //         }, 100);
    //         return () => clearTimeout(timer);
    //     } else {
    //         setShowLoader(true);
    //     }
    // }, [isSuccess, data]);

    // function renderSkeletonLoader() {

    // }

    if (isPending) {
        return (
            <>
                <div className="flex h-full items-center justify-center">
                    <TotalReceivablesSkeletonLoader />
                </div>
            </>
        );
    }

    if (isError) {
        console.log(isError);
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    const TotalAmount = data?.payload?.totalUnpaidreceivables || 0;
    const currency = getCurrencySymbol(data?.payload?.currency) || '';

    // Handle case where data is successful but required fields are missing
    // if (!TotalAmount || !currency) {
    //     return renderSkeletonLoader();
    // }

    return (
        <>
            <div className="mb-5 flex items-center justify-between dark:text-white-light">
                <h5 className="cursor-pointer text-lg font-semibold ">Total Receivables</h5>
            </div>
            <div className="space-y-9">
                <div className="flex items-center">
                    <div className="h-9 w-9 ltr:mr-3 rtl:ml-3">
                        <div className="grid h-9 w-9 place-content-center rounded-full bg-warning-light text-warning dark:bg-warning dark:text-warning-light">
                            <IconCashBanknotes />
                        </div>
                    </div>
                    <div className="flex-1">
                        <div className="mb-2 flex font-semibold text-white-dark ">
                            <h6>Total Unpaid Invoices </h6>
                            <p className="ltr:ml-auto rtl:mr-auto">
                                {currency} {TotalAmount}
                            </p>
                        </div>
                        <div className="h-2 w-full rounded-full bg-dark-light shadow dark:bg-[#1b2e4b]">
                            <div className="h-full w-full rounded-full bg-[#f09819]" style={{ width: '100%' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TotalReceivablesChart;
