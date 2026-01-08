'use client';
import React, { Fragment, useEffect, useState, useMemo, useRef } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { Dialog, Transition } from '@headlessui/react';
import IconMail from '@/components/icon/icon-mail';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Dropdown2 from '@/components/dropdown2';
import IconSettings from '@/components/icon/icon-settings';
import IconSearch from '@/components/icon/icon-search';
import ReactQuill from 'react-quill';
import JoditEditor from 'jodit-react';
import { Invoice_email_template_for_customer } from '@/books-utilities/JSON/EmailTemplates/InvoiceEmailTemplateForCustomer';
import IconX from '@/components/icon/icon-x';
import { useMutation } from '@tanstack/react-query';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { invoice_email_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { receivables_path } from '@/books-utilities/links/ALL_links';
import custom_router_hook from '@/books-utilities/context/custom_router';
import ClickAwayListener from 'react-click-away-listener';
import Add_new_customer_btn from '../../Link/Add_new_customer_btn';
import { white_plus_svg } from '../../SVGS/AllSvgs';
import { add_new_contact_key, add_new_customer_key, add_new_supplier_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import Fetch_customers_dropdowns from '@/books-utilities/components/customers/advance_dropdowns/Fetch_customers_dropdowns';
import IconPlus from '@/components/icon/icon-plus';
import IconPlusCircle from '@/components/icon/icon-plus-circle';
import Mustache from 'mustache';
import Dynamic_btn from '../../Dynamic_btn';
import AddEmailsInForm from '@/books-utilities/components/payments/record_payments/email/childComponents/AddEmailsInForm';

export const emailOptions = [
    {
        name: 'Templates',
        dropdown: false,
    },
    {
        name: 'Sequences',
        dropdown: false,
    },
    {
        name: 'Documents',
        dropdown: false,
    },
    {
        name: 'Meetings',
        dropdown: true,
    },
    {
        name: 'Quotes',
        dropdown: true,
    },
];

export const dateMethodeOptions = ['Today', 'Tomorrow', 'In 2 business days', 'In 3 business days', 'In 1 week', 'Custom Date'];
export const associationsOptions = [
    {
        name: 'Selected',
        amount: '2',
    },
    {
        name: 'Carts',
        amount: '0',
    },
    {
        name: 'Companies',
        amount: '0',
    },
    {
        name: 'Contacts',
        amount: '1',
    },
    {
        name: 'Deals',
        amount: '1',
    },
    {
        name: 'Leads',
        amount: '0',
    },
    {
        name: 'Orders',
        amount: '0',
    },
    {
        name: 'Tickets',
        amount: '0',
    },
];

export default function SendEmailsToCustomers({ DataforEmail }) {
    var joditEditor;
    const config = {
        readonly: false, // set to true to disable editing
        placeholder: 'Start typing...', // default placeholder for the editor
    };
    const { main_url } = main_url_hook();
    const { start_routing } = custom_router_hook();
    const [isOpen, setIsOpen] = useState(false);

    let { fromData, sendToData, orgData, subject, invoice_data, email_description } = DataforEmail;

    // const [IsOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const [ShowModalOfSaving, setShowModalOfSaving] = useState(false);

    const defaultValuesObj = {
        from_emails: [{ name: fromData?.firstname || '', email: fromData?.email || '', id: fromData?.id }],
        send_to_emails: [{ name: sendToData?.name || '', email: sendToData?.email || '', id: sendToData?.id }],
        subject: subject || '',
        email_description: email_description || '',
    };

    // Initialize react-hook-form
    const {
        register,
        watch,
        setValue,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: defaultValuesObj,
    });
    // FieldArray for dynamic "From Emails"
    const {
        fields: fromEmails,
        append: appendFromEmail,
        remove: removeFromEmail,
    } = useFieldArray({
        control,
        name: 'from_emails',
    });

    // FieldArray for dynamic "Send To Emails"
    const {
        fields: sendToEmails,
        append: appendSendToEmail,
        remove: removeSendToEmail,
    } = useFieldArray({
        control,
        name: 'send_to_emails',
    });
    const {
        fields: CCEmails,
        append: appendCCEmail,
        remove: removeCCEmail,
    } = useFieldArray({
        control,
        name: 'cc_emails',
    });

    const {
        fields: BCCEmails,
        append: appendBCCEmail,
        remove: removeBCCEmail,
    } = useFieldArray({
        control,
        name: 'bcc_emails',
    });

    const [isCC, setIsCC] = useState(false);
    const [isBCC, setIsBCC] = useState(false);
    const [methode, setMethode] = useState('To-do');
    const [dateMethode, setDateMethode] = useState('In 3 business days');
    const [date1, setDate1] = useState('2022-07-05');
    const [emailtemplate, setEmailtemplate] = useState('');

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            if (data?.msg) {
                const path = `${main_url}${receivables_path}/${invoice_data?.id}`;
                start_routing(path, 'replace');
                toast.success(`${data?.msg}`);
            }
        },
    });

    const onSubmit = async (data) => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${invoice_email_api_path}${invoice_data?.id}`,
            payload: data,
        });
    };

    const dropdown_click_away_listener = (e) => {
        if (e.target.id == 'toggle_id') {
            return;
        }
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const addToEmails = (obj) => {
        appendSendToEmail({ name: obj?.name, email: obj?.email, id: obj?.id });
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const addToCCEmails = (obj) => {
        appendCCEmail({ name: obj?.name, email: obj?.email, id: obj?.id });
        if (isOpen) {
            setIsOpen(false);
        }
    };
    const addToBCCEmails = (obj) => {
        appendBCCEmail({ name: obj?.name, email: obj?.email, id: obj?.id });
        if (isOpen) {
            setIsOpen(false);
        }
    };

    // Function to insert a placeholder
    const insertPlaceholder = (placeholder) => {
        try {
            joditEditor.selection.insertHTML(`{{${placeholder}}}`);
        } catch (error) {
            console.log(error.message);
        }
    };

    const discardFn = () => {
        let path = main_url + receivables_path + `/${invoice_data?.id}`;
        start_routing(path, 'push');
    };

    return (
        <>
            <div className="panel my-3">
                <div className="flex justify-between">
                    <h1 className="text-xl font-bold">Email To {sendToData?.name || ''}</h1>
                    <button
                        onClick={() => {
                            discardFn();
                        }}
                    >
                        <IconX className="text-danger" />
                    </button>
                </div>
            </div>
            <div className="my-5 rounded-md border bg-white pt-5 dark:bg-black">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className=" px-5">
                        <div className="flex w-full flex-col gap-[14px] text-start">
                            <div className="flex items-center gap-4 border-b p-2">
                                <label htmlFor="from" className={`mb-0`}>
                                    From
                                </label>

                                <div>
                                    {fromEmails.map((field, index) => (
                                        <Dropdown2
                                            key={index}
                                            placement={'bottom'}
                                            button={
                                                <button type="button" className="flex items-center gap-2 rounded-md border p-2">
                                                    <p>
                                                        {field?.name || ''} <span className="text-white-dark">{field?.email || ''}</span>
                                                    </p>
                                                    {/* <IconCaretDown /> */}
                                                </button>
                                            }
                                        ></Dropdown2>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center justify-between gap-4 border-b p-2">
                                <div className="flex w-full items-center gap-4">
                                    <label htmlFor="to" className={`mb-0`}>
                                        To
                                    </label>

                                    {/* map to emails here  */}
                                    <div className="flex w-full">
                                        {sendToEmails?.map((field, index) => (
                                            <button type="button" className="flex items-center gap-2 rounded-md border p-2">
                                                <p className="flex gap-1">
                                                    <span className="whitespace-nowrap"> {field?.name || ''} </span> <span className="text-white-dark">{field?.email || ''}</span>
                                                </p>
                                                <span className="" onClick={() => removeSendToEmail(index)}>
                                                    <IconX className="h-6 w-6 text-danger" />
                                                </span>
                                            </button>
                                        ))}
                                        <div className="relative w-full ">
                                            <div
                                                className="my-auto flex h-full w-full cursor-pointer items-center p-1"
                                                id="toggle_id"
                                                onClick={() => {
                                                    setIsOpen(!isOpen);
                                                }}
                                            >
                                                <IconPlusCircle className="my-auto h-6 w-6" />
                                            </div>

                                            {isOpen && (
                                                <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                                                    <div className="absolute  z-10 mt-1 w-full rounded-md border bg-white p-[10px] py-1 shadow-lg dark:bg-black">
                                                        <Fetch_customers_dropdowns
                                                            setIsOpen={setIsOpen}
                                                            on_select={(obj) => {
                                                                addToEmails(obj);
                                                            }}
                                                            contact_type={'customer'}
                                                        />
                                                        <Add_new_customer_btn
                                                            btnstyle={'flex mx-auto w-[95%] justify-center p-2 mx-2 my-[10px] rounded-md items-center'}
                                                            text_style={'text-[14px] md:text-[16px] font-helvatica text-info'}
                                                            text={'Add New Customer'}
                                                            icon={<IconPlus className="h-5 w-5 text-info" />}
                                                            keycode={add_new_customer_key}
                                                        />
                                                    </div>
                                                </ClickAwayListener>
                                            )}
                                        </div>
                                    </div>

                                    {/* map to emails here  */}
                                </div>

                                <div className="flex items-center gap-4">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsCC(!isCC);
                                        }}
                                        className={`${isCC ? 'text-primary' : 'text-white-dark hover:text-primary'}`}
                                    >
                                        CC
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsBCC(!isBCC);
                                        }}
                                        className={`${isBCC ? 'text-primary' : 'text-white-dark hover:text-primary'}`}
                                    >
                                        BCC
                                    </button>
                                </div>
                            </div>
                            {(isCC || isBCC) && (
                                <div className="border-b">
                                    {isCC && (
                                        <div className="flex items-center gap-4 p-2">
                                            <label htmlFor="cc" className="mb-0 w-14">
                                                CC
                                            </label>
                                            <div className="flex w-full">
                                                {CCEmails?.map((field, index) => (
                                                    <button type="button" className="flex items-center gap-2 rounded-md border p-2">
                                                        <p className="flex gap-1">
                                                            <span className="whitespace-nowrap">{field?.name || ''}</span> <span className="text-white-dark">{field?.email || ''}</span>
                                                        </p>
                                                        <span className="" onClick={() => removeCCEmail(index)}>
                                                            <IconX className="h-6 w-6 text-danger" />
                                                        </span>
                                                    </button>
                                                ))}
                                                <AddEmailsInForm
                                                    on_select={(obj) => {
                                                        addToCCEmails(obj);
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {isBCC && (
                                        <div className="flex items-center gap-4  p-2">
                                            <label htmlFor="bcc" className="mb-0 w-14">
                                                BCC
                                            </label>
                                            <div className="flex w-full">
                                                {BCCEmails?.map((field, index) => (
                                                    <button type="button" className="flex items-center gap-2 rounded-md border p-2">
                                                        <p className="flex gap-1">
                                                            <span className="whitespace-nowrap">{field?.name || ''}</span> <span className="text-white-dark">{field?.email || ''}</span>
                                                        </p>
                                                        <span className="" onClick={() => removeBCCEmail(index)}>
                                                            <IconX className="h-6 w-6 text-danger" />
                                                        </span>
                                                    </button>
                                                ))}
                                                <AddEmailsInForm
                                                    on_select={(obj) => {
                                                        addToBCCEmails(obj);
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="flex items-center gap-4 border-b p-2">
                                <label htmlFor="subject" className={`mb-0`}>
                                    Subject
                                </label>
                                <input type="text" className="w-full outline-none" {...register('subject', { required: 'Subject is required' })} />
                            </div>
                            {errors.mail?.subject && <span className="text-sm text-red-500">{errors.mail.subject.message}</span>}

                            <div className="h-[600px] overflow-scroll">
                                <JoditEditor
                                    className=""
                                    ref={(editor) => (joditEditor = editor)}
                                    value={watch('email_description') || ''}
                                    config={config}
                                    tabIndex={1} // tabIndex of textarea
                                    onChange={(newContent) => {
                                        setValue('email_description', newContent);
                                    }}
                                />
                            </div>

                            {errors.mail?.description && <span className="text-sm text-red-500">Proposal description is required</span>}
                        </div>
                        <div className="flex items-center justify-between gap-4 py-5">
                            <div className="flex items-center gap-3"></div>
                            <div className="flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        discardFn();
                                    }}
                                    className="btn btn-outline-primary"
                                >
                                    Discard
                                </button>

                                <div className="inline-flex">
                                    <Dynamic_btn type={'submit'} icon={<IconMail />} loading={mutation.isPending} disabled={mutation.isPending} text={'Send'} />
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}
