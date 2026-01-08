'use client';

import React, { useEffect, useState } from 'react';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import RoleBaseAccordians from './RoleBaseAccordians';
import RolesSidedraw from './RolesSidedraw';

export default function RoleBaseTabs({ permissions }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [editableAssignedScope, seteditableAssignedScope] = useState({});

    useEffect(() => {
        if (sidebarOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'visible';
        }
    }, [sidebarOpen]);

    return (
        <div>
            <Tab.Group>
                <Tab.List className="mt-3 flex flex-wrap border-b">
                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <button
                                className={`${
                                    selected ? 'text-primary !outline-none before:!w-full' : ''
                                } relative -mb-[1px] flex items-center gap-2 p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-primary before:transition-all before:duration-700 hover:text-primary hover:before:w-full`}
                            >
                                <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_84_7131)">
                                        <path
                                            d="M10 1.5625C9.31062 1.5625 8.75 2.12312 8.75 2.8125C8.75 3.50188 9.31062 4.0625 10 4.0625C10.6894 4.0625 11.25 3.50188 11.25 2.8125C11.25 2.12312 10.6894 1.5625 10 1.5625ZM10 3.4375C9.65531 3.4375 9.375 3.15719 9.375 2.8125C9.375 2.46781 9.65531 2.1875 10 2.1875C10.3447 2.1875 10.625 2.46781 10.625 2.8125C10.625 3.15719 10.3447 3.4375 10 3.4375Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M18.75 12.8127H16.9906L14.375 10.5708V12.8127H13.125C12.6081 12.8127 12.1875 13.2333 12.1875 13.7502V16.2502C12.1875 16.7671 12.6081 17.1877 13.125 17.1877H18.75C19.2669 17.1877 19.6875 16.7671 19.6875 16.2502V13.7502C19.6875 13.2333 19.2669 12.8127 18.75 12.8127ZM19.0625 16.2502C19.0625 16.4227 18.9225 16.5627 18.75 16.5627H13.125C12.9525 16.5627 12.8125 16.4227 12.8125 16.2502V13.7502C12.8125 13.5777 12.9525 13.4377 13.125 13.4377H15V11.9296L16.7594 13.4377H18.75C18.9225 13.4377 19.0625 13.5777 19.0625 13.7502V16.2502Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M13.83 0.3125L12.965 3.19594C12.9137 3.16656 12.8659 3.13313 12.8125 3.10688C12.8028 1.56438 11.5447 0.3125 10 0.3125C8.45531 0.3125 7.19719 1.56438 7.1875 3.10656C6.42125 3.48563 5.88625 4.18313 5.70125 5H1.25C0.733125 5 0.3125 5.42063 0.3125 5.9375V8.4375C0.3125 8.95438 0.733125 9.375 1.25 9.375H3.00938L5.625 11.6169V9.375H6.875C7.39187 9.375 7.8125 8.95438 7.8125 8.4375V8.365C8.01375 8.41094 8.2225 8.4375 8.4375 8.4375V12.8125H6.5625V14.6875H7.1875V15.9375H6.5625V17.8125H8.4375V18.5669L9.55813 19.6875H10.4419L11.5625 18.5669V8.4375C13.1134 8.4375 14.375 7.17594 14.375 5.625C14.375 4.83531 14.0481 4.10875 13.4997 3.58906L14.295 0.9375H19.6875V0.3125H13.83ZM7.1875 8.4375C7.1875 8.61 7.0475 8.75 6.875 8.75H5V10.2581L3.24062 8.75H1.25C1.0775 8.75 0.9375 8.61 0.9375 8.4375V5.9375C0.9375 5.765 1.0775 5.625 1.25 5.625H5.625C5.625 6.07438 5.73344 6.49781 5.92188 6.875H5.625V7.5H6.25V7.38906C6.50344 7.70281 6.82344 7.95906 7.1875 8.14094V8.4375ZM7.1875 17.1875V16.5625H7.8125V14.0625H7.1875V13.4375H8.4375V17.1875H7.1875ZM11.5625 7.8125C11.4694 7.8125 11.3784 7.80469 11.2887 7.79313L10.9375 7.74938V18.3081L10.1831 19.0625H9.81687L9.0625 18.3081V7.74938L8.71125 7.79344C8.62156 7.80469 8.53063 7.8125 8.4375 7.8125C7.23156 7.8125 6.25 6.83094 6.25 5.625C6.25 4.72687 6.79 3.93 7.62531 3.59531L7.83594 3.49L7.81938 3.26219C7.81625 3.21656 7.8125 3.17125 7.8125 3.125C7.8125 1.91906 8.79406 0.9375 10 0.9375C11.2059 0.9375 12.1875 1.91906 12.1875 3.125C12.1875 3.17125 12.1838 3.21656 12.1806 3.26187L12.1628 3.51031L12.3747 3.595C13.21 3.93 13.75 4.72687 13.75 5.625C13.75 6.83094 12.7684 7.8125 11.5625 7.8125Z"
                                            fill="currentColor"
                                        />
                                        <path d="M19.6875 1.5625H15V2.1875H19.6875V1.5625Z" fill="currentColor" />
                                        <path d="M19.6875 2.8125H19.0625V3.4375H19.6875V2.8125Z" fill="currentColor" />
                                        <path d="M18.4375 2.8125H15V3.4375H18.4375V2.8125Z" fill="currentColor" />
                                        <path d="M18.125 14.6875H17.5V15.3125H18.125V14.6875Z" fill="currentColor" />
                                        <path d="M16.25 14.6875H15.625V15.3125H16.25V14.6875Z" fill="currentColor" />
                                        <path d="M14.375 14.6875H13.75V15.3125H14.375V14.6875Z" fill="currentColor" />
                                        <path d="M4.375 6.875H3.75V7.5H4.375V6.875Z" fill="currentColor" />
                                        <path d="M2.5 6.875H1.875V7.5H2.5V6.875Z" fill="currentColor" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_84_7131">
                                            <rect height="20" width="20" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                                Role Permissions
                            </button>
                        )}
                    </Tab>
                    {/* <Tab as={Fragment}>
                        {({ selected }) => (




                            <button
                                disabled
                                className={`${
                                    selected ? 'text-primary !outline-none before:!w-full' : ''
                                } relative -mb-[1px] flex cursor-not-allowed items-center gap-2 p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-primary before:transition-all before:duration-700 hover:text-primary hover:before:w-full`}
                            >
                                <svg height="20" width="18" fill="none" viewBox="0 0 18 20" xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_84_7144)">
                                        <path
                                            d="M16.0029 18.3333C16.0029 18.64 15.7789 18.8889 15.5029 18.8889H12.5029C12.2269 18.8889 12.0029 18.64 12.0029 18.3333V15.5556H16.0029V18.3333ZM2.00293 15.4589V13.9333C2.00293 13.0311 2.53193 12.2444 3.31993 11.9756C5.03393 11.3922 6.81793 11.1189 8.59193 11.1111C9.96893 11.1189 11.3369 11.3133 12.6819 11.6778C12.2689 12.0844 12.0029 12.6722 12.0029 13.3333V14.4444H11.0029V17.4478C10.1829 17.6589 9.34393 17.7778 8.50293 17.7778C7.14893 17.7778 4.53293 17.4722 2.00293 15.4589ZM13.0029 13.3333C13.0029 12.7211 13.4519 12.2222 14.0029 12.2222C14.5539 12.2222 15.0029 12.7211 15.0029 13.3333V14.4444H13.0029V13.3333ZM8.43293 1.11111H8.57293C10.2049 1.11111 11.5949 2.38778 11.9259 4.13445C11.6429 4.31667 11.3499 4.44445 10.8429 4.44445C10.1909 4.44445 9.89493 4.23667 9.51893 3.97333C9.09093 3.67333 8.60693 3.33333 7.67293 3.33333C6.73193 3.33333 6.24493 3.67445 5.81493 3.97555C5.56393 4.15222 5.34793 4.30333 5.03693 4.38333C5.27393 2.53667 6.70693 1.11111 8.43293 1.11111ZM16.0029 14.4444V13.3333C16.0029 12.6911 15.7529 12.1167 15.3599 11.7111L15.3609 11.71C15.0059 11.2544 14.2069 10.9833 13.9839 10.9156C13.0429 10.5944 12.0819 10.3633 11.1109 10.2111C12.2519 9.32 13.0029 7.85222 13.0029 6.18889H12.0029C12.0029 8.29 10.4639 10 8.57293 10H8.43293C6.54193 10 5.00293 8.29 5.00293 6.18889V5.51889C5.62393 5.42333 6.00493 5.15667 6.34893 4.91555C6.72493 4.65222 7.02193 4.44445 7.67293 4.44445C8.31693 4.44445 8.61193 4.65111 8.98493 4.91333C9.41493 5.21445 9.90193 5.55555 10.8429 5.55555C11.7839 5.55555 12.2729 5.21111 12.7409 4.88111L13.0059 4.69333L12.9699 4.34667C12.7069 1.86889 10.8159 0 8.57293 0H8.43293C5.98993 0 4.00293 2.20778 4.00293 5V6.18889C4.00293 7.85333 4.75393 9.32111 5.89593 10.2122C4.92693 10.3633 3.96793 10.5933 3.02593 10.9133C1.81593 11.3267 1.00293 12.54 1.00293 13.9333V16.0189L1.20293 16.1844C4.02593 18.5378 6.98793 18.8889 8.50293 18.8889C9.35093 18.8889 10.1949 18.7689 11.0239 18.5711C11.1299 19.3767 11.7489 20 12.5029 20H15.5029C16.3299 20 17.0029 19.2522 17.0029 18.3333V14.4444H16.0029Z"
                                            fill="currentColor"
                                            fillRule="evenodd"
                                        />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_84_7144">
                                            <rect height="20" width="18" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                                Approval Policies
                            </button>
                        )}
                    </Tab>
                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <button
                                disabled
                                className={`${
                                    selected ? 'text-primary !outline-none before:!w-full' : ''
                                } relative -mb-[1px] flex cursor-not-allowed items-center gap-2 p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-primary before:transition-all before:duration-700 hover:text-primary hover:before:w-full`}
                            >
                                <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M7.49984 8.33317C9.34079 8.33317 10.8332 6.84079 10.8332 4.99984C10.8332 3.15889 9.34079 1.6665 7.49984 1.6665C5.65889 1.6665 4.1665 3.15889 4.1665 4.99984C4.1665 6.84079 5.65889 8.33317 7.49984 8.33317Z"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M10.4165 3.61758C10.8644 2.94396 11.6303 2.5 12.4998 2.5C13.8806 2.5 14.9998 3.61929 14.9998 5C14.9998 6.38071 13.8806 7.5 12.4998 7.5C11.6303 7.5 10.8644 7.05604 10.4165 6.38242"
                                        opacity="0.5"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M7.49984 17.5002C10.7215 17.5002 13.3332 16.0078 13.3332 14.1668C13.3332 12.3259 10.7215 10.8335 7.49984 10.8335C4.27818 10.8335 1.6665 12.3259 1.6665 14.1668C1.6665 16.0078 4.27818 17.5002 7.49984 17.5002Z"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M15 11.6665C16.4618 11.9871 17.5 12.7989 17.5 13.7498C17.5 14.6076 16.6552 15.3523 15.4167 15.7252"
                                        opacity="0.5"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                Users
                            </button>
                        )}
                    </Tab>

                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <button
                                disabled
                                className={`${
                                    selected ? 'text-primary !outline-none before:!w-full' : ''
                                } relative -mb-[1px] flex cursor-not-allowed items-center gap-2 p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-primary before:transition-all before:duration-700 hover:text-primary hover:before:w-full`}
                            >
                                <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M7.49984 8.33317C9.34079 8.33317 10.8332 6.84079 10.8332 4.99984C10.8332 3.15889 9.34079 1.6665 7.49984 1.6665C5.65889 1.6665 4.1665 3.15889 4.1665 4.99984C4.1665 6.84079 5.65889 8.33317 7.49984 8.33317Z"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M10.4165 3.61758C10.8644 2.94396 11.6303 2.5 12.4998 2.5C13.8806 2.5 14.9998 3.61929 14.9998 5C14.9998 6.38071 13.8806 7.5 12.4998 7.5C11.6303 7.5 10.8644 7.05604 10.4165 6.38242"
                                        opacity="0.5"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M7.49984 17.5002C10.7215 17.5002 13.3332 16.0078 13.3332 14.1668C13.3332 12.3259 10.7215 10.8335 7.49984 10.8335C4.27818 10.8335 1.6665 12.3259 1.6665 14.1668C1.6665 16.0078 4.27818 17.5002 7.49984 17.5002Z"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M15 11.6665C16.4618 11.9871 17.5 12.7989 17.5 13.7498C17.5 14.6076 16.6552 15.3523 15.4167 15.7252"
                                        opacity="0.5"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                Users
                            </button>
                        )}
                    </Tab>

                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <button
                                disabled
                                className={`${
                                    selected ? 'text-primary !outline-none before:!w-full' : ''
                                } relative -mb-[1px] flex cursor-not-allowed items-center gap-2 p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-primary before:transition-all before:duration-700 hover:text-primary hover:before:w-full`}
                            >
                                <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M9.18125 15.8332C8.88342 15.8332 8.62933 15.6121 8.58083 15.3107C8.53617 15.0668 8.365 14.8676 8.13476 14.7915C7.94715 14.7254 7.76371 14.6475 7.58551 14.5582C7.37346 14.4469 7.11907 14.4636 6.92251 14.6015C6.68463 14.7769 6.35786 14.7498 6.15063 14.5373L5.34463 13.7107C5.12772 13.4882 5.09953 13.1374 5.27801 12.8815C5.41565 12.6753 5.43547 12.4093 5.33001 12.184C5.26052 12.0275 5.19922 11.8673 5.14638 11.704C5.07071 11.4468 4.86183 11.2541 4.60444 11.204C4.29406 11.1532 4.06492 10.8798 4.06251 10.5573V9.52317C4.06086 9.15159 4.32254 8.83375 4.68001 8.77317C4.95119 8.72025 5.17763 8.52975 5.28126 8.26734C5.31213 8.19345 5.34463 8.12011 5.37876 8.04734C5.51657 7.7752 5.49754 7.44743 5.32919 7.194C5.11867 6.8939 5.15099 6.48158 5.40557 6.21984L5.99788 5.61234C6.29002 5.3126 6.75075 5.27381 7.08663 5.52067L7.10532 5.534C7.35612 5.70714 7.67527 5.7385 7.95357 5.61734C8.25129 5.50743 8.47075 5.24504 8.53125 4.9265L8.53942 4.89817C8.60625 4.47648 8.96133 4.16668 9.37792 4.1665H10.0929C10.5207 4.1663 10.8857 4.48365 10.9557 4.9165L10.9687 4.97484C11.0262 5.27998 11.2342 5.53252 11.518 5.6415C11.7915 5.7619 12.106 5.73045 12.3517 5.55817L12.3922 5.52817C12.7368 5.27345 13.2107 5.31263 13.5111 5.62067L14.0562 6.18067C14.3295 6.46247 14.3638 6.90561 14.1375 7.22817C13.9602 7.49777 13.9376 7.84421 14.0782 8.13567L14.1132 8.219C14.227 8.50359 14.4734 8.70984 14.768 8.76734C15.1531 8.83175 15.4362 9.17225 15.4375 9.57234V10.4998C15.4374 10.8527 15.1886 11.1537 14.8492 11.2115C14.5702 11.2664 14.3428 11.4737 14.2569 11.7515C14.219 11.8626 14.1767 11.9738 14.1302 12.0848C14.0217 12.329 14.0458 12.6135 14.1936 12.8348C14.3885 13.113 14.3583 13.4951 14.1221 13.7373L13.3657 14.514C13.1493 14.7358 12.8082 14.7644 12.5597 14.5815C12.3522 14.4361 12.0834 14.4201 11.8609 14.5398C11.7023 14.6204 11.5396 14.6919 11.3734 14.754C11.141 14.8363 10.9697 15.0403 10.9249 15.2882C10.8775 15.6001 10.6167 15.8308 10.309 15.8332H9.18125Z"
                                        fillRule="evenodd"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M11.6456 9.99984C11.6456 11.0736 10.797 11.944 9.75005 11.944C8.70313 11.944 7.85449 11.0736 7.85449 9.99984C7.85449 8.92609 8.70313 8.05566 9.75005 8.05566C10.797 8.05566 11.6456 8.92609 11.6456 9.99984Z"
                                        fillRule="evenodd"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                General
                            </button>
                        )}
                    </Tab> */}
                </Tab.List>
            </Tab.Group>

            <RoleBaseAccordians permissions={permissions} setSidebarOpen={setSidebarOpen} seteditableAssignedScope={seteditableAssignedScope} />

            <RolesSidedraw sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} editableAssignedScope={editableAssignedScope} seteditableAssignedScope={seteditableAssignedScope} />
        </div>
    );
}
