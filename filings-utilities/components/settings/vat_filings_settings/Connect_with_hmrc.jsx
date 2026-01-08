'use client';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import current_company_hook from '@/books-utilities/context/current_company_states';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { connect_with_hmrc_api_path, create_tax_filings_settings_file_to_hmrc_with_books_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_tax_filing_settings_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import GotoHmrc from './GotoHmrc';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { filledTick, NotFilledTick } from '@/books-utilities/components/global/SVGS/AllSvgs';
import IconTickBordered from '@/components/icon/IconTickBordered';

const Connect_with_hmrc = ({ defaultSettings }) => {
    const { current_company } = current_company_hook();
    const orgName = current_company?.name;
    const pathname = usePathname();

    const router = useRouter();
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: {
            userrole: 'admin',
        },
    });

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [rq_get_tax_filing_settings_key] });
            await revalidate();
            router.refresh();
            toast.success(`${data?.msg}`);
        },
    });

    const onSubmit = (data) => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_tax_filings_settings_file_to_hmrc_with_books_api_path}`,
            payload: data,
        });
    };


 
    if (defaultSettings?.hmrcConnected && defaultSettings?.online_filings) {
        return (
            <>
                <div className="py-20">
                    <div className="flex flex-col items-center justify-center gap-3">
                        <IconTickBordered className="h-20 w-20 bg-white text-success" />
                        <p className="text-lg font-semibold">Got it.</p>
                        <p className=" ">You have chosen to use VAT in Smartbooks without making tax digital.</p>
                        <p className="">If you change your mind turn on MTD in SmartBooks and you’ll be able to submit your return directly to HMRC.</p>
                    </div>
                </div>
            </>
        );
    }



    if (defaultSettings?.online_filings && !defaultSettings?.hmrcConnected) {
        return (
            <>
                <GotoHmrc />
            </>
        );
    }



    return (
        <div className="w-full p-5 md:w-[80%]">
            <form onSubmit={handleSubmit(onSubmit)}>
                <h1 className="mb-5 text-[14px] font-semibold">Authorise BryxoBooks at HMRC</h1>
                <p className="mb-4 ">
                    Mark this option if your business trades goods between Northern Ireland and the EU. <br/>Once enabled, EU VAT Registered [NI Protocol] will be listed as a VAT Treatment in contacts and
                    transactions.
                </p>
                <p className="mb-5 ">
                    Select your role. Next, go to HMRC's website, sign in using the credentials associated with the VAT Registration <br/>Number xxxxxxxxxxxxx, and grant authority to SmartBooks to file
                    your VAT returns online using BryxoBooks.
                </p>

                <div>
                    <p>
                        <strong>Select Your Role</strong>
                    </p>

                    <div className="mt-5 max-w-[370px]">
                        <div className="my-2 rounded-md border p-2 ">
                            <label className="mt-1 inline-flex cursor-pointer">
                                <input type="radio" name="default_text_color" {...register('userrole', { required: true })} value={'admin'} className="peer form-radio" defaultChecked />
                                <span className="peer-checked:text-primary">Admin of {orgName || ''} in SmartBooks</span>
                            </label>
                        </div>
                        <div className="rounded-md border p-2">
                            <label className="mt-1 inline-flex cursor-pointer">
                                <input type="radio" name="default_text_color" {...register('userrole', { required: true })} value={'agent'} className="peer form-radio" />
                                <span className="peer-checked:text-primary">Agent {orgName || ''}</span>
                            </label>
                        </div>
                    </div>
                </div>
                <div className="my-7 border-b">
                    <p className="mb-5">
                        <strong className="">Note:</strong>
                    </p>
                    <ul className="list-disc pl-6">
                        <li>
                            <p className="mb-5 ">MTD is not available for the Annual Accounting scheme yet. So you cannot file your annual returns to <br/>HMRC through BryxoBooks.</p>
                        </li>
                        <li>
                            <p className="mb-5 ">The due dates and the frequency of your VAT returns and payments will not be changed.</p>
                        </li>
                    </ul>
                </div>

                <div>
                    <div>
                        <label className="inline-flex">
                            <input type="checkbox" className="peer form-checkbox" {...register('accepted_condition_one', { required: true })} />
                            <span className="mx-2 peer-checked:text-primary">
                                Mark this option if your business trades goods between Northern Ireland and the EU. Once enabled, EU VAT Registered [NI Protocol] will be listed as a VAT Treatment in
                                contacts and transactions.
                            </span>
                        </label>
                        {errors.accepted_condition_one && <p className="text-sm text-danger">Please Accept Conditions.</p>}
                    </div>
                    <div className='mt-3'>
                        <label className="inline-flex">
                            <input type="checkbox" className="peer form-checkbox" {...register('accepted_condition_two', { required: true })} />
                            <span className="mx-2 peer-checked:text-primary">I understand that SmartBooks will send data to HMRC for security purposes as per the Terms & Conditions.</span>
                        </label>
                        {errors.accepted_condition_two && <p className="text-sm text-danger">Please Accept Conditions.</p>}
                    </div>
                </div>

                <div className="mt-10 flex  gap-2">
                    {/* <button className="btn btn-outline-primary "> Save</button> */}
                    <Dynamic_btn type={'Submit'} text={'Save'} loading={mutation.isPending} disabled={mutation.isPending} className="btn btn-outline-primary " />
                    {/* <button className="btn btn-primary">Authorize SmartBooks at HMRC</button> */}
                </div>
            </form>
        </div>
    );
};

export default Connect_with_hmrc;
