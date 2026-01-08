'use client';

import { Transition, Dialog } from '@headlessui/react';
import React, { Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { togglePopup } from '@/store/themeConfigSlice';

export default function GlobalPopUp({ children, maxWidth = '' }) {
    const dispatch = useDispatch();
    const isPopupVisible = useSelector((state: any) => state?.themeConfig?.isPopup); // Adjusted selector

    const closePopup = () => {
        dispatch(togglePopup());
    };

    return (
        <Transition appear show={isPopupVisible} as={Fragment}>
            <Dialog as="div" open={isPopupVisible} onClose={closePopup}>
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
                            <Dialog.Panel as="div" className={`panel my-8 h-full w-full overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark ${maxWidth}`}>
                                {children}
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
