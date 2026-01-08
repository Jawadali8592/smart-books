'use client';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_org_profit_loss_chart_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getProfitLoss_chart_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import Resource_not_found from '../../msg_components/Resource_not_found';
import IncomeExpenseChartSkeletonLoader from './SuspenseSkeletons/IncomeExpenseChartSkeletonLoader ';

const IncomeExpenseChart = () => {
    const isDark = useSelector((state) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const [showLoader, setShowLoader] = useState(true);

    const { isPending, isError, data, refetch, isSuccess } = useQuery({
        queryKey: [getProfitLoss_chart_rq_key],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_org_profit_loss_chart_api_path}`);
            return data;
        },
        staleTime: 20 * 1000,
        cacheTime: 50 * 1000,
        refetchOnMount: true,
        refetchOnWindowFocus: true,
        retry: 2,
    });

    // console.log(data);

    // useEffect(() => {

    //     if (isSuccess && data?.payload) {
    //         // Add a small delay to prevent flickering if data loads very quickly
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

    // Show skeleton loader by default or when loading/pending
    if (isPending) {
        return (
            <div className="flex h-full items-center justify-center">
                <IncomeExpenseChartSkeletonLoader />
            </div>
        );
    }

    if (isError) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    const incomesdata = data?.payload?.incomes || [];
    const expensesdata = data?.payload?.expenses || [];
    const months = data?.payload?.months || [];

    //Revenue Chart
    const revenueChart = {
        series: [
            {
                name: 'Income',
                data: incomesdata,
            },
            {
                name: 'Expenses',
                data: expensesdata,
            },
        ],
        options: {
            chart: {
                height: 300,
                type: 'bar',
                zoom: {
                    enabled: false,
                },
                toolbar: {
                    show: false,
                },
            },
            colors: ['#008000', '#e7515a'],
            dataLabels: {
                enabled: false,
            },
            stroke: {
                show: true,
                width: 2,
                colors: ['transparent'],
            },
            plotOptions: {
                bar: {
                    horizontal: false,
                    columnWidth: '55%',
                    endingShape: 'rounded',
                },
            },
            grid: {
                borderColor: isDark ? '#191e3a' : '#e0e6ed',
            },
            xaxis: {
                categories: months,
                axisBorder: {
                    color: isDark ? '#191e3a' : '#e0e6ed',
                },
            },
            yaxis: {
                opposite: isRtl ? true : false,
                labels: {
                    offsetX: isRtl ? -10 : 0,
                },
            },
            tooltip: {
                theme: isDark ? 'dark' : 'light',
                y: {
                    formatter: function (val) {
                        return val;
                    },
                },
            },
        },
    };

    return (
        <>
            <div className="mb-5 flex  items-start justify-between border-b border-white-light p-5  dark:border-[#1b2e4b] dark:text-white-light">
                <h5 className="text-lg font-semibold ">Income and Expense</h5>
            </div>

            {data?.payload && <ReactApexChart series={revenueChart.series} options={revenueChart.options} type="bar" height={325} width={'100%'} />}
        </>
    );
};

export default IncomeExpenseChart;

