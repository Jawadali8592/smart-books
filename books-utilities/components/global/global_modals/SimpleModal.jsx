'use client';
import IconX from '@/components/icon/icon-x';
import React from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useState, Fragment } from 'react';

const SimpleModal = ({ modal, setModal, children }) => {
    return (
        <>
            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => setModal(true)}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                        <div className="flex min-h-screen items-start justify-center px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="panel my-5 h-[90vh] w-full lg:w-[80%] overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <div className="flex items-center justify-end bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                        <button type="button" onClick={() => setModal(false)} className="text-white-dark hover:text-dark">
                                            <IconX className="h-7 w-7 text-danger" />
                                        </button>
                                    </div>
                                    {/* children should be passed here */}
                                    {children}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
};

export default SimpleModal;
