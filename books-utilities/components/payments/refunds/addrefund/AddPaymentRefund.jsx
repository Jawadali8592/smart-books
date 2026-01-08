'use client';
import DepositAccounts_dropdown from '@/books-utilities/components/chart_of_accounts/child_components/advance/deposit_accounts_dropdown/DepositAccounts_dropdown';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import GlobalSharedDataState from '@/books-utilities/context/GlobalSharedDataState';
import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { pay_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { get_childpayments_api_path, get_recordpayments_base_api_path, paymentrefunds_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getPaymentsOfSingleInvoice_rq_key, getSinglePayment_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
import Global_date_input from '@/components/global/Global_date_input';
import Global_number_input from '@/components/global/Global_number_input';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import IconX from '@/components/icon/icon-x';
import { Loader } from '@mantine/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import moment from 'moment';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const AddPaymentRefund = () => {
    const { globalSharedData, setGlobalSharedData } = GlobalSharedDataState();

    // console.log(globalSharedData);

    let { id, amount, invoiceData } = globalSharedData;
    let { depositAccount, payment_no, payment_date, payment_mode, currency } = globalSharedData?.parent_payment;
    let payment_id = id || null;
    let refund_amount = amount || 0;

    const { top_up_modal_key, set_top_up_modal_state } = top_up_modal_hook();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        watch,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const queryClient = useQueryClient();

    // add data /////////////////////////////////////////////////////////////////////////////////////////////////////////

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [getPaymentsOfSingleInvoice_rq_key] });
            await revalidate();
            router.refresh();
            toast.success(`${data?.msg}`);
            onClose();
        },
    });

    const onSubmit = (data) => {
        let apipath = `${process.env.BACKEND_URL}${paymentrefunds_base_api_path}/${payment_id}`;
        mutation.mutate({
            url: apipath,
            payload: data,
        });
    };
    const addrefundaccount = (obj, key) => {
        setValue(key, obj);
    };

    const onClose = () => {
        setGlobalSharedData(null);
        set_top_up_modal_state(null);
    };

    // console.log((payment_date))

    return (
        <>
            <div>
                <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                    <div className="text-lg font-bold">Create Payment Refund</div>
                    <button type="button" onClick={() => onClose()} className="text-white-dark hover:text-dark">
                        <IconX />
                    </button>
                </div>

                <div className="p-5">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid grid-cols-2 items-center gap-x-8 gap-y-2 p-6">
                            <div>
                                <Global_number_input
                                    label={'Payment Amount'}
                                    name={'amount'}
                                    setValue={setValue}
                                    defaultValue={refund_amount}
                                    register={register}
                                    validation={number_validation_required}
                                    disabled={refund_amount ? true : false}
                                    errors={errors}
                                    placeholder={'000'}
                                />
                            </div>

                            <div className="h-fit">
                                <Global_date_input
                                    errors={errors}
                                    setValue={setValue}
                                    label={`Refunded On`}
                                    label_style={'text-[14px] font-[400]'}
                                    name={'date'}
                                    defaultValue={moment(payment_date).format('YYYY-MM-DD')}
                                    register={register}
                                    validation={true}
                                    type={'date'}
                                />
                            </div>

                            <div>
                                <GlobalDropdown
                                    label={'Payment Mode'}
                                    name={'refund_mode'}
                                    register={register}
                                    errors={errors}
                                    validation={true}
                                    placeholder={'Cash'}
                                    setValue={setValue}
                                    options={pay_methods}
                                    defaultValue={payment_mode}
                                    // searching={true}
                                />
                            </div>

                            <div>
                                <GlobalTextInput
                                    label={'Reference#'}
                                    name={'reference_number'}
                                    setValue={setValue}
                                    //   defaultValue={inv_count}
                                    register={register}
                                    validation={false}
                                    errors={errors}
                                    placeholder={'1'}
                                />
                            </div>

                            <div>
                                <label className="text-[14px] font-[600] text-black dark:text-white">From Account</label>
                                <DepositAccounts_dropdown onAccountSelect={(account) => addrefundaccount(account, 'from_account')} default_account={depositAccount} />
                            </div>

                            <div>
                                <Global_textarea_input
                                    errors={errors}
                                    label={'Description'}
                                    label_style={'text-black text-[14px] font-[400]'}
                                    name={'description'}
                                    rows={'1'}
                                    cols={'5'}
                                    placeholder={'Internal Description'}
                                    register={register}
                                    validation={false}
                                />
                            </div>
                        </div>

                        <table className="table-hover rounded-[6px] border">
                            <thead>
                                <tr>
                                    <th>Invoice#</th>
                                    <th>Invoice Date</th>
                                    <th> Refund Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <div className="whitespace-nowrap">{invoiceData?.inv_ID || ''}</div>
                                    </td>
                                    <td>{convert_date(invoiceData?.invoice_date) || ''}</td>
                                    <td>{refund_amount || ''}</td>
                                </tr>
                            </tbody>
                        </table>

                        <h2 className="mt-3 text-[14px] text-gray-500">
                            Note: When Initiating a refund for an invoice payment, the payment will be dissociated from the invoice and the invoice will be in unpaid state.
                        </h2>

                        <div className="mt-4 h-[1px] w-full bg-gray-200"></div>

                        <div className="mt-8 flex items-center justify-between">
                            <button type="button" onClick={() => onClose()} className="btn btn-outline-danger">
                                Discard
                            </button>
                            <Dynamic_btn type={'submit'} text={'Save'} loading={mutation.isPending} disabled={mutation.isPending} className={'btn btn-primary'} />
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default AddPaymentRefund;
