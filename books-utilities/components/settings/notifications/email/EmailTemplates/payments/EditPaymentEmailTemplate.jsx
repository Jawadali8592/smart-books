'use client';
import IconX from '@/components/icon/icon-x';
import PopUp from '@/components/PopUp';
import JoditEditor from 'jodit-react';
import React, { useEffect, useState } from 'react';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useSelector } from 'react-redux';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import IconInfoCircle from '@/components/icon/icon-info-circle';
import IconSearch from '@/components/icon/icon-search';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { toast } from 'sonner';
import custom_router_hook from '@/books-utilities/context/custom_router';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { email_notification_page_path } from '@/books-utilities/links/ALL_links';
import { create_email_template_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import EmailPlaceholders from '../invoice/EmailPlaceholders';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';


const EditPaymentEmailTemplate = ({ existingTemplate }) => {
    const router = useRouter();
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const [modal, setModal] = useState(false);
    const [template, setTemplate] = useState(() => existingTemplate || '');
    const [isOpen, setIsOpen] = useState(false);
    var joditEditor;
    const config = {
        readonly: false, // set to true to disable editing
        placeholder: 'Start typing...', // default placeholder for the editor
    };

    const insertPlaceholder = (placeholder) => {
        try {
            joditEditor.selection.insertHTML(`{{${placeholder}}}`);
        } catch (error) {
            console.log(error.message);
        }
    };

    const { start_routing } = custom_router_hook();
    const { main_url } = main_url_hook();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            const path = `${main_url}${email_notification_page_path}`;
            start_routing(path, 'replace');
        },
    });

    const save = async () => {
        let obj = { template: template, type: 'payment' };
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_email_template_api_path}`,
            payload: obj,
        });
    };

    const goback = () => {
        const path = `${main_url}${email_notification_page_path}`;
        start_routing(path, 'replace');
    };

    return (
        <>
            <div className=" p-6">
                <div className="flex flex-wrap items-center justify-center gap-4 rounded-md bg-white  p-4 px-6 py-6 shadow-cardbox dark:border-[#191e3a] dark:bg-black md:justify-between">
                    <h1 className="text-[18px] font-bold">Edit Payment Email Template</h1>
                </div>
                <div className="my-5 flex justify-end">
                    <div className="dropdown relative">
                        <button
                            className="btn btn-primary flex gap-2"
                            onClick={() => {
                                setIsOpen(!isOpen);
                            }}
                        >
                            <span>Add Placeholders</span>
                            <span>
                                <IconCaretDown />
                            </span>
                        </button>

                        {isOpen && (
                            <>
                                <EmailPlaceholders
                                    type={'payment'}
                                    isOpen={isOpen}
                                    setIsOpen={setIsOpen}
                                    onSelect={(key) => {
                                        insertPlaceholder(key);
                                    }}
                                />
                            </>
                        )}
                    </div>
                </div>

                <div className="h-[600px] overflow-scroll">
                    <JoditEditor
                        className=""
                        ref={(editor) => (joditEditor = editor)}
                        value={existingTemplate || ''}
                        config={config}
                        tabIndex={1} // tabIndex of textarea
                        onChange={(newContent) => {
                            setTemplate(newContent);
                        }}
                    />
                </div>
                <div className="mx-auto my-5 flex w-[80%] justify-between">
                    <button className="btn btn-danger" onClick={() => goback()}>
                        {' '}
                        Cancel
                    </button>
                    <Dynamic_btn
                        loading={mutation.isPending}
                        disabled={mutation.isPending}
                        text={'Save'}
                        onClick={() => {
                            save();
                        }}
                    />
                </div>
            </div>
        </>
    );
};

export default EditPaymentEmailTemplate;
