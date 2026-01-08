'use client';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_cashflow_chart_api_path, get_org_profit_loss_chart_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { cashflow_chart_rq_key, getProfitLoss_chart_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import Dropdown from '@/components/dropdown';
import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';
import { Loader } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import Resource_not_found from '../../msg_components/Resource_not_found';

const Cashflowchart = () => {
    const isDark = useSelector((state) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const { isPending, isError, data, refetch } = useQuery({
        queryKey: [cashflow_chart_rq_key],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_cashflow_chart_api_path}`);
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

    const amounts = data?.payload?.balances;
    const months = data?.payload?.months;

    //Revenue Chart
    const revenueChart = {
        series: [
            {
                name: 'Cash flow',
                data: amounts,
            },
        ],
        options: {
            chart: {
                height: 300,
                type: 'line',
                toolbar: false,
            },
            colors: ['#4361EE'],
            tooltip: {
                marker: false,
                y: {
                    formatter(number) {
                        return '' + number;
                    },
                },
            },
            stroke: {
                width: 2,
                curve: 'smooth',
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
                    offsetX: isRtl ? -20 : 0,
                },
            },
            grid: {
                borderColor: isDark ? '#191e3a' : '#e0e6ed',
            },
        },
    };

    return (
        <>
            <div className="mb-5 flex items-start justify-between border-b border-white-light p-5  dark:border-[#1b2e4b] dark:text-white-light">
                <h5 className="text-lg font-semibold ">CashFlow</h5>
            </div>

            <ReactApexChart series={revenueChart.series} options={revenueChart.options} type="line" height={350} width={'100%'} />
        </>
    );
};

export default Cashflowchart;
