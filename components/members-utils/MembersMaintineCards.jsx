'use client';

import React from 'react';
import ReactApexChart from 'react-apexcharts';

export default function MembersMaintineCards({ members }) {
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
        Refunded: (
            <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M2.31042 10.0835C2.31042 7.09811 2.31042 5.60503 3.23826 4.67799C4.1653 3.75015 5.65838 3.75015 8.64376 3.75015H11.8104C14.7958 3.75015 16.2889 3.75015 17.2159 4.67799C18.1438 5.60503 18.1438 7.09811 18.1438 10.0835V11.6668C18.1438 14.6522 18.1438 16.1453 17.2159 17.0723C16.2889 18.0002 14.7958 18.0002 11.8104 18.0002H8.64376C5.65838 18.0002 4.1653 18.0002 3.23826 17.0723C2.31042 16.1453 2.31042 14.6522 2.31042 11.6668V10.0835Z"
                    stroke="#7346D3"
                    strokeWidth="0.5"
                />
                <path d="M6.2688 3.75015V2.56265M14.1855 3.75015V2.56265M2.7063 7.70849H17.748" stroke="#7346D3" strokeLinecap="round" />
                <path
                    d="M14.9771 14.0418C14.9771 14.2518 14.8936 14.4532 14.7452 14.6016C14.5967 14.7501 14.3953 14.8335 14.1854 14.8335C13.9754 14.8335 13.7741 14.7501 13.6256 14.6016C13.4771 14.4532 13.3937 14.2518 13.3937 14.0418C13.3937 13.8319 13.4771 13.6305 13.6256 13.482C13.7741 13.3336 13.9754 13.2502 14.1854 13.2502C14.3953 13.2502 14.5967 13.3336 14.7452 13.482C14.8936 13.6305 14.9771 13.8319 14.9771 14.0418ZM14.9771 10.8752C14.9771 11.0851 14.8936 11.2865 14.7452 11.435C14.5967 11.5834 14.3953 11.6668 14.1854 11.6668C13.9754 11.6668 13.7741 11.5834 13.6256 11.435C13.4771 11.2865 13.3937 11.0851 13.3937 10.8752C13.3937 10.6652 13.4771 10.4638 13.6256 10.3154C13.7741 10.1669 13.9754 10.0835 14.1854 10.0835C14.3953 10.0835 14.5967 10.1669 14.7452 10.3154C14.8936 10.4638 14.9771 10.6652 14.9771 10.8752ZM11.0187 14.0418C11.0187 14.2518 10.9353 14.4532 10.7868 14.6016C10.6384 14.7501 10.437 14.8335 10.2271 14.8335C10.0171 14.8335 9.81572 14.7501 9.66726 14.6016C9.51879 14.4532 9.43538 14.2518 9.43538 14.0418C9.43538 13.8319 9.51879 13.6305 9.66726 13.482C9.81572 13.3336 10.0171 13.2502 10.2271 13.2502C10.437 13.2502 10.6384 13.3336 10.7868 13.482C10.9353 13.6305 11.0187 13.8319 11.0187 14.0418ZM11.0187 10.8752C11.0187 11.0851 10.9353 11.2865 10.7868 11.435C10.6384 11.5834 10.437 11.6668 10.2271 11.6668C10.0171 11.6668 9.81572 11.5834 9.66726 11.435C9.51879 11.2865 9.43538 11.0851 9.43538 10.8752C9.43538 10.6652 9.51879 10.4638 9.66726 10.3154C9.81572 10.1669 10.0171 10.0835 10.2271 10.0835C10.437 10.0835 10.6384 10.1669 10.7868 10.3154C10.9353 10.4638 11.0187 10.6652 11.0187 10.8752ZM7.06038 14.0418C7.06038 14.2518 6.97698 14.4532 6.82851 14.6016C6.68004 14.7501 6.47868 14.8335 6.26872 14.8335C6.05875 14.8335 5.85739 14.7501 5.70892 14.6016C5.56046 14.4532 5.47705 14.2518 5.47705 14.0418C5.47705 13.8319 5.56046 13.6305 5.70892 13.482C5.85739 13.3336 6.05875 13.2502 6.26872 13.2502C6.47868 13.2502 6.68004 13.3336 6.82851 13.482C6.97698 13.6305 7.06038 13.8319 7.06038 14.0418ZM7.06038 10.8752C7.06038 11.0851 6.97698 11.2865 6.82851 11.435C6.68004 11.5834 6.47868 11.6668 6.26872 11.6668C6.05875 11.6668 5.85739 11.5834 5.70892 11.435C5.56046 11.2865 5.47705 11.0851 5.47705 10.8752C5.47705 10.6652 5.56046 10.4638 5.70892 10.3154C5.85739 10.1669 6.05875 10.0835 6.26872 10.0835C6.47868 10.0835 6.68004 10.1669 6.82851 10.3154C6.97698 10.4638 7.06038 10.6652 7.06038 10.8752Z"
                    fill="#7346D3"
                />
            </svg>
        ),
        disputed: (
            <svg height="30" width="36" fill="none" viewBox="0 0 43 36" xmlns="http://www.w3.org/2000/svg">
                <rect height="34.8987" width="42.2303" fill="#DCCFF7" rx="9.30632" x="0.103516" y="0.204102" />
                <path
                    d="M16.5127 25.5C16.1288 25.5 15.8085 25.3717 15.5518 25.115C15.2952 24.8583 15.1666 24.5381 15.166 24.1542V11.8458C15.166 11.4625 15.2946 11.1425 15.5518 10.8858C15.8091 10.6292 16.1293 10.5006 16.5127 10.5H22.5235C22.703 10.5 22.8774 10.5361 23.0468 10.6083C23.2163 10.6806 23.3613 10.7775 23.4818 10.8992L26.4327 13.85C26.5532 13.9711 26.6499 14.1161 26.7227 14.285C26.7955 14.4539 26.8318 14.6283 26.8318 14.8083V24.1533C26.8318 24.5367 26.7032 24.8569 26.446 25.1142C26.1888 25.3714 25.8691 25.5 25.4868 25.5H16.5127ZM22.666 13.9933V11.3333H16.5127C16.3843 11.3333 16.2666 11.3867 16.1593 11.4933C16.0521 11.6 15.9988 11.7175 15.9993 11.8458V24.1542C15.9993 24.2819 16.0527 24.3994 16.1593 24.5067C16.266 24.6139 16.3835 24.6672 16.5118 24.6667H25.4868C25.6146 24.6667 25.7321 24.6133 25.8393 24.5067C25.9466 24.4 25.9999 24.2822 25.9993 24.1533V14.6667H23.3393C23.1455 14.6667 22.9849 14.6028 22.8577 14.475C22.7305 14.3472 22.6666 14.1867 22.666 13.9933Z"
                    fill="#7346D3"
                />
            </svg>
        ),

        uncaptured: (
            <svg height="30" width="36" fill="none" viewBox="0 0 43 36" xmlns="http://www.w3.org/2000/svg">
                <rect height="34.8987" width="42.2303" fill="#AEC7FA" rx="9.30632" x="0.271484" y="0.204102" />
                <path
                    d="M15.3715 19.6931V20.9431C15.3715 21.2746 15.5309 21.5926 15.8146 21.827C16.0982 22.0614 16.483 22.1931 16.8841 22.1931H18.3967M24.4472 12.1931H25.9598C26.3609 12.1931 26.7457 12.3248 27.0293 12.5592C27.313 12.7937 27.4724 13.1116 27.4724 13.4431V14.6931M24.4472 22.1931H25.9598C26.3787 22.1931 26.7577 22.0525 27.0314 21.825M19.811 15.8725C19.3921 16.226 19.1593 16.7021 19.1633 17.1969C19.1674 17.6917 19.4079 18.1651 19.8326 18.514C20.2572 18.8629 20.8315 19.0588 21.4303 19.0593C22.029 19.0597 22.6037 18.8645 23.0291 18.5162M23.4677 16.3812C23.2452 15.9983 22.8719 15.6891 22.4089 15.5044M15.3715 14.6931V13.4431C15.3715 13.1006 15.5379 12.7906 15.8079 12.565M14.6152 11.5681L28.2287 22.8181"
                    stroke="#144FC7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.25"
                />
            </svg>
        ),
    };
    return (
        <div className="mt-5  grid h-[205px]  grid-cols-3   gap-6 md:mt-8    ">
            {/* <div className="mt-5 grid h-full w-full grid-cols-2 items-center gap-4  md:mt-8 md:grid-cols-3 2xl:grid-cols-6"> */}

            <div className="panel bg-[#144FC7] p-0">
                <div className="absolute flex w-full items-start justify-between md:flex-nowrap flex-wrap p-5">
                    <div className="relative text-white-light">
                        <p className="mt-2 text-[20px] font-bold">{members?.length?.toLocaleString()}</p>
                        <h2 className="mt-3">All members</h2>
                    </div>

                    <button className="md:flex hidden md:mt-0 mt-4  items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-[12px] font-bold text-[#7346D3]">
                        <h2>This month</h2>
                        <p className="text-[12px] font-bold">{svgs.Refunded} </p>
                    </button>
                </div>
                <div className="mt-8 rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
            <div className="panel h-full   bg-secondary p-0">
                <div className="absolute flex w-full items-start md:flex-nowrap flex-wrap justify-between p-5">
                    <div className="relative text-white-light">
                        <p className="mt-2 text-[20px] font-bold">{members?.filter((member) => member.role === 'admin')?.length?.toLocaleString()}</p>
                        <h2 className="mt-3">Admins</h2>
                    </div>
                    <button className="md:flex hidden items-center gap-2 md:mt-0 mt-4  rounded-md bg-[#DCCFF7] p-2 px-3 text-[12px] font-bold text-[#7346D3]">
                        <h2>This month</h2>
                        <p className="text-[12px] font-bold">{svgs.Refunded} </p>
                    </button>
                </div>
                <div className="mt-8 rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>

            <div className="panel h-full   bg-[#144FC7] p-0">
                <div className="absolute flex w-full items-start justify-between md:flex-nowrap flex-wrap p-5">
                    <div className="relative text-white-light">
                        <p className="mt-2 text-[20px] font-bold">{members?.filter((member) => member.approved === false)?.length?.toLocaleString()}</p>
                        <h2 className="mt-3">Guest</h2>
                    </div>
                    <button className="md:flex hidden md:mt-0 mt-4  items-center gap-2 rounded-md bg-[#DCCFF7] p-2 px-3 text-[12px] font-bold text-[#7346D3]">
                        <h2>This month</h2>
                        <p className="text-[12px] font-bold">{svgs.Refunded} </p>
                    </button>
                </div>
                <div className="mt-8 rounded-lg bg-transparent">
                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={180} width={'100%'} />
                </div>
            </div>
        </div>
    );
}
