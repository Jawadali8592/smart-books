'use client';
import IconShoppingCart from '@/components/icon/icon-shopping-cart';
import React from 'react';
import ReactApexChart from 'react-apexcharts';
import CalenderSvg from './CalenderSvg';
import { Loader } from '@mantine/core';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_unpaidInvoices_chart_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getUnpaidInvoices_chart_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useQuery } from '@tanstack/react-query';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import moment from 'moment';
import axios from 'axios';

export default function InvoiceCards() {
    const { isPending, isError, data, refetch, error } = useQuery({
        queryKey: [getUnpaidInvoices_chart_rq_key],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_unpaidInvoices_chart_api_path}`);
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
                <div className="my-10 flex h-full items-center justify-center">
                    <WheelLoaderIcon />
                </div>
            </>
        );
    }
    if (isError) {
        console.error(error?.message);
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    let totalUnpaidreceivables = data?.payload?.totalUnpaidreceivables;
    let totalofOverDueInvoices = data?.payload?.totalofOverDueInvoices;
    let totalAmountOfInvoices = data?.payload?.totalAmountOfInvoices;
    const currency = getCurrencySymbol(data?.payload?.currency) || '';

    //Total Orders
    const totalOrders = {
        series: [
            {
                name: 'receivables',
                data: [28, 40, 36, 52, 38, 60, 38, 52, 36, 40],
            },
        ],
        options: {
            chart: {
                height: 200,
                type: 'area',
                fontFamily: 'Nunito, sans-serif',
                sparkline: {
                    enabled: true,
                },
            },
            stroke: {
                curve: 'smooth',
                width: 2,
            },
            colors: [''],
            labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
            yaxis: {
                min: 0,
                show: false,
            },
            grid: {
                padding: {
                    top: 125,
                    right: 0,
                    bottom: 0,
                    left: 0,
                },
            },
            fill: {
                opacity: 0.25,
                type: 'gradient',
                gradient: {
                    type: 'vertical',
                    shadeIntensity: 1,
                    inverseColors: !1,
                    opacityFrom: 0.3,
                    opacityTo: 0.05,
                    stops: [100, 100],
                },
            },
            tooltip: {
                x: {
                    show: false,
                },
            },
        },
    };
    return (
        <div className="mt-5 grid grid-cols-1 items-center gap-4  md:grid-cols-2 xl:grid-cols-3">
            <div className="panel h-full bg-weathergrad p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="text-[26px] font-semibold">
                            {currency} {totalofOverDueInvoices || 0}
                        </h2>
                        <p className="mt-2">Overdue</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-[#7346D3]">
                        <p className="text-[12px] font-bold">This month</p>
                        <CalenderSvg />
                    </button>
                </div>
                <div className="rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full bg-[#7346D3] p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="text-[26px] font-semibold">
                            {currency} {totalUnpaidreceivables || 0}
                        </h2>
                        <p className="mt-2">Awaiting Payment</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-[#7346D3]">
                        <p className="text-[12px] font-bold">This month</p>
                        <CalenderSvg />
                    </button>
                </div>
                <div className="rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full bg-weathergrad p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="text-[26px] font-semibold">
                            {currency} {totalAmountOfInvoices || 0}
                        </h2>
                        <p className="mt-2">All invoices</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-[#7346D3]">
                        <p className="text-[12px] font-bold">This month</p>
                        <CalenderSvg />
                    </button>
                </div>
                <div className="rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
        </div>
    );
}
