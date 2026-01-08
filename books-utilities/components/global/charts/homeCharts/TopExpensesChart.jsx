'use client';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_expenses_chart_api_path, get_org_profit_loss_chart_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getExpenses_chart_rq_key, getProfitLoss_chart_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import Dropdown from '@/components/dropdown';
import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';
import { Loader } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import Resource_not_found from '../../msg_components/Resource_not_found';

const TopExpensesChart = () => {
    const isDark = useSelector((state) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const { isPending, isError, data, refetch } = useQuery({
        queryKey: [getExpenses_chart_rq_key],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_expenses_chart_api_path}`);
            return data;
        },
        staleTime: 20 * 1000,
        cacheTime: 50 * 1000,
        refetchOnMount: true,
        refetchOnWindowFocus: true,
        retry: 2, // Retry twice on failure
    });

    if (isPending) {
        return (
            <>
                <div className="flex h-full items-center justify-center">
                    <Loader />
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

    // //Sales By Category
    const salesData = data?.payload;

    const salesByCategory = {
        series: salesData.map((item) => item.amount), // Dynamically assign amounts from the sales data
        options: {
            chart: {
                type: 'donut',
            },
            dataLabels: {
                enabled: false,
            },
            responsive: [
                {
                    breakpoint: 480,
                    options: {
                        chart: {
                            width: 200,
                        },
                        legend: {
                            position: 'bottom',
                        },
                    },
                },
            ],
            labels: salesData.map((item) => item.account_name), // Dynamically set the labels based on account names
        },
    };
    
 


    return (
        <>
            <div className="mb-5 flex items-center">
                <h5 className="text-lg font-semibold dark:text-white-light">Top Expenses</h5>
            </div>
            <div>
                <div className="overflow-hidden rounded-lg bg-white dark:bg-black">
                    {salesData?.length > 0 ? (
                        <ReactApexChart series={salesByCategory.series} options={salesByCategory.options} type="donut" height={460} />
                    ) : (
                        <div className="grid min-h-[325px] place-content-center bg-white-light/30 dark:bg-dark dark:bg-opacity-[0.08] ">
                            No Expense recorded for this fiscal year
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default TopExpensesChart;
