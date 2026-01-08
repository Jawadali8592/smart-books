'use client';
import IconX from '@/components/icon/icon-x';
import { Transition, Dialog } from '@headlessui/react';

import React, { Fragment, useState } from 'react';
import Logo5 from '../../logoSvgs/Logo5';
import IconCaretDown from '@/components/icon/icon-caret-down';

export default function AddPopuMain({ setIsOpen, IsOpen }) {
    const [advance, setAdvance] = useState({
        isOpen: false,
        IsChecked: false,
    });
    return (
        <div>
            {' '}
            <Transition appear show={IsOpen.isPopup} as={Fragment}>
                <Dialog as="div" open={IsOpen.isPopup} onClose={() => setIsOpen({ ...IsOpen, isPopup: false })}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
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
                                <Dialog.Panel as="div" className={`panel mx-auto my-8 h-full  w-full max-w-[1000px] overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark`}>
                                    <div className="flex flex-col items-center justify-center gap-4 p-4 md:gap-8 md:p-8 lg:p-16 xl:p-24">
                                        {/* Close Button */}
                                        <button type="button" onClick={() => setIsOpen({ ...IsOpen, isPopup: false })} className="absolute right-3 top-3 md:right-5 md:top-5">
                                            <IconX className="text-danger" />
                                        </button>
                                        {/* Close Button */}
                                        <div className="flex items-center justify-center gap-3">
                                            <Logo5 className="h-[24px] w-[35px] md:h-[36px] md:w-[52px]" />
                                            <h5 className="text-[25px] font-semibold md:text-[48px]">BryxoCRM</h5>
                                        </div>
                                        <div className="w-full">
                                            <label htmlFor="email">Email Address</label>
                                            <input type="email" className="form-input w-full" placeholder="saanwalansari@outlook.com" />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setAdvance({ ...advance, isOpen: !advance.isOpen });
                                            }}
                                            className="flex items-center justify-center gap-3"
                                        >
                                            <p>Advanced options</p> <IconCaretDown className={`${advance.isOpen ? 'rotate-180' : ''} `} />
                                        </button>
                                        {advance.isOpen && (
                                            <div>
                                                <label className="inline-flex cursor-pointer items-center">
                                                    <input
                                                        type="checkbox"
                                                        onChange={() => {
                                                            setAdvance({ ...advance, IsChecked: !advance.IsChecked });
                                                        }}
                                                        className="form-checkbox rounded-md outline-primary"
                                                    />
                                                    <div className="flex items-center gap-3 pl-1">
                                                        <p>Let me setup my account manually</p>
                                                    </div>
                                                </label>
                                            </div>
                                        )}
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
}
