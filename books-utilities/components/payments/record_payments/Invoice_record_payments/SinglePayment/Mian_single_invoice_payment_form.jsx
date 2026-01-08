'use client';
import File_upload_input from '@/books-utilities/components/invoices/create_invoice/file_input/File_upload_input';

import { shareIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import current_company_hook from '@/books-utilities/context/current_company_states';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { receivables_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { deposit_methods, pay_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import { add_rc_payments_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { number_validation_not_required } from '@/books-utilities/utils/validations/input_vaildations';
import Global_date_input from '@/components/global/Global_date_input';
import Global_number_input from '@/components/global/Global_number_input';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React, { Suspense, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import DepositAccounts_dropdown from '@/books-utilities/components/chart_of_accounts/child_components/advance/deposit_accounts_dropdown/DepositAccounts_dropdown';
import GlobalRefIdInput from '@/components/global/GlobalRefIdInput';
import { Loader } from '@mantine/core';
import IconX from '@/components/icon/icon-x';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import dynamic from 'next/dynamic';
import Advance_customer_dropdown from '@/books-utilities/components/customers/advance_dropdowns/Advance_customer_dropdown';

// const Advance_customer_dropdown = dynamic(() => import('@/books-utilities/components/customers/advance_dropdowns/Advance_customer_dropdown'), {
//     ssr: false,
// });

const Mian_single_invoice_payment_form = ({ default_ref_id_ssr, invoiceToEditSsr }) => {
    // console.log(invoice.contact)
    const { start_routing } = custom_router_hook();

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const router = useRouter();
    const [selected_file, set_selected_file] = useState([]);

    const [fetchedFiles, setFetchedFiles] = useState([]);
    const [files, setFiles] = useState({
        newFile: [],
        deletedFile: [],
    });

    const { current_company } = current_company_hook();
    const { main_url } = main_url_hook();

    const [invoice, setInvoice] = useState(null);

    useEffect(() => {
        if (!invoice && invoiceToEditSsr) {
            setInvoice(invoiceToEditSsr);
        }
    }, [invoiceToEditSsr]);

    // ///////////////////////////////////////////////////////////////////////////

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            toast.success(data?.msg);
            await revalidate();
            router.refresh();
            const path = `${main_url}${receivables_path}/${invoice?.id}`;
            start_routing(path, 'replace');
        },
    });

    async function onSubmit(data) {
        // console.log(data);
        if (data.amount_recieved > invoice?.invoice_balance) {
            toast.error(`Amount can not be greater than the Invoice remaining balance`);
        }

        // console.log(payment);

        if (!data?.deposit_to?.id || !data?.deposit_to?.account_name) {
            toast.error(`deposit account is required`);
            return;
        }

        const payment = {
            payment_no: data?.payment_no,
            bank_charges: data?.bank_charges,
            customer_id: data?.customer_id,
            amount_recieved: data?.amount_recieved,
            payment_date: data?.payment_date,
            payment_mode: data?.payment_mode,
            deposit_to: data?.deposit_to,
            currency: current_company?.base_currency,
            is_sended: data.is_sended,
            records_payments: [
                {
                    invoice_id: invoice?.id,
                    amount: data?.amount_recieved,
                    currency: current_company?.base_currency,
                },
            ],
        };

        const formData = new FormData();

        // Append each file to the form data
        Array.from(files?.newFile).forEach((file) => {
            formData.append('files', file); // 'files' should match the backend multer field name
        });

        formData.append('payment_data', JSON.stringify(payment));

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${add_rc_payments_api_path}`,
            payload: formData,
        });
    }

    const default_pay_date = () => {
        // if (payment_to_edit_ssr?.payment_date) {
        //     return new Date(payment_to_edit_ssr?.payment_date).toISOString().substr(0, 10);
        // } else {
        return new Date().toISOString().substr(0, 10);
        // }
    };

    const add_deposit_account = (acc, key) => {
        if (acc) {
            setValue('deposit_to', acc);
        }
    };

    const goback = () => {
        start_routing('', 'back');
    };

    return (
        <>
            <div>
                <div className="container ">
                    <div className="panel my-5 flex items-center justify-between p-5">
                        <div>
                            <h1 className="text-xl font-bold">Payment for {invoice?.inv_ID}</h1>
                        </div>

                        <button
                            onClick={() => {
                                goback();
                            }}
                        >
                            <IconX className="text-lg font-bold text-danger" />
                        </button>
                    </div>
                    <div className="mx-auto w-full md:w-[95%]">
                        <form onSubmit={handleSubmit(onSubmit)}>
                            {/* first 2 divs */}
                            <div className="my-[10px] grid grid-cols-1 gap-10 md:grid-cols-2">
                                <div className="w-full">
                                    {/* <button onClick={getinvoices}>get invoices</button> */}
                                    <div className="rounded-md py-2">
                                        {/* {invoice?.contact ? (
                                            <>
                                                <Suspense fallback={<WheelLoaderIcon />}> */}
                                        <Advance_customer_dropdown
                                            label={'Customer Name'}
                                            name={'customer_id'}
                                            register={register}
                                            validation={true}
                                            errors={errors}
                                            placeholder={'Find a customer '}
                                            setValue={setValue}
                                            label_style={'text-black text-[14px] font-[400]'}
                                            options={[]}
                                            defaultValue={invoice?.contact || null}
                                            searching={true}
                                            hide_add_buttons={true}
                                            hide_details={true}
                                            disabled={true}
                                        />
                                        {/* </Suspense>
                                            </>
                                        ) : null} */}
                                    </div>
                                </div>
                                <div className="m-2 w-full rounded-md border bg-white px-7 py-7 shadow-md dark:bg-dark ">
                                    <div className="mb-5 flex items-center gap-3 ">
                                        <span className="flex items-center gap-3">
                                            Get paid faster!
                                            {shareIcon}
                                        </span>
                                        <img src="/images/payments.png" className="w-[200px] " alt="" />
                                    </div>
                                    <div className="grid grid-cols-3 gap-5">
                                        <div>
                                            <div className="mb-1 flex items-center justify-between">
                                                <label className={'text-[13px] font-[400] text-[#3f3f3f] dark:text-white'}>Amount Received * {invoice?.base_currency || ''}</label>
                                            </div>

                                            <Global_number_input
                                                name={'amount_recieved'}
                                                setValue={setValue}
                                                register={register}
                                                validation={number_validation_not_required}
                                                errors={errors}
                                                defaultValue={invoice?.invoice_balance || 0}
                                                placeholder={'0'}
                                                step={'0.001'}
                                            />
                                        </div>

                                        <div>
                                            <GlobalDropdown
                                                label={'Payment Mode'}
                                                name={'payment_mode'}
                                                register={register}
                                                errors={errors}
                                                validation={true}
                                                placeholder={'Cash'}
                                                setValue={setValue}
                                                options={pay_methods}
                                                defaultValue={''}
                                                // searching={true}
                                            />
                                        </div>

                                        <div>
                                            <Global_date_input
                                                errors={errors}
                                                label={`Payment Date`}
                                                name={'payment_date'}
                                                defaultValue={default_pay_date()}
                                                register={register}
                                                validation={true}
                                                type={'date'}
                                            />
                                        </div>
                                        <div>
                                            <Global_number_input
                                                label={'Bank Charges (if any)'}
                                                name={'bank_charges'}
                                                register={register}
                                                validation={number_validation_not_required}
                                                errors={errors}
                                                placeholder={'bank charges'}
                                                step={'0.001'}
                                                defaultValue={0}
                                            />
                                        </div>
                                        <div>
                                            <GlobalRefIdInput
                                                label={'Payment #'}
                                                name={'payment_no'}
                                                defaultValue={watch('payment_no') || default_ref_id_ssr}
                                                register={register}
                                                watch={watch}
                                                setValue={setValue}
                                                validation={true}
                                                errors={errors}
                                                placeholder={'PR-XXXX'}
                                                ref_id={true}
                                                disabled={true}
                                            />
                                        </div>
                                        <div>
                                            <GlobalTextInput
                                                label={'Payment Reference'}
                                                name={'reference'}
                                                setValue={setValue}
                                                //   defaultValue={inv_count}
                                                register={register}
                                                validation={false}
                                                errors={errors}
                                                placeholder={'XXXX'}
                                            />
                                        </div>
                                        <div>
                                            {/* <GlobalDropdown
                                                label={'Deposit to'}
                                                name={'deposit_to'}
                                                register={register}
                                                errors={errors}
                                                validation={true}
                                                placeholder={'Cash'}
                                                setValue={setValue}
                                                options={deposit_methods}
                                                defaultValue={''}
                                                // searching={true}
                                            /> */}
                                            <div className="flex flex-col">
                                                <label className="text-[14px] font-[600] text-black dark:text-white">Deposit to</label>
                                                <DepositAccounts_dropdown onAccountSelect={(account) => add_deposit_account(account, 'deposit_account')} default_account={null} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* first 2 divs */}

                            {/* list invoices start */}

                            {/* list invoices end */}

                            <div className="mb-10  flex min-h-[500px] justify-between">
                                <div className="w-full md:w-[80%]">
                                    {/* <Upload_record_payments /> */}
                                    <div className="mt-0 flex flex-col items-start md:mt-20">
                                        <div className="mb-5 w-full md:w-[80%]">
                                            <File_upload_input set_selected_file={set_selected_file} selected_file={selected_file} />
                                        </div>

                                        <p className="mb-5 text-sm text-slate-500 dark:text-white">You can upload a maximum of 10 files, 10MB each</p>

                                        <div className="mb-4 flex items-center gap-2">
                                            <label className="inline-flex">
                                                <input type="checkbox" className="peer form-checkbox" {...register('is_sended')} />
                                                <span className="peer-checked:text-primary">Email a ‘’Thankyou’’ note for this payment</span>
                                            </label>
                                        </div>

                                        {/* <div className="mb-4 flex w-fit items-center gap-2 rounded-lg bg-slate-200 px-2 py-1">
                                            <input type="checkbox" checked className="rounded-2xl bg-blue p-1" />
                                            <label htmlFor="" className="block text-sm font-semibold text-blue">
                                                rajoka@live.com
                                            </label>
                                        </div> */}

                                        <div className="mt-10 w-full md:w-[60%]">
                                            <Global_textarea_input
                                                errors={errors}
                                                label={'Note'}
                                                label_style={'text-black text-[14px] font-[400]'}
                                                name={'description'}
                                                rows={'8'}
                                                cols={'30'}
                                                placeholder={'Internal Note'}
                                                register={register}
                                                validation={false}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className=" sticky bottom-0 py-2 bg-[#F1F2F3] dark:bg-dark">
                                <div className="container mx-auto flex items-center justify-between px-5 py-3">
                                    <div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                goback();
                                            }}
                                            className="rounded-md border border-[#E7515A] bg-[#E7515A] px-3 py-2 font-helvatica text-[14px] text-white"
                                        >
                                            Discard
                                        </button>
                                    </div>

                                    <div>
                                        <Dynamic_btn type={'submit'} text={'Record Payment'} loading={mutation.isPending} disabled={mutation.isPending} />
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Mian_single_invoice_payment_form;
