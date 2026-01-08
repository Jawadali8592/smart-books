'use client';

import Dropdown from '@/components/dropdown';
import IconX from '@/components/icon/icon-x';
import { Transition, Dialog } from '@headlessui/react';
import React, { Fragment, useState } from 'react';

export default function Head() {
    const [isAddTaskModal, setIsAddTaskModal] = useState(false);
    return (
        <div className="w-full">
            <div className="flex w-full flex-wrap items-center justify-center gap-5 rounded-md border dark:border-dark bg-white p-5  dark:bg-black  xl:justify-between">
                <div className="text-center lg:text-left">
                    <h2 className="text-[16px] dark:text-dark-light font-bold md:text-[18px]">Integrations</h2>
                    <p className="mt-3 opacity-50 text-[14px] font-[600]">Manage the integrations you make available to your users.</p>
                </div>
                <div className="flex flex-wrap items-center justify-center  gap-4 md:flex-nowrap md:justify-end">
                    <div onClick={() => setIsAddTaskModal(true)} className="btn btn-primary w-fit py-2.5 !gap-3">
                        Suggest an App
                    </div>

                    <Transition appear show={isAddTaskModal} as={Fragment}>
                        <Dialog as="div" open={isAddTaskModal} onClose={() => setIsAddTaskModal(false)} className="relative z-50">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0"
                                enterTo="opacity-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <div className="fixed inset-0 bg-[black]/60" />
                            </Transition.Child>
                            <div className="fixed inset-0 z-[999] overflow-y-auto">
                                <div className="flex min-h-screen items-center justify-center px-4">
                                    <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button type="button" className="absolute top-4 text-white-dark hover:text-dark ltr:right-4 rtl:left-4">
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-3 text-lg font-medium dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">Suggest an App</div>
                                        <div className="p-5">
                                            <form>
                                                <div className="grid gap-5">
                                                    <div>
                                                        <label htmlFor="taskTitle">App Name*</label>
                                                        <input id="title" type="text" className="form-input" placeholder="Enter Name" />
                                                    </div>
                                                    <div>
                                                        <label htmlFor="taskTag">Tag</label>
                                                        <input id="tags" type="text" className="form-input" placeholder="Enter Tag" />
                                                    </div>
                                                    <div>
                                                        <label htmlFor="taskdesc">Description</label>
                                                        <textarea id="description" className="form-textarea min-h-[130px]" placeholder="Enter Description"></textarea>
                                                    </div>
                                                </div>
                                                <div className="mt-8 flex items-center justify-end">
                                                    <div onClick={() => setIsAddTaskModal(false)} className="btn btn-outline-danger">
                                                        Cancel
                                                    </div>
                                                    <button type="submit" className="btn btn-primary ltr:ml-4 rtl:mr-4">
                                                        Submit
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>

                    <Dropdown
                        button={
                            <button className="btn py-2 btn-primary w-fit !gap-2" type="button">
                                ENV: SANDBOX
                                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
                                    <path d="M7.83203 10.7192L12.832 15.7192L17.832 10.7192" stroke="white" stroke-width="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        }
                    >
                        <ul className="grid gap-2 bg-white p-4 dark:bg-black">
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">
                                {' '}
                                <input type="radio" /> Production
                            </div>
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">
                                {' '}
                                <input type="radio" /> Sandbox
                            </div>
                        </ul>
                    </Dropdown>
                </div>
            </div>
        </div>
    );
}
