'use client';
import { Transition, Dialog } from '@headlessui/react';

import React, { Fragment } from 'react';
import IconX from './icon/icon-x';

export default function PopUp({ modal, setModal, children, maxWidth = '', modalTitle = '' }) {
    return (
        <div>
            {' '}
            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => setModal(true)}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                        <div className="flex min-h-screen items-start justify-center px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-700"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel as="div" className={`panel my-8 h-full w-full  overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark ${maxWidth && maxWidth}`}>
                                    <div className="flex items-center justify-between  px-5 py-3 dark:bg-[#121c2c]">
                                        <div className="text-lg font-bold dark:text-dark-light">{modalTitle}</div>
                                        <button type="button" onClick={() => setModal(false)} className="text-danger">
                                            <IconX />
                                        </button>
                                    </div>
                                    {children}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
}
