'use client';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { aerrowW, backsvg, bookssvg, chatLogo, closesvg, hello, loginimage, profileimg, rocket } from './Chatsvgs';

import IconSearch from '../icon/icon-search';
import PerfectScrollbar from 'react-perfect-scrollbar';
import TestChat from '../apps/chat/TestChat';

export default function Layoutchat({ SessionUser }) {
    // console.log(SessionUser);
    const [isChatOpen, setIsChatOpen] = useState(false);

    // Function to toggle chat visibility
    const toggleChat = () => {
        setIsChatOpen(!isChatOpen);
    };

    const [isOpen, setIsOpen] = useState(false);
    const [searchTask, setSearchTask] = useState('');
    return (
        <div className="fixed bottom-3 right-5 z-50 flex flex-col  items-end">
            {/* Chat Window with Smooth Animation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} // Start hidden
                        animate={{ opacity: 1, y: 0 }} // Slide up & fade in
                        exit={{ opacity: 0, y: 20 }} // Slide down & fade out
                        transition={{ duration: 0.3, ease: 'easeInOut' }} // Smooth transition
                        className="mt-3  w-[390px]  rounded-t-[17px]  bg-white shadow-lg"
                    >
                        <div className="">
                            <Tab.Group>
                                {/* Tab Panels */}

                                <Tab.Panel>
                                    {/* Header */}
                                    <div className="mx-4 mb-4 mt-4 flex items-center justify-end">
                                        <button onClick={() => setIsOpen(false)}>{closesvg}</button>
                                    </div>

                                    <div className="mx-4">
                                        <div className="flex w-full items-center justify-between rounded-[10px] bg-primary px-4 py-2">
                                            {bookssvg}
                                            <div className="flex items-center justify-start -space-x-3 rtl:space-x-reverse">
                                                {SessionUser ? (
                                                    <div>
                                                        <img
                                                            className="h-9 w-9 rounded-full object-cover saturate-50 group-hover:saturate-100"
                                                            src="/books/assets/images/user-profile.jpeg"
                                                            alt="userProfile"
                                                        />
                                                    </div>
                                                ) : (
                                                    <div>
                                                        {profileimg}
                                                        {profileimg}
                                                        {profileimg}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 flex items-center justify-center gap-1 text-[24px] font-bold">Hi there {hello}</div>
                                    <h2 className="mt-2 text-center text-[24px] font-bold">How can we help?</h2>

                                    <div className="mx-5 mr-5 mt-6 rounded-[6px] border p-3">
                                        <PerfectScrollbar className=" relative max-h-[275px] min-h-[200px]  space-y-0.5     sm:h-[calc(100vh_-_298px)] ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                                            <div>
                                                <div className="rounded-[6px] border p-2">
                                                    <div className="flex items-center justify-between">
                                                        <div>
                                                            <h2 className="text-[14px] font-semibold">Have questions? Ask away!</h2>
                                                            <h2 className="text-[12px] font-semibold text-[#888EA8]">Have questions? Ask away!</h2>
                                                        </div>
                                                        <div>{aerrowW}</div>
                                                    </div>
                                                </div>

                                                <div className="mt-[10px] rounded-[6px] border p-2">
                                                    <h2 className="text-[12px] font-semibold">Let's discover how Expedius can boost your business</h2>
                                                    <div className="mt-1 rounded-[6px] bg-primary py-1 text-center text-[12px] font-semibold text-white">Book a Demo</div>
                                                </div>

                                                <div className="mt-[10px] rounded-[6px] border p-2">
                                                    <div>
                                                        <div className="flex items-center gap-1">
                                                            <h2 className="text-[14px] font-semibold">Getting started with Expedius</h2>
                                                            {rocket}
                                                        </div>
                                                        <h2 className="text-[12px] font-semibold text-[#888EA8]">Here is how you can setup Expedius for your organisation.</h2>
                                                    </div>
                                                </div>

                                                <div className="group relative mt-[10px] flex-1">
                                                    <input type="text" className="peer form-input ltr:!pr-10 rtl:!pl-10" placeholder="Search for help" value={searchTask} />
                                                    <div className="absolute top-1/2 -translate-y-1/2 peer-focus:text-primary ltr:right-[11px] rtl:left-[11px]">
                                                        <IconSearch />
                                                    </div>
                                                </div>
                                            </div>
                                        </PerfectScrollbar>
                                    </div>
                                    {SessionUser ? null : <div className="mt-1 pb-1 text-center text-[12px] text-[#21649C]">Powered by Assistly</div>}
                                </Tab.Panel>

                                <Tab.Panel>
                                    {/* <Conversations setIsOpen={setIsOpen}/> */}
                                    <div className="">
                                        <TestChat isChatOpen={isChatOpen} toggleChat={toggleChat} setIsOpen={setIsOpen} />
                                    </div>
                                </Tab.Panel>

                                <Tab.Panel>safsasdsadsa</Tab.Panel>

                                {!isChatOpen && (
                                    <Tab.List className="mt-3 flex flex-wrap justify-between ">
                                        {/* Home Tab */}
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${
                                                        selected ? 'border-b !border-primary text-primary !outline-none' : ''
                                                    } -mb-[1px] flex flex-col items-center gap-2 border-transparent p-5 py-3 text-[12px] font-semibold text-[#837E86] before:inline-block hover:border-b hover:!border-primary hover:text-primary`}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
                                                        <path
                                                            d="M5.78516 13.2927C5.78516 11.9347 5.78516 11.2557 6.05916 10.6587C6.33416 10.0617 6.84916 9.62067 7.88016 8.73667L8.88016 7.87967C10.7452 6.28267 11.6752 5.48267 12.7852 5.48267C13.8952 5.48267 14.8262 6.28167 16.6902 7.87867L17.6902 8.73567C18.7202 9.61967 19.2362 10.0607 19.5102 10.6577C19.7852 11.2547 19.7852 11.9337 19.7852 13.2917V17.5327C19.7852 19.4187 19.7852 20.3607 19.1992 20.9467C18.6132 21.5327 17.6712 21.5327 15.7852 21.5327H9.78516C7.89916 21.5327 6.95716 21.5327 6.37116 20.9467C5.78516 20.3607 5.78516 19.4187 5.78516 17.5327V13.2927Z"
                                                            stroke="currentColor"
                                                        />
                                                        <path
                                                            d="M15.2852 21.5327V16.5327C15.2852 16.2675 15.1798 16.0131 14.9923 15.8256C14.8047 15.6381 14.5504 15.5327 14.2852 15.5327H11.2852C11.0199 15.5327 10.7656 15.6381 10.578 15.8256C10.3905 16.0131 10.2852 16.2675 10.2852 16.5327V21.5327"
                                                            stroke="currentColor"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                    Home
                                                </button>
                                            )}
                                        </Tab>

                                        {/* Profile Tab */}
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${
                                                        selected ? 'border-b !border-primary text-primary !outline-none' : ''
                                                    } -mb-[1px] flex flex-col items-center gap-2 border-transparent p-5 py-3 text-[12px] font-semibold text-[#837E86] before:inline-block hover:border-b hover:!border-primary hover:text-primary`}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
                                                        <path
                                                            d="M7.02783 14.0327H14.0278V13.0327H7.02783V14.0327ZM7.02783 11.0327H18.0278V10.0327H7.02783V11.0327ZM7.02783 8.03271H18.0278V7.03271H7.02783V8.03271ZM3.52783 20.6097V5.14872C3.52783 4.68805 3.68217 4.30371 3.99083 3.99571C4.2995 3.68771 4.6835 3.53338 5.14283 3.53271H19.9128C20.3728 3.53271 20.7568 3.68705 21.0648 3.99571C21.3728 4.30438 21.5272 4.68871 21.5278 5.14872V15.9177C21.5278 16.3777 21.3735 16.762 21.0648 17.0707C20.7562 17.3794 20.3722 17.5334 19.9128 17.5327H6.60483L3.52783 20.6097ZM6.17783 16.5327H19.9128C20.0662 16.5327 20.2072 16.4687 20.3358 16.3407C20.4645 16.2127 20.5285 16.0717 20.5278 15.9177V5.14771C20.5278 4.99438 20.4638 4.85338 20.3358 4.72471C20.2078 4.59605 20.0668 4.53205 19.9128 4.53271H5.14283C4.9895 4.53271 4.8485 4.59671 4.71983 4.72471C4.59117 4.85271 4.52717 4.99371 4.52783 5.14771V18.1777L6.17783 16.5327Z"
                                                            fill="currentColor"
                                                        />
                                                    </svg>
                                                    Conversations
                                                </button>
                                            )}
                                        </Tab>

                                        {/* Contact Tab */}
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${
                                                        selected ? 'border-b !border-primary text-primary !outline-none' : ''
                                                    } -mb-[1px] flex flex-col items-center gap-2 border-transparent p-5 py-3 text-[12px] font-semibold text-[#837E86] before:inline-block hover:border-b hover:!border-primary hover:text-primary`}
                                                >
                                                    <svg height="25" width="25" fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            d="M19.1128 6.13879C18.2876 5.30737 17.3053 4.64832 16.2231 4.19997C15.1408 3.75162 13.9803 3.52291 12.8089 3.52716C11.2428 3.52869 9.7047 3.94164 8.34849 4.72465C6.99228 5.50767 5.8656 6.63327 5.08128 7.98873C4.29696 9.34419 3.88253 10.8819 3.8795 12.4479C3.87647 14.014 4.28494 15.5533 5.06401 16.9118L3.80322 21.5384L8.53118 20.3001C9.83617 21.0278 11.3035 21.415 12.7976 21.4258C15.1724 21.4259 17.4512 20.488 19.1378 18.8161C20.8245 17.1442 21.7824 14.8738 21.8032 12.499C21.7953 11.314 21.5536 10.1422 21.0919 9.05077C20.6302 7.95935 19.9577 6.96978 19.1128 6.13879ZM12.8089 19.8836C11.4781 19.8834 10.1718 19.5257 9.02649 18.848L8.75632 18.6791L5.95332 19.4221L6.69628 16.6866L6.51617 16.4052C5.55848 14.8592 5.20106 13.0157 5.51162 11.2239C5.82218 9.43199 6.77915 7.81627 8.20124 6.68276C9.62333 5.54925 11.4118 4.97668 13.2278 5.07352C15.0437 5.17036 16.7612 5.92988 18.0546 7.20821C19.4685 8.59079 20.2779 10.4767 20.306 12.454C20.2882 14.4306 19.4905 16.3203 18.0864 17.7117C16.6824 19.1031 14.7856 19.8837 12.8089 19.8836ZM16.8726 14.3227C16.6475 14.2101 15.5556 13.6697 15.3529 13.6022C15.1503 13.5347 14.9927 13.4896 14.8464 13.7148C14.6261 14.0166 14.3894 14.3059 14.1372 14.5816C14.0134 14.7392 13.8783 14.7504 13.6531 14.5816C12.3695 14.0743 11.3001 13.14 10.625 11.9362C10.3886 11.5422 10.8501 11.5647 11.2779 10.7204C11.3095 10.6595 11.326 10.592 11.326 10.5234C11.326 10.4548 11.3095 10.3873 11.2779 10.3264C11.2779 10.2138 10.7713 9.11065 10.5912 8.67162C10.4111 8.2326 10.231 8.30014 10.0846 8.28888H9.64562C9.53175 8.28989 9.41944 8.31558 9.31645 8.36416C9.21345 8.41274 9.12221 8.48307 9.049 8.57031C8.79701 8.81635 8.60039 9.11331 8.47227 9.44137C8.34416 9.76943 8.28748 10.121 8.30604 10.4727C8.3753 11.3152 8.69259 12.1182 9.21786 12.7804C10.1776 14.2162 11.4921 15.3796 13.034 16.1576C13.8428 16.6297 14.7828 16.8272 15.7132 16.7204C16.023 16.6589 16.3164 16.5329 16.5743 16.3506C16.8323 16.1683 17.049 15.9338 17.2104 15.6622C17.3612 15.3313 17.4083 14.9623 17.3454 14.6041C17.2441 14.4915 17.0978 14.4352 16.8726 14.3227Z"
                                                            fill="currentColor"
                                                        />
                                                    </svg>
                                                    Start Chat
                                                </button>
                                            )}
                                        </Tab>
                                    </Tab.List>
                                )}
                            </Tab.Group>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            {/* Floating Button */}
            <motion.button
                whileTap={{ scale: 0.9 }} // Slight shrink effect on click
                whileHover={{ scale: 1.1 }} // Slight enlarge on hover
                className=" transition"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? backsvg : chatLogo}
            </motion.button>
        </div>
    );
}
