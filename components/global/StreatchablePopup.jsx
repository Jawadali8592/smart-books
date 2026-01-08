'use client';
import { closemodelsv, moduleclose, stretchsvg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { Transition, Dialog } from '@headlessui/react';
import React, { Fragment, useState } from 'react';

export default function StretchablePopup({ modal, setModal, title = '', children, defaultWidth = 'max-w-[650px]', stretchedWidth = 'max-w-[1300px]' }) {
    const [isStretched, setIsStretched] = useState(false); // State to toggle stretch
    const [isCollapsed, setIsCollapsed] = useState(false); // State to toggle collapse

    const toggleStretch = () => {
        setIsStretched((prev) => !prev); // Toggle stretch state
    };

    const toggleCollapse = () => {
        setIsCollapsed((prev) => !prev); // Toggle collapse state
    };

    return (
        <div>
            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => setModal(false)}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-hidden">
                        <div className="flex min-h-screen items-center justify-center px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel
                                    as="div"
                                    className={`panel h-auto w-full  rounded-lg border-0 p-0 text-black transition-all duration-300 ease-in-out dark:text-white-dark ${
                                        isStretched ? stretchedWidth : defaultWidth
                                    }`}
                                >
                                    {/* Header Section */}
                                    <div className="flex items-center justify-between bg-[#4361EE] p-4">
                                        <div className="flex items-center gap-2">
                                            <button onClick={toggleCollapse}>{closemodelsv}</button>
                                            <h2 className="text-[18px] font-medium text-white">{title}</h2>
                                        </div>

                                        <div className="flex items-center gap-6">
                                            {/* Stretch Button */}

                                            <button className="" onClick={toggleStretch}>
                                                {stretchsvg}
                                            </button>

                                            {/* Close Button */}
                                            <button className="text-gray-500 hover:text-gray-800" onClick={() => setModal(false)}>
                                                {moduleclose}
                                            </button>
                                        </div>
                                    </div>
                                    {/* Content Section */}
                                    {!isCollapsed && <div className="p-4">{children}</div>}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
}
