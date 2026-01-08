'use client';
import AnimateHeight from 'react-animate-height';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { closesvg, dropdownaccordian } from './role-base-svgs/RoleBaseSvgs';
import { mark_a_module_as_flag } from '@/books-utilities/utils/paths/Backend_paths';
import axios from 'axios';
import { toast } from 'sonner';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { Loader } from '@mantine/core';

function classNames(...classes) {
    return classes.filter(Boolean).join(' ');
}

export default function RolesSidedraw({ setSidebarOpen, sidebarOpen, seteditableAssignedScope, editableAssignedScope }) {
    const [active, setActive] = useState('1');
    const [isloading, setIsloading] = useState(false);
    const togglePara = (value) => {
        setActive((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    async function handleFlagAModule(e, payload, org_id) {
        const { checked } = e.target;

        try {
            setIsloading(true);
            const response = await axios.put(`${process.env.IDENTITY_BASE_HOST}${mark_a_module_as_flag}/${org_id}/disable`, {
                ...payload,
                disable: checked,
                currentState: !checked,
            });

            var { success, message } = response?.data;

            if (success && message) {
                seteditableAssignedScope((prev) => ({
                    ...prev,
                    disable: checked,
                }));
                toast.success(message);
            }
            await revalidate();
            setIsloading(false);
        } catch (error) {
            console.log(error);
            setIsloading(false);
        }
    }

    async function handleChangeStatusForScope(e, payload, org_id) {
        const { checked } = e.target;

        var { role_id, module_id, role, app_name, owner_id, scope } = payload;

        try {
            setIsloading(true);
            const response = await axios.put(`${process.env.IDENTITY_BASE_HOST}${mark_a_module_as_flag}/${org_id}`, {
                role_id,
                module_id,
                role,
                app_name,
                owner_id,
                updatedPermissions: {
                    ...scope,
                    enabled: checked,
                },
            });

            var { success, message } = response?.data;

            if (success && message) {
                seteditableAssignedScope((prev) => ({
                    ...prev,
                    scopes: prev?.scopes?.map((scopeItems) => {
                        if (scopeItems?.id === scope?.id) {
                            return { ...scopeItems, enabled: checked };
                        }
                        return scopeItems;
                    }),
                }));
                toast.success(message);
            }
            await revalidate();
            setIsloading(false);
        } catch (error) {
            console.log(error);
            setIsloading(false);
        }
    }

    return (
        <>
            <div>
                <AnimatePresence>
                    {sidebarOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="fixed inset-0 z-40 "
                            onClick={() => {
                                setSidebarOpen(false);
                                seteditableAssignedScope({});
                            }}
                        />
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {sidebarOpen && (
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            className="fixed inset-y-0 right-0 z-50 h-full  w-full max-w-[600px] overflow-y-auto bg-white shadow-2xl dark:bg-black"
                        >
                            <div>
                                <div className="mx-3 flex items-center justify-between border-b px-3 py-4">
                                    <div>
                                        <h2 className="text-[18px] font-bold dark:text-dark-light">{editableAssignedScope?.module?.name}</h2>
                                        <h2 className="mt-1 text-[14px] font-semibold text-[#888EA8]">Configure permissions</h2>
                                    </div>

                                    <div
                                        onClick={() => {
                                            setSidebarOpen(false);
                                            seteditableAssignedScope({});
                                        }}
                                        className="cursor-pointer"
                                    >
                                        {closesvg}
                                    </div>
                                </div>

                                <h2 className="py-4 pl-4 text-[14px] font-semibold dark:text-dark-light">What level of access should be assigned to this role?</h2>

                                <div className="mx-3 flex items-center justify-between rounded-[6px] border p-4">
                                    <h2 className="text-[14px] font-semibold dark:text-dark-light">No access</h2>

                                    <label className="relative mt-1 h-6 w-12">
                                        <input
                                            type="checkbox"
                                            checked={editableAssignedScope?.disable}
                                            disabled={isloading}
                                            onChange={(e) =>
                                                handleFlagAModule(
                                                    e,
                                                    {
                                                        role_id: editableAssignedScope?.role?.id,
                                                        module_id: editableAssignedScope?.module?.id,
                                                        role: editableAssignedScope?.role?.name,
                                                        owner_id: editableAssignedScope?.owner_id,
                                                        app_name: editableAssignedScope?.module?.app_name,
                                                    },
                                                    editableAssignedScope?.organization_id
                                                )
                                            }
                                            className={`custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed`}
                                            id="custom_switch_checkbox1"
                                        />
                                        <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                                    </label>
                                </div>

                                <div className="mx-3 mt-4 flex items-center justify-between rounded-[6px] border p-4">
                                    <div>
                                        <h2 className="text-[14px] font-semibold dark:text-dark-light">Customized</h2>
                                        <h2 className="text-[10px] font-semibold text-[#888EA8]">Select which permissions to grant this role.</h2>
                                    </div>
                                    <label className="relative mt-1 h-6 w-12">
                                        <input type="checkbox" className="custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0" id="custom_switch_checkbox1" />
                                        <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                                    </label>
                                </div>

                                {!editableAssignedScope?.disable && (
                                    <>
                                        <div className="mx-5">
                                            <h3 className="mt-6 text-[14px] font-semibold dark:text-dark-light">What permissions do you want to grant the role?</h3>
                                            <h3 className="mt-2 text-[14px] font-semibold text-[#888EA8]">You can limit user access and management rights to specific modules.</h3>
                                        </div>

                                        <div className="mx-5 mb-4 mt-6  rounded  dark:border-[#1b2e4b]">
                                            <button
                                                type="button"
                                                className={`flex w-full items-center bg-gray-200 p-4 text-white-dark dark:bg-[#1b2e4b] ${active === '1' ? '!text-primary' : ''}`}
                                                onClick={() => togglePara('1')}
                                            >
                                                {editableAssignedScope?.module?.name}
                                                <div className={`ltr:ml-auto rtl:mr-auto ${active === '1' ? 'rotate-180' : ''}`}>{dropdownaccordian}</div>
                                            </button>
                                            <div>
                                                <AnimateHeight duration={300} height={active === '1' ? 'auto' : 0}>
                                                    <div className="relative space-y-2   px-4 text-[13px] text-white-dark  dark:border-[#1b2e4b]">
                                                        <PerfectScrollbar className="chat-users relative h-full min-h-[100px] space-y-0.5 sm:h-[calc(60vh_-_120px)] ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                                                            {editableAssignedScope?.scopes?.map((scope, index) => (
                                                                <div key={index} className=" mt-4 flex items-center   justify-between rounded-[6px] border p-4">
                                                                    <div>
                                                                        <h2 className="text-[14px] font-bold">{scope?.name}</h2>
                                                                        <h2 className="text-[10px] font-semibold ">{scope?.description}</h2>
                                                                    </div>
                                                                    <label className="relative mt-1 h-6 w-12">
                                                                        <input
                                                                            type="checkbox"
                                                                            checked={scope?.enabled}
                                                                            disabled={isloading}
                                                                            onChange={(e) =>
                                                                                handleChangeStatusForScope(
                                                                                    e,
                                                                                    {
                                                                                        scope,
                                                                                        role_id: editableAssignedScope?.role?.id,
                                                                                        module_id: editableAssignedScope?.module?.id,
                                                                                        role: editableAssignedScope?.role?.name,
                                                                                        owner_id: editableAssignedScope?.owner_id,
                                                                                        app_name: editableAssignedScope?.module?.app_name,
                                                                                    },
                                                                                    editableAssignedScope?.organization_id
                                                                                )
                                                                            }
                                                                            className="custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                                                                            id="custom_switch_checkbox1"
                                                                        />
                                                                        <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                                                                    </label>
                                                                </div>
                                                            ))}
                                                        </PerfectScrollbar>
                                                    </div>
                                                </AnimateHeight>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="shadow-xs sticky top-0 z-40 flex items-center gap-x-6  px-4 py-4 sm:px-6 "></div>
            </div>
        </>
    );
}
