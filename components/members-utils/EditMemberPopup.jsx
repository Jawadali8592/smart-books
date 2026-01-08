'use client';
import React, { useCallback, useEffect, useMemo } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useState, Fragment } from 'react';
import IconX from '../icon/icon-x';
import GlobalDropdown_advance from '../global/GlobalDropdown_advance';
import { Controller, useForm } from 'react-hook-form';
import { fetch_roles, roles_books_api_path, update_status_memeber } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Swal from 'sweetalert2';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import GlobalDopdown_ultra from '../global/GlobalDopdown_ultra';
import { put_api_template_fn } from '@/books-utilities/utils/All_apis/put_apis/put_api_template';
import { toast } from 'sonner';

const EditMemberPopup = ({ setModal, modal, orgId, payload, setRoleToEdit }) => {
    var [modifiedRoles, setModifiedRoles] = useState([]);
    const {
        control,
        handleSubmit,
        register,
        getValues,
        formState: { errors },
        setValue,
    } = useForm({
        defaultValues: {
            role: payload?.role,
            active: payload?.active,
            approved: payload?.approved,
        },
    });

    const showAlert = async (message, title) => {
        Swal.fire({
            icon: 'success',
            title: title,
            text: message,
            padding: '2em',
            customClass: {
                popup: 'sweet-alerts',
            },
        });
    };

    useEffect(() => {
        if (payload) {
            setValue('role', payload?.role);
            setValue('active', payload?.active);
            setValue('approved', payload?.approved);
        }
    }, [payload, setValue]);

    const fetchRoles = useCallback(async (orgId) => {
        try {
            // const response = await axios.get(`${process.env.IDENTITY_BASE_HOST}${fetch_roles}?app_name=books&orgId=${orgId}`);
            // return response?.data?.data;
            const result = await get_api_template(`${process.env.BACKEND_URL}${roles_books_api_path}`, {});
            return result?.payload;
        } catch (error) {
            console.log(error);
            return [];
        }
    }, []);

    const {
        data: roles,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['roles', orgId],
        queryFn: () => fetchRoles(orgId),
        enabled: !!orgId,
    });

    const memoizedRoles = useMemo(() => {
        if (roles?.length) {
            return roles;
        }
        return [];
    }, [roles]);

    useEffect(() => {
        if (memoizedRoles.length && JSON.stringify(memoizedRoles) !== JSON.stringify(modifiedRoles)) {
            setModifiedRoles(memoizedRoles);
        }
    }, [memoizedRoles, modifiedRoles]);

    // async function updateMember(data) {
    //     try {
    //         var { org_id, user_id } = payload;

    //         const response = await axios.patch(`${process.env.BACKEND_URL}${update_status_memeber}${org_id}/${user_id}`, data);

    //         return response?.data?.message;
    //     } catch (error) {
    //         console.log(error);
    //     }
    // }

    const mutation = useMutation({
        mutationFn: ({ url, payload, method }) => put_api_template_fn({ url, payload, method }),
        onError: (error) => {
            console.error('Error updating member status:', error);
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data) => {
            if (data) {
                setModal(false);
                showAlert(data?.message, 'Congrats!');
                await revalidate();
            }
        },
    });

    const onSubmit = (data) => {
        mutation.mutate({ url: `${process.env.BACKEND_URL}${update_status_memeber}/${payload?.id}`, payload: data });
    };

    return (
        <div>
            <div className="mb-5">
                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => setModal(false)}>
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center  justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <h5 className="text-lg font-bold">Edit Member</h5>

                                            <button
                                                onClick={() => {
                                                    setModal(false);
                                                    setRoleToEdit({});
                                                }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            <form onSubmit={handleSubmit(onSubmit)}>
                                                <div className="mb-5">
                                                    <GlobalDopdown_ultra
                                                        name="role"
                                                        label="Role"
                                                        options={modifiedRoles}
                                                        errors={errors}
                                                        register={register}
                                                        setValue={setValue}
                                                        defaultOption={payload?.role || null}
                                                        field_to_show="name"
                                                        disabled={false}
                                                    />
                                                </div>

                                                <div className="mb-5 flex items-center justify-between rounded-[6px] border p-4">
                                                    <h2 className="text-[14px] font-semibold">Approved</h2>

                                                    <label className="relative mt-1 h-6 w-12">
                                                        <Controller
                                                            name="approved"
                                                            control={control}
                                                            render={({ field }) => (
                                                                <input
                                                                    {...field}
                                                                    defaultChecked={payload?.approved}
                                                                    type="checkbox"
                                                                    className={`custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed`}
                                                                    id="custom_switch_checkbox2"
                                                                />
                                                            )}
                                                        />
                                                        <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                                                    </label>
                                                </div>

                                                <div className="mb-5 flex items-center justify-between rounded-[6px] border p-4">
                                                    <h2 className="text-[14px] font-semibold">Active</h2>

                                                    <label className="relative mt-1 h-6 w-12">
                                                        <Controller
                                                            name="active"
                                                            control={control}
                                                            render={({ field }) => (
                                                                <input
                                                                    {...field}
                                                                    defaultChecked={payload?.active}
                                                                    type="checkbox"
                                                                    className={`custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed`}
                                                                    id="custom_switch_checkbox1"
                                                                />
                                                            )}
                                                        />
                                                        <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                                                    </label>
                                                </div>

                                                <div className="mt-8 flex items-center justify-end">
                                                    <button onClick={() => setModal(false)} type="button" className="btn btn-outline-danger">
                                                        Discard
                                                    </button>
                                                    <button type="submit" className="btn btn-primary ltr:ml-4 rtl:mr-4">
                                                        {mutation.isPending && (
                                                            <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-l-transparent align-middle ltr:mr-4 rtl:ml-4"></span>
                                                        )}
                                                        Save
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
        </div>
    );
};

export default EditMemberPopup;
