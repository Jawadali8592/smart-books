'use client';
import React, { useEffect } from 'react';
import Image from 'next/image';
import { editpenIcon, PhoneIcon, SmileyIcon, subDomainEditIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import AnimateHeight from 'react-animate-height';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Dropdown from '@/components/dropdown';
import ReactApexChart from 'react-apexcharts';
import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';

const Overview = () => {
    const isDark = useSelector((state) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const revenueChart = {
        series: [
            {
                name: 'Income',
                data: [16800, 16800, 15500, 17800, 15500, 17000, 19000, 16000, 15000, 17000, 14000, 17000],
            },
            {
                name: 'Expenses',
                data: [16500, 17500, 16200, 17300, 16000, 19500, 16000, 17000, 16000, 19000, 18000, 19000],
            },
        ],
        options: {
            chart: {
                height: 325,
                type: 'area',
                fontFamily: 'Nunito, sans-serif',
                zoom: {
                    enabled: false,
                },
                toolbar: {
                    show: false,
                },
            },

            dataLabels: {
                enabled: false,
            },
            stroke: {
                show: true,
                curve: 'smooth',
                width: 2,
                lineCap: 'square',
            },
            dropShadow: {
                enabled: true,
                opacity: 0.2,
                blur: 10,
                left: -7,
                top: 22,
            },
            colors: isDark ? ['#2196F3', '#E7515A'] : ['#1B55E2', '#E7515A'],
            markers: {
                discrete: [
                    {
                        seriesIndex: 0,
                        dataPointIndex: 6,
                        fillColor: '#1B55E2',
                        strokeColor: 'transparent',
                        size: 7,
                    },
                    {
                        seriesIndex: 1,
                        dataPointIndex: 5,
                        fillColor: '#E7515A',
                        strokeColor: 'transparent',
                        size: 7,
                    },
                ],
            },
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            xaxis: {
                axisBorder: {
                    show: false,
                },
                axisTicks: {
                    show: false,
                },
                crosshairs: {
                    show: true,
                },
                labels: {
                    offsetX: isRtl ? 2 : 0,
                    offsetY: 5,
                    style: {
                        fontSize: '12px',
                        cssClass: 'apexcharts-xaxis-title',
                    },
                },
            },
            yaxis: {
                tickAmount: 7,
                labels: {
                    formatter: function (value) {
                        return value / 1000 + 'K';
                    },
                    offsetX: isRtl ? -30 : -10,
                    offsetY: 0,
                    style: {
                        fontSize: '12px',
                        cssClass: 'apexcharts-yaxis-title',
                    },
                },
                opposite: isRtl ? true : false,
            },
            grid: {
                borderColor: isDark ? '#191E3A' : '#E0E6ED',
                strokeDashArray: 5,
                xaxis: {
                    lines: {
                        show: false,
                    },
                },
                yaxis: {
                    lines: {
                        show: true,
                    },
                },
                padding: {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                },
            },
            legend: {
                position: 'top',
                horizontalAlign: 'right',
                fontSize: '16px',
                markers: {
                    width: 10,
                    height: 10,
                    offsetX: -2,
                },
                itemMargin: {
                    horizontal: 10,
                    vertical: 5,
                },
            },
            tooltip: {
                marker: {
                    show: true,
                },
                x: {
                    show: false,
                },
            },
            fill: {
                type: 'gradient',
                gradient: {
                    shadeIntensity: 1,
                    inverseColors: false,
                    opacityFrom: isDark ? 0.19 : 0.28,
                    opacityTo: 0.05,
                    stops: isDark ? [100, 100] : [45, 100],
                },
            },
        },
    };

    return (
        <div>
            <h3 className="mb-3 font-bold text-md">Bryxo Limited</h3>
            {/* <div className="grid grid-cols-6 gap-10"> */}

            <div className="w-full">
                <div className="flex items-center gap-10 px-4 py-3 border rounded-md mb-7 border-slate-300">
                    <div>
                        <span className="block mb-2 font-bold">Payment due period</span>
                        <span className="flex items-center gap-10 rounded-md bg-[#F1F2F3] px-4 py-2">Due on Receipt{editpenIcon}</span>
                    </div>

                    <div>
                        <span className="block mb-2 font-bold">Credit Limit</span>
                        <span className="flex items-center py-2 rounded-md ">No Limits</span>
                    </div>
                </div>

                <div>
                    <h3 className="mb-4 ml-4 font-bold text-md">Receivables</h3>

                    <div className="mb-7 flex items-center justify-between rounded-md bg-[#F1F2F3] px-4 py-2">
                        <span className="text-xs font-semibold text-black">Currency</span>
                        <span className="text-xs font-semibold text-black">Outstanding Receivables</span>
                        <span className="text-xs font-semibold text-black">Unused Credits</span>
                    </div>

                    <div className="flex items-center justify-between px-4 py-1 mb-7">
                        <span className="text-xs font-semibold text-slate-400">GBP- Pound Sterling</span>
                        <span className="text-xs font-semibold text-slate-400">£250.00</span>
                        <span className="text-xs font-semibold text-slate-400">£997.00</span>
                    </div>

                    <div className="px-2 mb-4">
                        <button className="rounded-md bg-[#4361EE] px-4 py-2 text-white">Enter Opening Balance</button>
                    </div>
                </div>

                <div className="panel xl:col-span-2">
                    <div className="flex items-center justify-between mb-5 dark:text-white-light">
                        <h5 className="font-semibold text-md">Total Income</h5>
                        <div className="dropdown">
                            <Dropdown
                                offset={[0, 1]}
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                button={<IconHorizontalDots className="text-black/70 hover:!text-primary dark:text-white/70" />}
                            >
                                <ul>
                                    <li>
                                        <button type="button">Weekly</button>
                                    </li>
                                    <li>
                                        <button type="button">Monthly</button>
                                    </li>
                                    <li>
                                        <button type="button">Yearly</button>
                                    </li>
                                </ul>
                            </Dropdown>
                        </div>
                    </div>
                    <p className="text-md dark:text-white-light/90">
                        Total Profit <span className="ml-2 text-primary">$10,840</span>
                    </p>
                    <div className="relative">
                        <div className="bg-white rounded-lg dark:bg-black">
                            {isMounted ? (
                                <ReactApexChart series={revenueChart.series} options={revenueChart.options} type="area" height={325} width={'100%'} />
                            ) : (
                                <div className="grid min-h-[325px] place-content-center bg-white-light/30 dark:bg-dark dark:bg-opacity-[0.08] ">
                                    <span className="inline-flex h-5 w-5 animate-spin rounded-full  border-2 border-black !border-l-transparent dark:border-white"></span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {/* </div> */}
        </div>
    );
};

export default Overview;
