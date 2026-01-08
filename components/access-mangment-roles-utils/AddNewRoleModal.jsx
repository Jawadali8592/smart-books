'use client';

import React from 'react';
import { Fragment } from 'react';
import { Dialog, Transition, Tab } from '@headlessui/react';
import IconX from '../icon/icon-x';

import { useForm } from 'react-hook-form';
import GlobalTextInput from '../global/GlobalTextInput';
import Global_textarea_input from '../global/Global_textarea_input';
import { useMutation } from '@tanstack/react-query';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { toast } from 'sonner';
import axios from 'axios';
import { global_roles_endpoint } from '@/books-utilities/utils/paths/Backend_paths';

const AddNewRoleModal = ({ modal1, setModal1, user_id, org_id }) => {
    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            desc: '',
            name: '',
            org_id,
        },
    });

    const AddRole = async (data) => {
        try {
            const fullUrl = `${process.env.IDENTITY_BASE_HOST}${global_roles_endpoint}/`;
            const response = await axios.post(fullUrl, {
                ...data,
                user_id,
                app_name: 'books',
            });


            return response.data;
        } catch (error) {
            console.log(error);
            if (error?.response?.data?.msg) {
                toast.error(error?.response?.data?.msg);
            }
        }
    };

    const mutation = useMutation({
        mutationFn: AddRole,
        onSuccess: async (data) => {
            var { message, success } = data;

            if (success && message) {
                toast.success(message);
                setModal1(false);
                await revalidate();
                reset();
            }
        },
    });

    const onSubmit = (data) => {
        if (!data.name) {
            toast.error('Role name is required!');
        }

        mutation.mutate(data);
    };
    return (
        <div>
            <div className="mb-5">

                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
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
                                      

                                        <div className="p-5">
                                            <div className="mb-5 flex items-center justify-between">
                                                <h3 className="text-md font-semibold">Create role</h3>
                                                <span
                                                    className="cursor-pointer"
                                                    onClick={() => {
                                                        setModal1(false);
                                                    }}
                                                >
                                                    <IconX />
                                                </span>
                                            </div>

                                            <div>
                                                <div className="">
                                                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                                        <div>
                                                        
                                                            <GlobalTextInput
                                                                label={'Role Name'}
                                                                name={'name'}
                                                                setValue={setValue}
                                                                label_style={' text-[14px] font-[400]'}
                                                                register={register}
                                                                validation={false}
                                                                errors={errors}
                                                                placeholder={'Enter Role Name'}
                                                            />
                                                        </div>

                                                        <div className="">
                                                            <div className="flex items-center justify-between">
                                                                <label className="text-[14px] font-[400]">Role type</label>
                                                            </div>

                                                            <div className="flex items-center gap-10">
                                                                <div className="flex items-center">
                                                                    <input type="radio" id="user-type" className="text-blue-600 form-radio h-4 w-4" defaultChecked />
                                                                    <label
                                                                        htmlFor="user-type"
                                                                        className="m-0
                                                                     block text-sm text-gray-500 "
                                                                    >
                                                                        User
                                                                    </label>
                                                                </div>

                                                                <div className="flex items-center">
                                                                    <input type="radio" value="Machine-to-machine" id="m2m-type" className="text-blue-600 form-radio  h-4 w-4" disabled />
                                                                    <label
                                                                        htmlFor="m2m-type"
                                                                        className="m-0
                                                                     block text-sm text-gray-500 "
                                                                    >
                                                                        Machine-to-machine
                                                                    </label>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="">
                                                            <Global_textarea_input
                                                                errors={errors}
                                                                label={'Description'}
                                                                rows={'4'}
                                                                cols={'30'}
                                                                label_style={'dark:text-white text-black text-[14px] font-[400]'}
                                                                name={'desc'}
                                                                placeholder={'Enter your role  Description'}
                                                                register={register}
                                                                validation={false}
                                                            />
                                                        </div>

                                                        <div className="flex justify-end space-x-3">
                                                            <button
                                                                type="button"
                                                                className="btn border-danger text-danger shadow-none"
                                                                onClick={() => {
                                                                    setModal1(false);
                                                                    reset();
                                                                }}
                                                            >
                                                                Cancel
                                                            </button>
                                                            <button type="submit" className="btn btn-primary shadow-none">
                                                                {mutation.isPending && (
                                                                    <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-l-transparent align-middle ltr:mr-4 rtl:ml-4"></span>
                                                                )}
                                                                Create role
                                                            </button>
                                                        </div>
                                                    </form>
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
        </div>
    );
};

export default AddNewRoleModal;
