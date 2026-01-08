'use client';

import React from 'react';
import ReactApexChart from 'react-apexcharts';
import CalenderSvg from '../invoices/all/list_invoice_one/invoice-cards/CalenderSvg';


export default function Cardsitems() {
    //Total Orders
    const totalOrders = {
        series: [
            {
                name: 'Sales',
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
        <div className="mt-5 grid grid-cols-1 items-center gap-4 md:mt-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="panel h-full bg-primary p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="text-[26px] font-semibold">£3,192</h2>
                        <p className="mt-2">Low Stock</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-secondary">
                        <p className="text-[12px] font-bold">This month</p>
                        <CalenderSvg/>
                    </button>
                </div>
                <div className="rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full bg-secondary p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="text-[26px] font-semibold">£3,192</h2>
                        <p className="mt-2">Out of Stock</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-secondary">
                        <p className="text-[12px] font-bold">This month</p>
                        <CalenderSvg/>
                    </button>
                </div>
                <div className="rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full bg-primary p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="text-[26px] font-semibold">£3,192</h2>
                        <p className="mt-2">In Stock</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-secondary">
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
