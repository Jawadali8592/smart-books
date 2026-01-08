'use client';

import React from 'react';
import ReactApexChart from 'react-apexcharts';

export default function MaintineCards() {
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

    const svgs = {
        all: (
            <svg height="17" width="19" fill="none" viewBox="0 0 19 17" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_84_2177)">
                <path d="M9.91252 2.28792L16.9509 4.61448C17.2246 4.70496 17.4436 4.9764 17.4436 5.21552V7.36117C17.4436 7.71662 17.0917 8.00744 16.6615 8.00744H2.58478C2.15465 8.00744 1.80273 7.71662 1.80273 7.36117V5.21552C1.80273 4.9764 2.02171 4.70496 2.29542 4.61448L9.33381 2.28792C9.49022 2.23622 9.75611 2.23622 9.91252 2.28792Z" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.775527"/>
                <path d="M17.4436 15.1161H1.80273V13.1773C1.80273 12.8219 2.15465 12.5311 2.58478 12.5311H16.6615C17.0917 12.5311 17.4436 12.8219 17.4436 13.1773V15.1161Z" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.775527"/>
                <path d="M3.3667 12.5308V8.0069" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.775527"/>
                <path d="M6.49438 12.5308V8.0069" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.775527"/>
                <path d="M9.62256 12.5308V8.0069" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.775527"/>
                <path d="M12.7512 12.5308V8.0069" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.775527"/>
                <path d="M15.8789 12.5308V8.0069" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.775527"/>
                <path d="M1.02026 15.1161H18.2252" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.775527"/>
                <path d="M9.62253 6.39136C10.2704 6.39136 10.7956 5.95734 10.7956 5.42195C10.7956 4.88656 10.2704 4.45255 9.62253 4.45255C8.97468 4.45255 8.44946 4.88656 8.44946 5.42195C8.44946 5.95734 8.97468 6.39136 9.62253 6.39136Z" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.775527"/>
            </g>
            <defs>
                <clipPath id="clip0_84_2177">
                    <rect height="15.5105" width="18.769" fill="white" transform="translate(0.238281 0.897949)"/>
                </clipPath>
            </defs>
        </svg>
        ),
        succeeded: (
            <svg height="16" width="19" fill="none" viewBox="0 0 19 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.58744 7.72437L8.42357 10.0681L13.5286 5.84937M16.932 8.19312C16.932 9.80928 16.1551 11.3592 14.7722 12.502C13.3893 13.6448 11.5137 14.2869 9.55802 14.2869C7.60233 14.2869 5.72674 13.6448 4.34386 12.502C2.96098 11.3592 2.18408 9.80928 2.18408 8.19312C2.18408 6.57695 2.96098 5.02698 4.34386 3.88418C5.72674 2.74138 7.60233 2.09937 9.55802 2.09937C11.5137 2.09937 13.3893 2.74138 14.7722 3.88418C16.1551 5.02698 16.932 6.57695 16.932 8.19312Z" stroke="#21649C" strokeLinejoin="round" strokeWidth="0.9375"/>
        </svg>
        ),
        Refunded: (
<svg height="16" width="19" fill="none" viewBox="0 0 19 16" xmlns="http://www.w3.org/2000/svg">
	<path d="M3.7764 5.69311L3.50867 5.91436L3.2417 5.69311L3.50867 5.47186L3.7764 5.69311ZM7.55791 12.8806C7.45762 12.8806 7.36144 12.8477 7.29052 12.7891C7.2196 12.7305 7.17976 12.651 7.17976 12.5681C7.17976 12.4852 7.2196 12.4057 7.29052 12.3471C7.36144 12.2885 7.45762 12.2556 7.55791 12.2556V12.8806ZM7.29018 9.03936L3.50867 5.91436L4.04414 5.47186L7.82564 8.59686L7.29018 9.03936ZM3.50867 5.47186L7.29018 2.34686L7.82564 2.78936L4.04414 5.91436L3.50867 5.47186ZM3.7764 5.38061H11.7176V6.00561H3.7764V5.38061ZM11.7176 12.8806H7.55791V12.2556H11.7176V12.8806ZM16.2554 9.13061C16.2554 10.1252 15.7773 11.079 14.9263 11.7823C14.0753 12.4855 12.9211 12.8806 11.7176 12.8806V12.2556C12.7205 12.2556 13.6823 11.9264 14.3915 11.3403C15.1007 10.7543 15.4991 9.95941 15.4991 9.13061H16.2554ZM11.7176 5.38061C12.9211 5.38061 14.0753 5.7757 14.9263 6.47896C15.7773 7.18222 16.2554 8.13605 16.2554 9.13061H15.4991C15.4991 8.30181 15.1007 7.50696 14.3915 6.9209C13.6823 6.33485 12.7205 6.00561 11.7176 6.00561V5.38061Z" fill="#144FC7"/>
</svg>
        ),
        disputed: (
            <svg height="16" width="19" fill="none" viewBox="0 0 19 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.04492 3.19312V13.1931H15.1457" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15.153 10.6931L15.145 10.6994" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15.153 8.19312L15.145 8.19937" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15.153 5.69312L15.145 5.69937" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15.153 3.19312L15.145 3.19937" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6.07728 3.19312L6.06934 3.19937" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9.10242 3.19312L9.09448 3.19937" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12.1278 3.19312L12.1199 3.19937" stroke="#7346D3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        ),
        failed: (
            <svg height="16" width="19" fill="none" viewBox="0 0 19 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.2046 7.88062V5.06812L11.8012 1.94312H3.86006C3.44237 1.94312 3.10376 2.22294 3.10376 2.56812V13.8181C3.10376 14.1633 3.44237 14.4431 3.86006 14.4431H8.39787" stroke="#21649C" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11.0449 10.0681L15.5827 13.8181" stroke="#21649C" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15.5827 10.0681L11.0449 13.8181" stroke="#21649C" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11.4231 1.94312V5.06812H15.2046" stroke="#21649C" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        ),
        uncaptured: (
            <svg height="16" width="19" fill="none" viewBox="0 0 19 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.37202 10.6931V11.9431C3.37202 12.2746 3.53139 12.5926 3.81506 12.827C4.09872 13.0614 4.48346 13.1931 4.88463 13.1931H6.39723M12.4476 3.19312H13.9602C14.3614 3.19312 14.7461 3.32481 15.0298 3.55923C15.3135 3.79365 15.4728 4.11159 15.4728 4.44312V5.69312M12.4476 13.1931H13.9602C14.3792 13.1931 14.7581 13.0525 15.0319 12.825M7.81151 6.87249C7.39261 7.22605 7.1598 7.70211 7.16384 8.19691C7.16787 8.69172 7.40843 9.16514 7.83307 9.514C8.2577 9.86285 8.832 10.0588 9.43076 10.0593C10.0295 10.0597 10.6042 9.8645 11.0296 9.51624M11.4682 7.38124C11.2457 6.99826 10.8724 6.68909 10.4094 6.50437M3.37202 5.69312V4.44312C3.37202 4.10062 3.53841 3.79062 3.80841 3.56499M2.61572 2.56812L16.2292 13.8181" stroke="#144FC7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25"/>
        </svg>
        ),
    };
    return (
        <div className="mt-5  grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6  md:mt-8">
            {/* <div className="mt-5 grid h-full w-full grid-cols-2 items-center gap-4  md:mt-8 md:grid-cols-3 2xl:grid-cols-6"> */}
            <div className="panel h-full   bg-secondary p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="">Active users</h2>
                        <p className="mt-2 text-[20px] font-bold">1</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-secondary">
                        <p className="text-[12px] font-bold">{svgs.all} </p>
                    </button>
                </div>
                <div className="-mt-6 rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full   bg-[#21649C] p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="">Inactive Users</h2>
                        <p className="mt-2 text-[20px] font-bold">0</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#C3E4FF] p-2 px-3 text-[#21649C]">
                        <p className="text-[12px] font-bold">{svgs.succeeded} </p>
                    </button>
                </div>
                <div className="-mt-6 rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full   bg-[#144FC7] p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="">Deactivate users</h2>
                        <p className="mt-2 text-[20px] font-bold">0</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#AEC7FA] p-2 px-3 text-[#144FC7]">
                        <p className="text-[12px] font-bold">{svgs.Refunded} </p>
                    </button>
                </div>
                <div className="-mt-6 rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full   bg-secondary p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="">Pending Invite</h2>
                        <p className="mt-2 text-[20px] font-bold">0</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-secondary">
                        <p className="text-[12px] font-bold">{svgs.disputed} </p>
                    </button>
                </div>
                <div className="-mt-6 rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full   bg-[#21649C] p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="">Invite Bounced</h2>
                        <p className="mt-2 text-[20px] font-bold">0</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#C3E4FF] p-2 px-3 text-[#21649C]">
                        <p className="text-[12px] font-bold">{svgs.failed} </p>
                    </button>
                </div>
                <div className="-mt-6 rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full   bg-[#144FC7] p-0">
                <div className="absolute flex w-full items-center justify-between p-5">
                    <div className="relative text-white-light">
                        <h2 className="">User Enrolled in 2FA</h2>
                        <p className="mt-2 text-[20px] font-bold">0</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-md bg-[#AEC7FA] p-2 px-3 text-[#144FC7]">
                        <p className="text-[12px] font-bold">{svgs.uncaptured} </p>
                    </button>
                </div>
                <div className="-mt-6 rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
        </div>
    );
}
