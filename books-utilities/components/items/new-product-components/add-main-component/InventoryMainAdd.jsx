'use client';

import React, { Fragment } from 'react';
import { Transition, Dialog } from '@headlessui/react';

import Swal from 'sweetalert2';
import { useRouter, useSearchParams } from 'next/navigation';
import InventoryAddSidebar from './InventoryAddSidebar';
import Section1 from '../edit-new-product/Section1';
import Section2 from '../edit-new-product/Section2';
import Section3 from '../edit-new-product/Section3';
import Section4 from '../edit-new-product/Section4';
import Section5 from '../edit-new-product/Section5';
import Section6 from '../edit-new-product/Section6';
import Section7 from '../edit-new-product/Section7';
import Section8 from '../edit-new-product/Section8';
import { closesvg } from '@/components/global-chat-utils/Chatsvgs';

export default function InventoryMainAdd() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // If `tab` is missing, default to "Basic Details"
    const tabFromQuery = searchParams.get('tab') || 'product';

    const setSelectedTab = (newTab) => {
        router.replace(`?tab=${encodeURIComponent(newTab)}`);
    };

    const { push } = useRouter();

    const showAlert = async () => {
        Swal.fire({
            icon: 'warning',
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            showCancelButton: true,
            confirmButtonText: 'Confirm',
            padding: '2em',
            customClass: {
                popup: 'sweet-alerts', // You can also define other classes for different parts like title, content, etc.
            },
        }).then((result) => {
            push('/');
            if (result.value) {
                Swal.fire({
                    title: 'Deleted!',
                    text: 'Your file has been deleted.',
                    icon: 'success',
                    customClass: {
                        popup: 'sweet-alerts', // You can also define other classes for different parts like title, content, etc.
                    },
                });
            }
        });
    };

    return (
        <div>
            <Transition appear show={true} as={Fragment}>
                <Dialog as="div" open={true} onClose={() => {}}>
                    <Transition.Child as={Fragment} enter="" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                        <div className="flex min-h-screen items-start justify-center">
                            <Transition.Child
                                as={Fragment}
                                enter=""
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel
                                    as="div"
                                    className={`panel h-screen w-screen overflow-y-auto overflow-x-hidden rounded-lg  border-0 bg-[#FAFBFA] p-0 text-black dark:bg-dark dark:text-white-dark`}
                                >
                                    <div className="">
                                        <div className="sticky top-0 h-fit bg-white dark:bg-black-dark-light">
                                            <div className="mx-auto flex max-w-[1640px] items-center justify-between gap-4 p-4 ">
                                                <button type="button" className="main-logo group flex shrink-0 items-center outline-none"></button>
                                                <button type="button" onClick={() => showAlert()}>
                                                    {/* {bcross} */}
                                                </button>
                                            </div>
                                        </div>
                                        <div className="mx-auto mt-4 flex h-full  max-w-[1640px] gap-5  px-4 md:mt-8">
                                            <div className="sticky top-24 h-fit">
                                                <InventoryAddSidebar selectedTab={tabFromQuery} setSelectedTab={setSelectedTab} />
                                            </div>
                                            <div className="flex-1 rounded-md   bg-white p-6 shadow dark:bg-black">
                                                {tabFromQuery === 'product' && <Section1 />}
                                                {tabFromQuery === 'sales' && <Section2 />}
                                                {tabFromQuery === 'descriptions' && (
                                                    <div>
                                                        <Section3 />
                                                    </div>
                                                )}
                                                {tabFromQuery === 'parameters' && (
                                                    <div>
                                                        <Section4 />
                                                    </div>
                                                )}
                                                {tabFromQuery === 'photos' && (
                                                    <div>
                                                        <Section5 />
                                                    </div>
                                                )}

                                                {tabFromQuery === 'variants' && (
                                                    <div>
                                                        <Section6 />
                                                    </div>
                                                )}
                                                {tabFromQuery === 'channels' && (
                                                    <div>
                                                        <Section7 />
                                                    </div>
                                                )}
                                                {tabFromQuery === 'relationships' && (
                                                    <div>
                                                        <Section8 setSelectedTab={setSelectedTab} />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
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
