import { threedot } from '@/books-utilities/components/global/SVGS/AllSvgs';
import React from 'react';

export default function ViewModeButtons() {
    return (
        <div className="w-full  rounded-[6px] bg-white p-2 py-4 shadow-md">
            <div className="flex flex-wrap  items-center justify-center gap-3">
                <div className="btn btn-primary w-fit items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                        <path
                            d="M5.68925 7.28537C5.43864 7.53635 5.29787 7.87653 5.29785 8.2312V10.1126H7.19098C7.54566 10.1126 7.88639 9.97159 8.13754 9.72044L13.7185 4.13653C13.8428 4.01229 13.9414 3.86478 14.0086 3.70243C14.0759 3.54008 14.1105 3.36607 14.1105 3.19034C14.1105 3.01461 14.0759 2.8406 14.0086 2.67825C13.9414 2.5159 13.8428 2.36839 13.7185 2.24414L13.167 1.69265C13.0428 1.56827 12.8952 1.46959 12.7328 1.40227C12.5704 1.33495 12.3963 1.30029 12.2205 1.30029C12.0446 1.30029 11.8705 1.33495 11.7081 1.40227C11.5457 1.46959 11.3982 1.56827 11.2739 1.69265L5.68925 7.28537Z"
                            stroke="white"
                            stroke-width="0.657947"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M14.1097 7.90983C14.1097 11.0256 14.1097 12.5832 13.1418 13.551C12.174 14.5189 10.6157 14.5189 7.50065 14.5189C4.38485 14.5189 2.82732 14.5189 1.85946 13.551C0.891601 12.5832 0.891602 11.0249 0.891602 7.90983C0.891602 4.79403 0.891601 3.2365 1.85946 2.26864C2.82732 1.30078 4.38558 1.30078 7.50065 1.30078"
                            stroke="white"
                            stroke-width="0.657947"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>

                    <h2 className="text-[11px]">Edit Draft</h2>
                </div>

                <div className="flex w-fit items-center gap-1 rounded-[6px] border p-2 shadow-none">
                    <h2 className="text-[11px]">Send Invoice</h2>
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="18" viewBox="0 0 19 18" fill="none">
                        <g clipPath="url(#clip0_4771_129)">
                            <path d="M5.04395 6.70654L9.44998 11.1126L13.856 6.70654" stroke="#837E86" stroke-width="1.31589" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                        <defs>
                            <clipPath id="clip0_4771_129">
                                <rect width="17.6241" height="17.6241" fill="white" transform="translate(0.637695 0.0976562)" />
                            </clipPath>
                        </defs>
                    </svg>
                </div>

                <div className="flex w-fit items-center gap-1 rounded-[6px] border p-2 shadow-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="16" viewBox="0 0 14 16" fill="none">
                        <path
                            d="M7.05436 0.565918H7.25483C9.64878 0.565918 10.8472 0.565918 11.6785 1.15192C11.9164 1.31935 12.1279 1.51909 12.3063 1.74306C12.9291 2.52587 12.9291 3.65234 12.9291 5.90676V7.77565C12.9291 9.9515 12.9291 11.0398 12.5847 11.9085C12.031 13.306 10.8604 14.4075 9.3756 14.9288C8.45254 15.2527 7.29743 15.2527 4.98426 15.2527C3.66392 15.2527 3.00301 15.2527 2.47576 15.0676C1.6276 14.7695 0.958615 14.1402 0.642115 13.3419C0.445312 12.8455 0.445312 12.2235 0.445312 10.9803V7.9093"
                            stroke="black"
                            stroke-width="0.657947"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M12.9291 7.9093C12.9291 8.55843 12.6712 9.18098 12.2122 9.63998C11.7532 10.099 11.1307 10.3569 10.4816 10.3569C9.99248 10.3569 9.41603 10.2717 8.94091 10.3987C8.7334 10.4545 8.54419 10.5639 8.39224 10.7158C8.24029 10.8678 8.13093 11.057 8.07513 11.2645C7.94809 11.7396 8.03327 12.3161 8.03327 12.8051C8.03327 13.1266 7.96996 13.4448 7.84696 13.7418C7.72396 14.0387 7.54367 14.3085 7.3164 14.5358C7.08912 14.7631 6.81931 14.9434 6.52236 15.0664C6.22541 15.1894 5.90714 15.2527 5.58572 15.2527M1.17969 2.40176C1.54098 2.03019 2.5015 0.565918 3.01553 0.565918M3.01553 0.565918C3.52957 0.565918 4.49009 2.03019 4.85138 2.40176M3.01553 0.565918V6.44063"
                            stroke="black"
                            stroke-width="0.657947"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <h2 className="text-[11px]">Record Payment</h2>
                </div>

                <div className="flex w-fit items-center gap-1 rounded-[6px] border p-2 shadow-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path
                            d="M3.64941 3.34364C3.64941 2.95942 3.96089 2.64795 4.3451 2.64795H10.6063H11.0138C11.1983 2.64795 11.3753 2.72125 11.5058 2.85171L14.5767 5.92263C14.7071 6.0531 14.7804 6.23005 14.7804 6.41456V14.4747C14.7804 14.8589 14.469 15.1704 14.0848 15.1704H4.3451C3.96089 15.1704 3.64941 14.8589 3.64941 14.4747V3.34364Z"
                            stroke="#0E1726"
                            stroke-width="0.927585"
                            strokeLinecap="round"
                        />
                        <path d="M14.7807 6.12639H11.3022V2.64795" stroke="#0E1726" stroke-width="0.927585" strokeLinecap="round" strokeLinejoin="round" />
                        <path
                            d="M8.86738 9.60498H8.51953V12.3877H8.86738C9.63583 12.3877 10.2588 11.7648 10.2588 10.9964C10.2588 10.2279 9.63583 9.60498 8.86738 9.60498Z"
                            stroke="#0E1726"
                            stroke-width="0.927585"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path d="M11.6504 12.3877V9.60498H13.0418" stroke="#0E1726" stroke-width="0.927585" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M11.998 10.9966H12.6937" stroke="#0E1726" stroke-width="0.927585" strokeLinecap="round" strokeLinejoin="round" />
                        <path
                            d="M5.7373 12.3877V11.3442M5.7373 11.3442V9.60498H6.25907C6.73935 9.60498 7.12868 9.99429 7.12868 10.4746C7.12868 10.9549 6.73935 11.3442 6.25907 11.3442H5.7373Z"
                            stroke="#0E1726"
                            stroke-width="0.927585"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>

                    <h2 className="text-[11px]">PDF / Print</h2>

                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <g clipPath="url(#clip0_4771_558)">
                            <path d="M4.52197 6.70654L8.928 11.1126L13.334 6.70654" stroke="#837E86" stroke-width="1.31589" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                        <defs>
                            <clipPath id="clip0_4771_558">
                                <rect width="17.6241" height="17.6241" fill="white" transform="translate(0.115723 0.0976562)" />
                            </clipPath>
                        </defs>
                    </svg>
                </div>

                <div className="flex w-fit items-center gap-1 rounded-[6px] border p-2 shadow-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                        <path
                            fill-rule="evenodd"
                            clipRule="evenodd"
                            d="M7.51762 14.2021C7.51762 14.4235 7.60557 14.6358 7.76213 14.7924C7.91869 14.949 8.13103 15.0369 8.35244 15.0369C8.57385 15.0369 8.78619 14.949 8.94276 14.7924C9.09932 14.6358 9.18727 14.4235 9.18727 14.2021V9.19313H14.1962C14.4176 9.19313 14.63 9.10518 14.7865 8.94861C14.9431 8.79205 15.0311 8.57971 15.0311 8.3583C15.0311 8.13689 14.9431 7.92455 14.7865 7.76799C14.63 7.61143 14.4176 7.52348 14.1962 7.52348H9.18727V2.51451C9.18727 2.2931 9.09932 2.08076 8.94276 1.9242C8.78619 1.76764 8.57385 1.67969 8.35244 1.67969C8.13103 1.67969 7.91869 1.76764 7.76213 1.9242C7.60557 2.08076 7.51762 2.2931 7.51762 2.51451V7.52348H2.50866C2.28725 7.52348 2.0749 7.61143 1.91834 7.76799C1.76178 7.92455 1.67383 8.13689 1.67383 8.3583C1.67383 8.57971 1.76178 8.79205 1.91834 8.94861C2.0749 9.10518 2.28725 9.19313 2.50866 9.19313H7.51762V14.2021Z"
                            fill="black"
                        />
                    </svg>

                    <h2 className="text-[11px]">Create New</h2>
                </div>

                <div className="flex w-fit items-center gap-1 rounded-[6px] border p-2 shadow-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
                        <path
                            d="M15.2652 9.35814L11.8946 5.98753V7.794L11.2631 7.88947C8.09805 8.33741 5.95378 9.99702 4.72744 12.5378C6.4311 11.3335 8.546 10.7534 11.1602 10.7534H11.8946V12.7288M10.4259 11.5024C7.14341 11.6566 4.79353 12.8389 3.08252 15.2329C3.81686 11.5612 6.01987 7.88947 11.1602 7.15513V4.21777L16.3006 9.35814L11.1602 14.4985V11.4877C10.9179 11.4877 10.6756 11.4951 10.4259 11.5024Z"
                            fill="black"
                        />
                    </svg>

                    <h2 className="text-[11px]">Share</h2>
                </div>

                <div>{threedot}</div>
            </div>
        </div>
    );
}
