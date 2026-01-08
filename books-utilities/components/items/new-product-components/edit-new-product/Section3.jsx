'use client';
import { global, pluss, popinfo } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Dropdown from '@/components/dropdown';
import PopUp from '@/components/PopUp';

import React, { useState } from 'react';
import { useSelector } from 'react-redux';

export default function Section3() {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const [modal, setModal] = useState(false);
    return (
        <div>
            <div className="flex gap-3">
                <button className="btn btn-primary">EN</button>

                <div onClick={() => setModal(true)} className="btn cursor-pointer gap-1 shadow-none">
                    {pluss}
                    {global}
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between pb-2 md:flex-nowrap">
                <h2 className="mt-4 pb-1 text-[14px] font-semibold">Product name</h2>
                <div className="inline-flex ">
                    <button className="btn btn-outline-primary ltr:rounded-r-none rtl:rounded-l-none ">
                        <div className="flex gap-2">
                            {
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="true">
                                    <path
                                        d="M5.83333 4.78695L5.53233 5.60011C5.138 6.66645 4.94083 7.19961 4.55175 7.5887C4.16267 7.97778 3.6295 8.17495 2.56317 8.56928L1.75 8.87028L2.56317 9.17128C3.6295 9.56561 4.16267 9.76336 4.55175 10.1519C4.94083 10.5404 5.138 11.0741 5.53233 12.1404L5.83333 12.9536L6.13433 12.1404C6.52867 11.0741 6.72642 10.5409 7.11492 10.1519C7.50342 9.76278 8.03717 9.56561 9.1035 9.17128L9.91667 8.87028L9.1035 8.56928C8.03717 8.17495 7.504 7.97778 7.11492 7.5887C6.72583 7.19961 6.52867 6.66645 6.13433 5.60011L5.83333 4.78695ZM10.5 2.45361L10.3711 2.80186C10.2019 3.2592 10.1173 3.48786 9.95108 3.65411C9.78425 3.82095 9.55558 3.90553 9.09825 4.07411L8.75 4.20361L9.09883 4.33253C9.55558 4.5017 9.78425 4.58628 9.9505 4.75253C10.1173 4.91936 10.2019 5.14803 10.3705 5.60536L10.5 5.95361L10.6289 5.60536C10.7981 5.14803 10.8827 4.91936 11.0489 4.75311C11.2157 4.58628 11.4444 4.5017 11.9017 4.33311L12.25 4.20361L11.9012 4.0747C11.4444 3.90553 11.2157 3.82095 11.0495 3.6547C10.8827 3.48786 10.7981 3.2592 10.6295 2.80186L10.5 2.45361Z"
                                        stroke="currentColor"
                                        stroke-width="0.875"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            }
                            Generate
                        </div>
                    </button>
                    <div className="dropdown">
                        <Dropdown
                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                            btnClassName="btn btn-outline-primary ltr:rounded-l-none rtl:rounded-r-none dropdown-toggle before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block hover:before:border-t-white-light h-full"
                            button={<span className="sr-only">Toggle dropdown</span>}
                        >
                            <ul className="!min-w-[170px]">
                                <li>
                                    <button type="button">AI Settings</button>
                                </li>
                            </ul>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <div className="flex">
                <input id="iconRight" type="text" placeholder="." className="form-input ltr:rounded-r-none rtl:rounded-l-none"  />
                <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                    <h2 className="whitespace-nowrap text-[#888EA8]">Character count : 0</h2>
                </div>
            </div>

            <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between pb-2 md:flex-nowrap">
                    <h2 className="mt-4 pb-1 text-[14px] font-semibold">Description</h2>
                    <div className="flex flex-wrap gap-4 md:flex-nowrap">
                        <div className="inline-flex ">
                            <button className="btn btn-outline-primary ltr:rounded-r-none rtl:rounded-l-none ">
                                <div className="flex gap-2">
                                    {
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="true">
                                            <path
                                                d="M5.83333 4.78695L5.53233 5.60011C5.138 6.66645 4.94083 7.19961 4.55175 7.5887C4.16267 7.97778 3.6295 8.17495 2.56317 8.56928L1.75 8.87028L2.56317 9.17128C3.6295 9.56561 4.16267 9.76336 4.55175 10.1519C4.94083 10.5404 5.138 11.0741 5.53233 12.1404L5.83333 12.9536L6.13433 12.1404C6.52867 11.0741 6.72642 10.5409 7.11492 10.1519C7.50342 9.76278 8.03717 9.56561 9.1035 9.17128L9.91667 8.87028L9.1035 8.56928C8.03717 8.17495 7.504 7.97778 7.11492 7.5887C6.72583 7.19961 6.52867 6.66645 6.13433 5.60011L5.83333 4.78695ZM10.5 2.45361L10.3711 2.80186C10.2019 3.2592 10.1173 3.48786 9.95108 3.65411C9.78425 3.82095 9.55558 3.90553 9.09825 4.07411L8.75 4.20361L9.09883 4.33253C9.55558 4.5017 9.78425 4.58628 9.9505 4.75253C10.1173 4.91936 10.2019 5.14803 10.3705 5.60536L10.5 5.95361L10.6289 5.60536C10.7981 5.14803 10.8827 4.91936 11.0489 4.75311C11.2157 4.58628 11.4444 4.5017 11.9017 4.33311L12.25 4.20361L11.9012 4.0747C11.4444 3.90553 11.2157 3.82095 11.0495 3.6547C10.8827 3.48786 10.7981 3.2592 10.6295 2.80186L10.5 2.45361Z"
                                                stroke="currentColor"
                                                stroke-width="0.875"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    }
                                    Generate
                                </div>
                            </button>
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName="btn btn-outline-primary ltr:rounded-l-none rtl:rounded-r-none dropdown-toggle before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block hover:before:border-t-white-light h-full"
                                    button={<span className="sr-only">Toggle dropdown</span>}
                                >
                                    <ul className="!min-w-[170px]">
                                        <li>
                                            <button type="button">AI Settings</button>
                                        </li>
                                    </ul>
                                </Dropdown>
                            </div>
                        </div>
                        <div className="btn shadow-none">Visual Editor</div>
                    </div>
                </div>
            </div>
            <textarea className="h-[200px] w-full rounded-[6px] border focus:outline-primary"></textarea>

            <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between pb-2 md:flex-nowrap">
                    <h2 className="mt-4 pb-1 text-[14px] font-semibold">Additional Description 1</h2>
                    <div className="flex flex-wrap gap-4 md:flex-nowrap">
                        <div className="inline-flex ">
                            <button className="btn btn-outline-primary ltr:rounded-r-none rtl:rounded-l-none ">
                                <div className="flex flex-wrap gap-2 md:flex-nowrap">
                                    {
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="true">
                                            <path
                                                d="M5.83333 4.78695L5.53233 5.60011C5.138 6.66645 4.94083 7.19961 4.55175 7.5887C4.16267 7.97778 3.6295 8.17495 2.56317 8.56928L1.75 8.87028L2.56317 9.17128C3.6295 9.56561 4.16267 9.76336 4.55175 10.1519C4.94083 10.5404 5.138 11.0741 5.53233 12.1404L5.83333 12.9536L6.13433 12.1404C6.52867 11.0741 6.72642 10.5409 7.11492 10.1519C7.50342 9.76278 8.03717 9.56561 9.1035 9.17128L9.91667 8.87028L9.1035 8.56928C8.03717 8.17495 7.504 7.97778 7.11492 7.5887C6.72583 7.19961 6.52867 6.66645 6.13433 5.60011L5.83333 4.78695ZM10.5 2.45361L10.3711 2.80186C10.2019 3.2592 10.1173 3.48786 9.95108 3.65411C9.78425 3.82095 9.55558 3.90553 9.09825 4.07411L8.75 4.20361L9.09883 4.33253C9.55558 4.5017 9.78425 4.58628 9.9505 4.75253C10.1173 4.91936 10.2019 5.14803 10.3705 5.60536L10.5 5.95361L10.6289 5.60536C10.7981 5.14803 10.8827 4.91936 11.0489 4.75311C11.2157 4.58628 11.4444 4.5017 11.9017 4.33311L12.25 4.20361L11.9012 4.0747C11.4444 3.90553 11.2157 3.82095 11.0495 3.6547C10.8827 3.48786 10.7981 3.2592 10.6295 2.80186L10.5 2.45361Z"
                                                stroke="currentColor"
                                                stroke-width="0.875"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    }
                                    Generate
                                </div>
                            </button>
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName="btn btn-outline-primary ltr:rounded-l-none rtl:rounded-r-none dropdown-toggle before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block hover:before:border-t-white-light h-full"
                                    button={<span className="sr-only">Toggle dropdown</span>}
                                >
                                    <ul className="!min-w-[170px]">
                                        <li>
                                            <button type="button">AI Settings</button>
                                        </li>
                                    </ul>
                                </Dropdown>
                            </div>
                        </div>
                        <div className="btn shadow-none">Visual Editor</div>
                    </div>
                </div>
            </div>
            <textarea className="h-[100px] w-full rounded-[6px] border focus:outline-primary"></textarea>

            <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between pb-2 md:flex-nowrap">
                    <h2 className="mt-4 pb-1 text-[14px] font-semibold">Additional Description 2</h2>
                    <div className="flex gap-4">
                        <div className="inline-flex ">
                            <button className="btn btn-outline-primary ltr:rounded-r-none rtl:rounded-l-none ">
                                <div className="flex flex-wrap gap-2 md:flex-nowrap">
                                    {
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="true">
                                            <path
                                                d="M5.83333 4.78695L5.53233 5.60011C5.138 6.66645 4.94083 7.19961 4.55175 7.5887C4.16267 7.97778 3.6295 8.17495 2.56317 8.56928L1.75 8.87028L2.56317 9.17128C3.6295 9.56561 4.16267 9.76336 4.55175 10.1519C4.94083 10.5404 5.138 11.0741 5.53233 12.1404L5.83333 12.9536L6.13433 12.1404C6.52867 11.0741 6.72642 10.5409 7.11492 10.1519C7.50342 9.76278 8.03717 9.56561 9.1035 9.17128L9.91667 8.87028L9.1035 8.56928C8.03717 8.17495 7.504 7.97778 7.11492 7.5887C6.72583 7.19961 6.52867 6.66645 6.13433 5.60011L5.83333 4.78695ZM10.5 2.45361L10.3711 2.80186C10.2019 3.2592 10.1173 3.48786 9.95108 3.65411C9.78425 3.82095 9.55558 3.90553 9.09825 4.07411L8.75 4.20361L9.09883 4.33253C9.55558 4.5017 9.78425 4.58628 9.9505 4.75253C10.1173 4.91936 10.2019 5.14803 10.3705 5.60536L10.5 5.95361L10.6289 5.60536C10.7981 5.14803 10.8827 4.91936 11.0489 4.75311C11.2157 4.58628 11.4444 4.5017 11.9017 4.33311L12.25 4.20361L11.9012 4.0747C11.4444 3.90553 11.2157 3.82095 11.0495 3.6547C10.8827 3.48786 10.7981 3.2592 10.6295 2.80186L10.5 2.45361Z"
                                                stroke="currentColor"
                                                stroke-width="0.875"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    }
                                    Generate
                                </div>
                            </button>
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName="btn btn-outline-primary ltr:rounded-l-none rtl:rounded-r-none dropdown-toggle before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block hover:before:border-t-white-light h-full"
                                    button={<span className="sr-only">Toggle dropdown</span>}
                                >
                                    <ul className="!min-w-[170px]">
                                        <li>
                                            <button type="button">AI Settings</button>
                                        </li>
                                    </ul>
                                </Dropdown>
                            </div>
                        </div>
                        <div className="btn shadow-none">Visual Editor</div>
                    </div>
                </div>
            </div>
            <textarea className="h-[100px] w-full rounded-[6px] border focus:outline-primary"></textarea>

            <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between pb-2 md:flex-nowrap">
                    <h2 className="mt-4 pb-1 text-[14px] font-semibold">Additional Description 3</h2>
                    <div className="flex flex-wrap gap-4 md:flex-nowrap">
                        <div className="inline-flex ">
                            <button className="btn btn-outline-primary ltr:rounded-r-none rtl:rounded-l-none ">
                                <div className="flex gap-2">
                                    {
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="true">
                                            <path
                                                d="M5.83333 4.78695L5.53233 5.60011C5.138 6.66645 4.94083 7.19961 4.55175 7.5887C4.16267 7.97778 3.6295 8.17495 2.56317 8.56928L1.75 8.87028L2.56317 9.17128C3.6295 9.56561 4.16267 9.76336 4.55175 10.1519C4.94083 10.5404 5.138 11.0741 5.53233 12.1404L5.83333 12.9536L6.13433 12.1404C6.52867 11.0741 6.72642 10.5409 7.11492 10.1519C7.50342 9.76278 8.03717 9.56561 9.1035 9.17128L9.91667 8.87028L9.1035 8.56928C8.03717 8.17495 7.504 7.97778 7.11492 7.5887C6.72583 7.19961 6.52867 6.66645 6.13433 5.60011L5.83333 4.78695ZM10.5 2.45361L10.3711 2.80186C10.2019 3.2592 10.1173 3.48786 9.95108 3.65411C9.78425 3.82095 9.55558 3.90553 9.09825 4.07411L8.75 4.20361L9.09883 4.33253C9.55558 4.5017 9.78425 4.58628 9.9505 4.75253C10.1173 4.91936 10.2019 5.14803 10.3705 5.60536L10.5 5.95361L10.6289 5.60536C10.7981 5.14803 10.8827 4.91936 11.0489 4.75311C11.2157 4.58628 11.4444 4.5017 11.9017 4.33311L12.25 4.20361L11.9012 4.0747C11.4444 3.90553 11.2157 3.82095 11.0495 3.6547C10.8827 3.48786 10.7981 3.2592 10.6295 2.80186L10.5 2.45361Z"
                                                stroke="currentColor"
                                                stroke-width="0.875"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    }
                                    Generate
                                </div>
                            </button>
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName="btn btn-outline-primary ltr:rounded-l-none rtl:rounded-r-none dropdown-toggle before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block hover:before:border-t-white-light h-full"
                                    button={<span className="sr-only">Toggle dropdown</span>}
                                >
                                    <ul className="!min-w-[170px]">
                                        <li>
                                            <button type="button">AI Settings</button>
                                        </li>
                                    </ul>
                                </Dropdown>
                            </div>
                        </div>
                        <div className="btn shadow-none">Visual Editor</div>
                    </div>
                </div>
            </div>
            <textarea className="h-[100px] w-full rounded-[6px] border focus:outline-primary"></textarea>

            <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between pb-2 md:flex-nowrap">
                    <h2 className="mt-4 pb-1 text-[14px] font-semibold">Additional Description 4</h2>
                    <div className="flex flex-wrap gap-4 md:flex-nowrap">
                        <div className="inline-flex ">
                            <button className="btn btn-outline-primary ltr:rounded-r-none rtl:rounded-l-none ">
                                <div className="flex gap-2">
                                    {
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="true">
                                            <path
                                                d="M5.83333 4.78695L5.53233 5.60011C5.138 6.66645 4.94083 7.19961 4.55175 7.5887C4.16267 7.97778 3.6295 8.17495 2.56317 8.56928L1.75 8.87028L2.56317 9.17128C3.6295 9.56561 4.16267 9.76336 4.55175 10.1519C4.94083 10.5404 5.138 11.0741 5.53233 12.1404L5.83333 12.9536L6.13433 12.1404C6.52867 11.0741 6.72642 10.5409 7.11492 10.1519C7.50342 9.76278 8.03717 9.56561 9.1035 9.17128L9.91667 8.87028L9.1035 8.56928C8.03717 8.17495 7.504 7.97778 7.11492 7.5887C6.72583 7.19961 6.52867 6.66645 6.13433 5.60011L5.83333 4.78695ZM10.5 2.45361L10.3711 2.80186C10.2019 3.2592 10.1173 3.48786 9.95108 3.65411C9.78425 3.82095 9.55558 3.90553 9.09825 4.07411L8.75 4.20361L9.09883 4.33253C9.55558 4.5017 9.78425 4.58628 9.9505 4.75253C10.1173 4.91936 10.2019 5.14803 10.3705 5.60536L10.5 5.95361L10.6289 5.60536C10.7981 5.14803 10.8827 4.91936 11.0489 4.75311C11.2157 4.58628 11.4444 4.5017 11.9017 4.33311L12.25 4.20361L11.9012 4.0747C11.4444 3.90553 11.2157 3.82095 11.0495 3.6547C10.8827 3.48786 10.7981 3.2592 10.6295 2.80186L10.5 2.45361Z"
                                                stroke="currentColor"
                                                stroke-width="0.875"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    }
                                    Generate
                                </div>
                            </button>
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName="btn btn-outline-primary ltr:rounded-l-none rtl:rounded-r-none dropdown-toggle before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block hover:before:border-t-white-light h-full"
                                    button={<span className="sr-only">Toggle dropdown</span>}
                                >
                                    <ul className="!min-w-[170px]">
                                        <li>
                                            <button type="button">AI Settings</button>
                                        </li>
                                    </ul>
                                </Dropdown>
                            </div>
                        </div>
                        <div className="btn shadow-none">Visual Editor</div>
                    </div>
                </div>
            </div>
            <textarea className="h-[100px] w-full rounded-[6px] border focus:outline-primary"></textarea>

            <h2 className="mt-6">
                {' '}
                You have not created any short additional fields.<span className="text-[14px] font-bold text-primary"> Add a new field.</span>
            </h2>

            <div className="mt-[100px] flex flex-wrap items-center justify-between md:flex-nowrap">
                <div className="flex flex-wrap gap-4 md:flex-nowrap">
                    <button className="btn btn-outline-danger gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                            <path
                                d="M16.75 5.28691L16.2333 13.6411C16.1017 15.7752 16.0358 16.8427 15.5 17.6102C15.2355 17.9895 14.8949 18.3097 14.5 18.5502C13.7025 19.0369 12.6333 19.0369 10.495 19.0369C8.35333 19.0369 7.2825 19.0369 6.48333 18.5494C6.08824 18.3083 5.74768 17.9876 5.48333 17.6077C4.94833 16.8394 4.88333 15.7702 4.755 13.6327L4.25 5.28691M3 5.28691H18M13.88 5.28691L13.3108 4.11357C12.9333 3.33357 12.7442 2.94441 12.4183 2.70107C12.346 2.64717 12.2693 2.59923 12.1892 2.55774C11.8283 2.37024 11.395 2.37024 10.5292 2.37024C9.64083 2.37024 9.19667 2.37024 8.82917 2.56524C8.74793 2.60875 8.67044 2.65892 8.5975 2.71524C8.26833 2.96774 8.08417 3.37191 7.71583 4.17941L7.21083 5.28691"
                                stroke="currentColor"
                                stroke-width="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <h2>Delete Draft</h2>
                    </button>
                    <button className="btn bg-gray-100 px-6 shadow-none">Save Drafts</button>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 md:mt-0 md:flex-nowrap">
                    <button className="btn px-6 shadow-none ">Cancel</button>

                    <button className="btn btn-primary ">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                            <path d="M15 10.7036H10M10 10.7036H5M10 10.7036V5.70361M10 10.7036V15.7036" stroke="white" stroke-width="1.25" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Create Product
                    </button>
                </div>
            </div>

            <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[1000px]">
                <div className="p-4">
                    <div onClick={() => setModal(false)} className="flex cursor-pointer justify-end p-2">
                        {' '}
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M5.63281 14.3692L10.002 10L14.3711 14.3692M14.3711 5.63086L10.0011 10L5.63281 5.63086" stroke="#EC563C" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>

                    <div className="rounded-[6px] border p-4">
                        <div className="flex gap-2">
                            {popinfo}
                            <h2 className="text-[14px]">To add more languages go to inventory settings.</h2>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button className="btn btn-primary ">Go to inventory settings</button>
                        </div>
                    </div>

                    <div className="mt-4 rounded-[6px] border p-4">
                        <div className="flex gap-2">
                            {popinfo}
                            <h2 className="text-[14px]">To use the translation feature, connect the DeepL integration in the “Integrations” sections.</h2>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button className="btn btn-primary ">Go to inventory settings</button>
                        </div>
                    </div>

                    <div className="mt-4 flex cursor-pointer justify-end">
                        <div onClick={() => setModal(false)} className="btn btn-outline-danger w-fit ">
                            Close
                        </div>
                    </div>
                </div>
            </PopUp>
        </div>
    );
}
