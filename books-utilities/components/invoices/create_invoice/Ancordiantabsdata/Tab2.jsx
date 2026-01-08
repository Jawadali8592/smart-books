'use client';
import React, { useState } from 'react';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import { useForm } from 'react-hook-form';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import { configure, email, tooltipinfo, whatsapp } from '../../../global/SVGS/AllSvgs';
import Dynamic_btn from '../../../global/Dynamic_btn';
import { useMutation } from '@tanstack/react-query';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { useRouter } from 'next/navigation';
import { distribution_methods_of_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { toast } from 'sonner';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export default function Tab2({ inv_id, form_obj }) {
    // const {
    //     register,
    //     handleSubmit,
    //     setValue,
    //     watch,
    //     formState: { errors },
    // } = useForm();
    const { register, handleSubmit, watch, setValue, reset, errors } = form_obj;

    let reminder_status_field = 'reminder_status';
    const reminder_status = watch(reminder_status_field);

    const workflow = ['Whatsapp enhanced', 'SMS enhanced', 'No chasing', 'Standard'];

    const router = useRouter();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            toast.success(data?.msg);

            await revalidate();
            // const path = `${main_url}${receivables_path}/${invoice?.id}`;
            // start_routing(path, 'replace');
            router.refresh();
        },
    });
    const onSubmit = async (data) => {
        let invoice_id = inv_id;
        if (showReminderFields) {
            data.reminder_status = true;
        }
        // console.log(data);
        // let pay_obj = {};

        // mutation.mutate({
        //     url: `${process.env.BACKEND_URL}${distribution_methods_of_invoice_api_path}/${invoice_id}`,
        //     payload: data,
        // });
    };

    return (
        <form
            className="px-3"
            onSubmit={handleSubmit(onSubmit)}
            // onChange={handleFormEventLister}
        >
            <div className=" gap-4 rounded-md bg-white  p-4 px-6 py-4 shadow-cardbox dark:border-[#191e3a] dark:bg-black">
                <h2 className="text-[14px] font-[500] md:text-[18px] md:font-[700]">Make sending invoicing effortless</h2>

                <h2 className="mt-[14px] text-[14px]">
                    Create your custom invoice theme, learn how to take payments via Direct Debit and set up email templates to allow invoices to be sent automatically.
                </h2>
            </div>

            <div className="mt-8   ">
                <div className="  ">
                    <div className=" flex flex-wrap gap-6 ">
                        <div className="flex w-full max-w-[270px] items-center justify-between gap-4  ">
                            <h2 className="text-[14px] ">Email this invoice to customer</h2>

                            <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                <input
                                    type="checkbox"
                                    {...register('add_queue')}
                                    className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                    id="custom_switch_checkbox1"
                                />
                                <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                            </label>
                        </div>

                        <div className="mt-2">
                            <label className="inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="peer-checked:text-primary">Include payment link.</span>
                            </label>
                        </div>

                        <div className="flex items-center justify-center gap-4">
                            <h2 className="text-[14px] text-[#888EA8]">Print & Post</h2>

                            <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                    id="custom_switch_checkbox1"
                                    {...register('print_and_post')}
                                />
                                <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                            </label>
                        </div>
                    </div>

                    <div className="mt-7 text-[14px] font-bold">Distribution Workflows</div>

                    <div className="mt-3 flex flex-wrap items-center gap-[14px]">
                        <h2 className="text-[14px] text-primary">Send reminders if an invoice hasn't been paid.</h2>

                        {/* <label class="switch">
                            <input type="checkbox" {...register(reminder_status_field)} />
                            <span class="switch_slider"></span>
                        </label> */}
                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                            <input
                                {...register(reminder_status_field)}
                                type="checkbox"
                                className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                id="custom_switch_checkbox1"
                            />
                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                        </label>

                        <Tippy content="Customer will not receive reminders if the invoice hasn’t been paid." theme="dark">
                            <button type="button" className="">
                                {tooltipinfo}
                            </button>
                        </Tippy>
                    </div>

                    <div className="mt-6 flex items-center gap-2">
                        {configure}

                        <h2 className="text-[14px] font-[500] text-primary">Configure Distribution Workflows</h2>
                    </div>

                    {/* <h2 className="mt-6 text-[14px] font-medium">
                        Customer will not receive reminders if the invoice hasn’t been paid. <span className="text-primary">Configure Workflows</span>
                    </h2>
                    {!reminder_status && (
                        <div className="mt-5 flex w-full flex-wrap items-center gap-6">
                            <div className="flex w-full max-w-[300px] items-center  justify-between">
                                <h2>Email invoice to customer</h2>

                                <div>
                                    <label class="switch">
                                        <input type="checkbox" {...register('email_customer_on_create')} />
                                        <span class="switch_slider"></span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )} */}
                    {/* Conditionally Render Fields */}
                    {reminder_status && (
                        <div className="mt-6 ">
                            <Tab.Group>
                                <div className=" mb-5 sm:mb-0">
                                    <Tab.List className="mt-3 flex w-fit  flex-wrap rounded-[6px] border-white-light bg-gray-100 p-2 dark:border-[#191e3a] dark:bg-transparent">
                                        <div className="flex  flex-wrap items-center gap-3">
                                            <Tab as={Fragment}>
                                                {({ selected }) => (
                                                    <div className="flex-auto text-center !outline-none">
                                                        <button
                                                            type="button"
                                                            className={`${
                                                                selected ? 'bg-primary text-white !outline-none' : 'border bg-white text-[#888EA8] dark:border-none dark:bg-dark'
                                                            } -mb-[1px] block w-fit rounded p-3.5 py-2 before:inline-block hover:bg-primary hover:text-white`}
                                                        >
                                                            One-time payment workflows
                                                        </button>
                                                    </div>
                                                )}
                                            </Tab>
                                            <Tab as={Fragment}>
                                                {({ selected }) => (
                                                    <button
                                                        type="button"
                                                        className={`${
                                                            selected ? 'bg-primary text-white !outline-none' : 'border bg-white text-[#888EA8] dark:border-none dark:bg-dark'
                                                        } -mb-[1px] block  w-fit rounded p-3.5 py-2 before:inline-block hover:bg-primary hover:text-white `}
                                                    >
                                                        Scheduled payment workflows
                                                    </button>
                                                )}
                                            </Tab>
                                        </div>
                                    </Tab.List>
                                </div>

                                {/* Tab Panels must be inside Tab.Group */}
                                <Tab.Panels>
                                    <Tab.Panel>
                                        <div className="active mt-8  pb-8 ">
                                            <h2>Select your default workflow to apply to all new one-time invoices</h2>
                                            <div className="mt-3 w-full max-w-[350px]">
                                                <GlobalDropdown
                                                    label_style={' text-[14px] font-[600]'}
                                                    name={'Payment Method'}
                                                    register={register}
                                                    errors={errors}
                                                    validation={false}
                                                    placeholder={'Whatsapp enhanced'}
                                                    options={workflow}
                                                />
                                            </div>

                                            <h2 className="mt-4 text-[14px] font-semibold">Distribution</h2>

                                            <div className="mt-3 flex flex-wrap items-center gap-8">
                                                <div className="flex w-full max-w-[200px] items-center gap-2 rounded-[6px] border p-2">
                                                    {email}
                                                    {whatsapp}
                                                    <h2 className="text-[14px] ">Email, WhatsApp</h2>
                                                </div>

                                                <div className=" w-fit rounded-[6px] border p-2.5 px-16">Right away</div>
                                            </div>

                                            <h2 className="mt-4 text-[14px] font-semibold">Reminders</h2>

                                            {/* <div className="mt-3 flex flex-wrap items-center gap-8">
                                                <div className="flex w-full max-w-[200px] items-center gap-3 rounded-[6px] border  p-2 ">
                                                    {email}

                                                    <h2 className="text-[14px] ">Email</h2>
                                                </div>

                                                <div className=" w-full max-w-[200px]   rounded-[6px] border p-2.5">5 days before due date</div>
                                            </div> */}

                                            <div className="mt-3 flex flex-wrap items-center gap-3 md:gap-8">
                                                <div className="flex w-full max-w-[200px] items-center gap-3 rounded-[6px] border  p-2 ">
                                                    {email}

                                                    <h2 className="text-[14px] ">Email</h2>
                                                </div>

                                                <div className=" w-full max-w-[200px]   rounded-[6px] border p-2.5">5 days before due date</div>
                                            </div>

                                            <div className="mt-3 flex flex-wrap items-center gap-3 md:gap-8">
                                                <div className="flex w-full max-w-[200px] items-center gap-2 rounded-[6px] border p-2">
                                                    {email}
                                                    {whatsapp}
                                                    <h2 className="text-[14px] ">Email, WhatsApp</h2>
                                                </div>

                                                <div className="  w-full max-w-[200px] rounded-[6px] border p-2.5">One day before due date</div>
                                            </div>

                                            <div className="mt-3 flex flex-wrap items-center gap-3 md:gap-8">
                                                <div className="flex w-full max-w-[200px] items-center gap-2 rounded-[6px] border p-2">
                                                    {whatsapp}
                                                    <h2 className="text-[14px] ">WhatsApp</h2>
                                                </div>

                                                <div className="  w-full max-w-[200px] rounded-[6px] border p-2.5">7 days after due date</div>
                                            </div>

                                            {/* <div className="mt-3 flex flex-wrap items-center gap-8">
                                                <div className="flex w-full max-w-[200px] items-center gap-2 rounded-[6px] border p-2">
                                                    {whatsapp}
                                                    <h2 className="text-[14px] ">WhatsApp</h2>
                                                </div>

                                                <div className="  w-full max-w-[200px] rounded-[6px] border p-2.5">7 days after due date</div>
                                            </div> */}
                                            <div className="">
                                                <h2 className="mt-4 text-[14px] font-semibold">Overdue notice</h2>

                                                <div className="mt-3 flex flex-wrap items-center gap-8">
                                                    <div className="flex w-full max-w-[200px] items-center gap-3 rounded-[6px] border  p-2 ">
                                                        {email}

                                                        <h2 className="text-[14px] ">Email</h2>
                                                    </div>

                                                    <div className=" w-full max-w-[200px]   rounded-[6px] border p-2.5">Every 7 days</div>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="mt-8  pb-10">
                                            <h2>Edit your default settings to apply to all new scheduled invoices</h2>
                                            <div>
                                                <div className=" mt-10 flex w-full max-w-[400px] items-center justify-between">
                                                    <h2 className="text-[14px] font-semibold text-primary">Mandate authorisation email</h2>

                                                    <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            {...register('mandate_email')}
                                                            className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                            id="custom_switch_checkbox1"
                                                        />
                                                        <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                    </label>
                                                </div>

                                                <div className="mt-3 max-w-[650px] ">
                                                    If you do not have an Adfin direct debit mandate established with the customer, we will send a mandate request and chase it up if required.
                                                </div>

                                                <h2 className="mt-6 font-medium">Mandate chase frequency</h2>

                                                <div className="mt-2 w-full max-w-[430px] rounded-[6px] border p-2 text-[#888EA8] ">Every 7 days up to 3 reminders</div>

                                                <div className=" mt-8 flex w-full max-w-[420px] flex-wrap items-center justify-between">
                                                    <h2 className="text-[14px]  font-semibold text-primary">Email the customer when the invoice is raised</h2>

                                                    <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            {...register('email_customer_on_create')}
                                                            className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                            id="custom_switch_checkbox1"
                                                        />
                                                        <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                    </label>
                                                </div>
                                                <div className="mt-3 max-w-[650px] ">
                                                    Send a copy of the invoice to the customer via email when issued. We always attach the invoice PDF to all Adfin invoice emails.
                                                </div>

                                                <div className=" mt-8 flex w-full max-w-[420px] items-center justify-between">
                                                    <h2 className="text-[14px]  font-semibold text-primary">Pre-payment notification email</h2>

                                                    <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            {...register('pre_payment_notification')}
                                                            className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                            id="custom_switch_checkbox1"
                                                        />
                                                        <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                    </label>
                                                </div>
                                                <div className="mt-3 max-w-[650px] ">
                                                    As per direct debit scheme rules, Adfin will notify your customer by email 3 working days before payment is taken from their account. If youu
                                                    schedule an invoice for payment with less than 3 working days until the due date, we will send a prepayment notification immediately and take
                                                    payment 3 working days later.
                                                </div>

                                                {/* <div className=" mt-8 flex w-full max-w-[420px] items-center justify-between">
                                                    <h2 className="text-[18px] font-semibold text-primary">Direct debit retries</h2>
                                                    <label class="switch">
                                                        <input type="checkbox" {...register('direct_debit_retry')} />
                                                        <span class="switch_slider"></span>
                                                    </label>
                                                </div> */}
                                                {/* <div className="mt-3 max-w-[650px] ">
                                                    We retry payments every 7 working days, which is the fastest time possible given scheme rules. We do not charge for retries.
                                                </div>

                                                <h2 className="mt-6">Number of retry attempts</h2>

                                                <div className="mt-2 w-full max-w-[430px] rounded-[6px] border p-2 text-[#888EA8] ">Every 7 days up to 3 reminders</div>

                                                <div className="mt-5 w-full max-w-[430px] rounded-[6px] border  p-2 text-[#888EA8]">The ability to edit workflows directly in Adfin is coming soon</div> */}
                                            </div>
                                        </div>
                                    </Tab.Panel>
                                </Tab.Panels>
                            </Tab.Group>
                        </div>
                    )}
                </div>
            </div>
            {/* <div className="flex justify-end ">
                <Dynamic_btn text={'Submit'} type={'submit'} loading={mutation.isPending} disabled={mutation.isPending} />
            </div> */}
        </form>
    );
}
