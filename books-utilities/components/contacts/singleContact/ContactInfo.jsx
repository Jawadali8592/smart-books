'use client';
import { editpenIcon, PhoneIcon, PinIcon, SmileyIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import React, { useState } from 'react';

import Image from 'next/image';
import Overview from '../ContactsComponents/Tabs/Overview';
import Activities from '../ContactsComponents/Tabs/Activities';
import Comments from '../ContactsComponents/Tabs/Comments';
import Transection from '../ContactsComponents/Tabs/Transection';
import Mails from '../ContactsComponents/Tabs/Mails';
import Statements from '../ContactsComponents/Tabs/Statements';

const ContactInfo = () => {
    const [CurrentState, setCurrentState] = useState(0);
    const [currentMenu, setCurrentMenu] = useState('');
    const [height, setHeight] = useState(0);

    const toggleMenu = (menu) => {
        setCurrentMenu((prev) => (prev === menu ? '' : menu));
    };
    const tabsArray = ['Overview', 'Activities', 'Comments', 'Transections', 'Mails', 'Statement'];
    const renderComponent = () => {
        switch (CurrentState) {
            case 0:
                return <Overview />;
            case 1:
                return <Activities />;
            case 2:
                return <Comments />;
            case 3:
                return <Transection />;
            case 4:
                return <Mails />;
            case 5:
                return <Statements />;
            default:
                return <Overview />;
        }
    };
    return (
        <div>
            <div className="flex items-center justify-between gap-3 my-10 ">
                <div>
                    <h3 className="text-lg font-bold text-black">Naeem Sajjad</h3>
                </div>
                <div className="flex items-center gap-3">
                    <button className="rounded-lg bg-[#EFF0F6] px-4 py-2">Edit</button>
                    <button className="flex items-center gap-3 rounded-lg bg-[#EFF0F6] px-4 py-2">{PinIcon}1</button>
                    <button className="rounded-lg bg-[#4361EE] px-4 py-2 text-white">New Transection</button>
                    <button className="rounded-lg bg-[#EFF0F6] px-4 py-2">More</button>
                </div>
            </div>

            <div className="flex items-center gap-4 pb-2 mb-10 ">
                {tabsArray.map((value, index) => (
                    <div
                        key={index}
                        className={`cursor-pointer rounded-lg border px-3 py-2 transition-all duration-300 ${CurrentState === index ? 'border-[#4361ee] ' : 'border-slate-300'}`}
                        onClick={() => setCurrentState(index)}
                    >
                        <span className={`text-md font-bold ${CurrentState === index && 'text-[#4361ee]'}`}>{value}</span>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-6 gap-10">
                <div className="col-span-2">
                    <div className="flex items-start gap-4 border-b border-t border-slate-200 bg-[#EFF0F6] p-7">
                        <div className="col-span-1">
                            <Image src={'/books/images/user.png'} alt="" className="object-contain w-14" width={200} height={200} />
                        </div>
                        <div className="flex flex-col col-span-2 gap-2">
                            <span className="font-bold text-black">Naeem Sajjad</span>
                            <span>rajoka@live.com</span>
                            <span className="flex items-center gap-2">{PhoneIcon}01217665475</span>
                        </div>
                    </div>
                    <div className="mb-6 flex items-center justify-center gap-4 bg-[#EFF0F6] py-4">
                        <span className="cursor-pointer text-xs  text-[#2253FF]">Edit</span>
                        <span className="cursor-pointer text-xs  text-[#2253FF]">Resend Portal Link</span>
                        <span className="cursor-pointer text-xs  text-[#2253FF]">Delete</span>
                    </div>

                    <div className="mb-4">
                        <button type="button" className={`${currentMenu === 'Address' ? 'active' : ''} nav-link  group w-full rounded-lg bg-[#EFF0F6] px-4 py-3`} onClick={() => toggleMenu('Address')}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">Address</span>
                                </div>
                                <div className={`${currentMenu !== 'Address' ? ' -rotate-90 transition-all duration-300 rtl:rotate-90' : ''}`}>
                                    {/* Caret icon can go here */}
                                    <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </button>

                        <AnimateHeight duration={300} height={currentMenu === 'Address' ? 'auto' : 0}>
                            <div className="flex flex-col gap-2 px-5 py-4 mb-4">
                                <span className="flex items-center justify-between  font-bold text-[#2253FF] ">
                                    Billing Address <span className="cursor-pointer">{editpenIcon}</span>
                                </span>
                                <span className="font-semibold text-slate-400">Naeem SAjjad</span>
                                <span className="text-slate-400">64B Yardley Green Road</span>
                                <span className="text-slate-400">Birmingham B9 5QE United Kingdom</span>
                                <span className="text-slate-400">07376533434</span>
                            </div>
                            <div className="flex flex-col gap-2 px-5 py-4">
                                <span className="flex cursor-pointer items-center  justify-between font-bold text-[#2253FF]">
                                    Shipping Address <span className="cursor-pointer">{editpenIcon}</span>
                                </span>
                                <span className="font-semibold text-slate-400">Naeem SAjjad</span>
                                <span className="text-slate-400">64B Yardley Green Road</span>
                                <span className="text-slate-400">Birmingham B9 5QE United Kingdom</span>
                                <span className="text-slate-400">07376533434</span>
                            </div>
                        </AnimateHeight>
                    </div>

                    <div className="mb-4">
                        <button
                            type="button"
                            className={`${currentMenu === 'Other Details' ? 'active' : ''} nav-link  group w-full rounded-lg bg-[#EFF0F6] px-4 py-3`}
                            onClick={() => toggleMenu('Other Details')}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">Other Details</span>
                                </div>
                                <div className={`${currentMenu !== 'Other Details' ? ' -rotate-90 transition-all duration-300 rtl:rotate-90' : ''}`}>
                                    {/* Caret icon can go here */}
                                    <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </button>

                        <AnimateHeight duration={300} height={currentMenu === 'Other Details' ? 'auto' : 0}>
                            <div className="px-5 py-4 ">
                                <div className="flex items-center justify-between mb-2 text-center text-slate-500">
                                    Customer Type<span className="font-bold">Business</span>
                                </div>
                                <div className="flex items-center justify-between mb-2 text-center text-slate-500">
                                    Customer Number<span className="font-bold">CUS-1</span>
                                </div>
                                <div className="flex items-center justify-between mb-2 text-center text-slate-500">
                                    Default Currency<span className="font-bold">GBP</span>
                                </div>
                                <div className="flex items-center justify-between mb-2 text-center text-slate-500">
                                    Portal Status<span className="block px-3 py-1 text-green-500 bg-green-200 border rounded-lg">Enabled</span>
                                </div>
                            </div>
                        </AnimateHeight>
                    </div>

                    <div className="mb-4">
                        <button
                            type="button"
                            className={`${currentMenu === 'Contact Persons(1)' ? 'active' : ''} nav-link  group w-full rounded-lg bg-[#EFF0F6] px-4 py-3`}
                            onClick={() => toggleMenu('Contact Persons(1)')}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">Contact Persons (1)</span>
                                </div>
                                <div className={`${currentMenu !== 'Contact Persons(1)' ? ' -rotate-90 transition-all duration-300 rtl:rotate-90' : ''}`}>
                                    {/* Caret icon can go here */}
                                    <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </button>

                        <AnimateHeight duration={300} height={currentMenu === 'Contact Persons(1)' ? 'auto' : 0}>
                            <div className="px-5 py-4">
                                <div className="flex items-start gap-4 py-3 mb-5">
                                    <div className="col-span-1">
                                        <Image src={'/books/images/user.png'} alt="" className="object-contain w-14" width={200} height={200} />
                                    </div>
                                    <div className="flex flex-col col-span-2 gap-1">
                                        <span className="font-bold text-black">Tanveer Hussain</span>
                                        <span>Portal not enabled</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-3  bg-[#eff0f6]  p-5">
                                    <span className="col-span-1">{SmileyIcon}</span>
                                    <div className="col-span-2">
                                        <p>Would you like to know how much your customers like your service?</p>
                                        <span className="mt-3 block w-fit cursor-pointer rounded-lg bg-[#dadbe6] px-3 py-2">Portal Status</span>
                                    </div>
                                </div>
                            </div>
                        </AnimateHeight>
                    </div>

                    <div className="mb-4">
                        <button
                            type="button"
                            className={`${currentMenu === 'Record Info' ? 'active' : ''} nav-link  group w-full rounded-lg bg-[#EFF0F6] px-4 py-3`}
                            onClick={() => toggleMenu('Record Info')}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">Record Info</span>
                                </div>
                                <div className={`${currentMenu !== 'Record Info' ? ' -rotate-90 transition-all duration-300 rtl:rotate-90' : ''}`}>
                                    {/* Caret icon can go here */}
                                    <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </button>

                        <AnimateHeight duration={300} height={currentMenu === 'Record Info' ? 'auto' : 0}>
                            <div className="px-5 py-4">
                                <div className="flex items-center justify-between mb-2 text-center text-slate-500">
                                    Customer ID<span className="font-bold">429783000000063011</span>
                                </div>
                                <div className="flex items-center justify-between mb-2 text-center text-slate-500">
                                    Customer Type<span className="font-bold">Business</span>
                                </div>
                                <div className="flex items-center justify-between mb-2 text-center text-slate-500">
                                    Created By<span className="font-bold">rajoka</span>
                                </div>
                            </div>
                        </AnimateHeight>
                    </div>
                </div>

                <div className="col-span-4 ">{renderComponent()}</div>
            </div>
        </div>
    );
};

export default ContactInfo;
