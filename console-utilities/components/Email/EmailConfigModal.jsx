'use client';
import React, { useEffect } from 'react';
import Loader from '@/books-utilities/components/global/Loder/Loader';

const EmailConfigModal = ({ IsOpen, setIsOpen, tenantInfo, mailboxData, setMailboxData, handlePost, isloading }) => {
    useEffect(() => {
        if (IsOpen.isFallBackMode || IsOpen.AllowSenderMode) {
            window.document.body.style.overflow = 'hidden';
        } else {
            window.document.body.style.overflow = 'visible';
        }
    }, [IsOpen]);

    return (
        <div>
            {(IsOpen.isFallBackMode || IsOpen.AllowSenderMode) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    {IsOpen.isFallBackMode && (
                        <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="mb-3 text-xl font-semibold">Customize Inbox</h2>
                                <button
                                    onClick={() => setIsOpen({ ...IsOpen, isFallBackMode: false })}
                                    className="flex h-6 w-6 items-center justify-center rounded-full border border-red-500 text-red-500"
                                >
                                    &times;
                                </button>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700" htmlFor="from">
                                    From
                                </label>
                                <input type="text" id="from" className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-1 outline-none" placeholder="Saanwal" />
                            </div>
                            <div className="mb-6">
                                <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="email">
                                    Set a new email address for you inbox.
                                </label>
                                <div className="mt-1 flex items-center">
                                    <input type="text" id="prefix" name='prefix' value={mailboxData.prefix} onChange={(e)=>setMailboxData({...mailboxData, prefix:e.target.value})} className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-1 outline-none " placeholder="service" />
                                    <span className="ml-2 text-xs text-slate-500">@{tenantInfo?.sub_domain}.bryxo.one</span>
                                </div>
                            </div>
                            <div className="flex justify-end">
                                {isloading ? (
                                    <Loader />
                                ) : (
                                    <button onClick={handlePost} className="rounded-md bg-[#4361EE] px-4 py-2 text-xs text-white">
                                        Update
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {IsOpen.AllowSenderMode && (
                        <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
                            {/* Header */}
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="mb-3 text-xl font-semibold">Add allowed email</h2>
                                <button
                                    onClick={() => setIsOpen({ ...IsOpen, AllowSenderMode: false })}
                                    className="flex h-6 w-6 items-center justify-center rounded-full border border-red-500 text-red-500"
                                >
                                    &times;
                                </button>
                            </div>

                            {/* Content */}
                            <div className="mb-4">
                                <label className="mb-2 block text-sm text-gray-700">Add an allowed sender email address</label>
                                <div className="mb-3 flex items-center gap-3">
                                    <input id="allow-unsafe" type="checkbox" className="rounded-lg border border-slate-400" />
                                    <label htmlFor="allow-unsafe" className="mt-1 block text-xs text-gray-700">
                                        Allow unsafe emails
                                    </label>
                                </div>
                                <label htmlFor="email" className="mb-1 block text-xs font-medium text-gray-700">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className="focus:ring-blue-500 focus:border-blue-500 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none"
                                    placeholder="example@gmail.com"
                                />
                            </div>

                            {/* Actions */}
                            <div className="mt-10 flex justify-end">
                                <button className="rounded-md bg-[#4361EE] px-4 py-2 text-xs text-white">Allow</button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default EmailConfigModal;
