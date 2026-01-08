'use client';
import React, { useEffect, useState } from 'react';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import ClientSelectDropDown from '../../elements/ClientSelectDropDown';
import ClientGlobalInput from '../../elements/ClientGlobalInput';
import ReactPhoneInput from '@/components/global/ReactPhoneInput';
import { GetClientsFromConsole } from '../../utils/clients/GetClientsFromConsole';
import get_currency from '@/books-utilities/utils/actions/get_currencies';
import Global_number_input from '@/components/global/Global_number_input';
import { number_validation_not_required } from '@/books-utilities/utils/validations/input_vaildations';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import { useMutation } from '@tanstack/react-query';
import { opening_balance_api_path, update_contact_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { toast } from 'sonner';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import PopEmptyFeilds from '@/books-utilities/components/global/PopEmptyFeilds';

import Currency_dropdown_rhf from '@/books-utilities/components/global/Currency_dropdown_rhf';
import axios from 'axios';
import { put_api_template_fn } from '@/books-utilities/utils/All_apis/put_apis/put_api_template';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalDropdown_advance from '@/components/global/GlobalDropdown_advance';
import { vat_treatments } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import AdvancePaymentTermsDropdown from '@/books-utilities/components/custom_dropdowns/paymentTermsDropdown/AdvancepaymentTermsDropdown';

export const ConatactsType = [
    { value: 'Customer', label: 'Customer' },
    { value: 'Supplier', label: 'Supplier' },
    { value: 'General', label: 'General' },
    { value: 'Employee', label: 'Employee' },
    { value: 'Client', label: 'Client' },
];

export default function PayementAndBankDetails({ customerPayload, org_id, disablemode, setIsPopupOpen }) {
    if (!customerPayload) {
        return null;
    }

    let className = disablemode ? 'border-none py-2 flex justify-between items-center' : '';
    // const defaultValuesObj = {
    //     opening_balance: customerPayload?.opening_balance,
    //     currency: customerPayload?.currency,
    //     // payment_term: customerPayload?.payment_term,
    // };
    const [render, setRender] = useState(false);
    // Initialize react-hook-form
    const {
        register,
        watch,
        setValue,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm();

    // useEffect(() => {
    //     setRender(!render);
    // }, [setValue , watch]);

    const toggleTabs = (name) => {
        setNavTabs(name);
    };

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => put_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            toast.success(data?.payload?.message || data?.payload?.msg);
            setIsPopupOpen(false);
        },
    });

    const onSubmit = (data) => {
        // console.log(data);
        if (disablemode) {
            return;
        }
        const finalPayload = PopEmptyFeilds(data);
        // mutation.mutate(finalPayload);

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${update_contact_api_path}/${customerPayload?.id}`,
            payload: finalPayload,
        });
    };
    // console.log(watch('payment_term'));

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)} className="p-[24px]">
                <h2 className="text-[18px] font-[700] text-[#0E1726]">Payment Details</h2>
                {customerPayload ? (
                    <>
                        <div className="py-5">
                            <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
                                <div className="my-2 ">
                                    <Global_number_input
                                        label={'Opening balance'}
                                        className={className}
                                        label_style={'text-[14px] dark:text-dark-light'}
                                        name={'opening_balance'}
                                        register={register}
                                        defaultValue={customerPayload?.opening_balance}
                                        validation={number_validation_not_required}
                                        errors={errors}
                                        setValue={setValue}
                                        disabled={disablemode}
                                        placeholder={'Opening balance'}
                                    />
                                </div>
                                <div className="my-2 ">
                                    <AdvancePaymentTermsDropdown
                                        label={'Payment Term'}
                                        className={className}
                                        label_style={'text-[14px] dark:text-dark-light'}
                                        name="payment_term"
                                        setValue={setValue}
                                        disabled={disablemode}
                                        watch={watch}
                                        register={register}
                                        placeholder={'select terms'}
                                        fieldstoshow={'name'}
                                        defaultValue={customerPayload?.payment_term}
                                        validation={true}
                                        errors={errors}
                                        hideCustom={true}
                                    />
                                </div>
                                <div className="my-2 ">
                                    <label className="text-[14px] dark:text-dark-light">Currency</label>

                                    <Currency_dropdown_rhf
                                        searching={true}
                                        className={className}
                                        register={register}
                                        defaultValue={customerPayload?.currency}
                                        name="currency"
                                        disabled={disablemode}
                                        validation={true}
                                        errors={errors}
                                        setValue={setValue}
                                        watch={watch}
                                        input={true}
                                    />
                                </div>
                                <div className="my-2 ">
                                    <Global_number_input
                                    label={'Credit Limit'}
                                        searching={true}
                                        className={className}
                                        register={register}
                                        defaultValue={customerPayload?.creditLimit}
                                        name="creditLimit"
                                        disabled={disablemode}
                                        validation={false}
                                        errors={errors}
                                        setValue={setValue}
                                        watch={watch}
                                        input={true}
                                    />
                                </div>
                            </div>
                        </div>

                        <h3 className="mb-3 mt-8 px-2 text-lg font-semibold dark:text-dark-light">Tax Details</h3>

                        <div className="py-5">
                            <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
                                <div className="my-2 ">
                                    <GlobalDropdown
                                        label={'Tax Status *'}
                                        name="tax_status"
                                        className={className}
                                        register={register}
                                        watch={watch}
                                        setValue={setValue}
                                        validation={true}
                                        errors={errors}
                                        options={['Taxable', 'Exempt', 'Reverse charge']}
                                        defaultValue={customerPayload?.tax_status || ''}
                                        placeholder="Select a tax status"
                                        disabled={disablemode}
                                    />
                                </div>
                                <div className="my-2 ">
                                    <GlobalDropdown_advance
                                        label={'Tax Treatment *'}
                                        name={'tax_treatment'}
                                        register={register}
                                        className={className}
                                        validation={true}
                                        errors={errors}
                                        placeholder={'Select vat treatment'}
                                        setValue={setValue}
                                        options={vat_treatments}
                                        defaultValue={customerPayload?.tax_treatment || ''}
                                        searching={true}
                                        disabled={disablemode}
                                    />
                                </div>
                                <div className="my-2 ">
                                    <GlobalTextInput
                                        name="tax_id"
                                        label={'Tax Registration #'}
                                        className={className}
                                        disabled={disablemode}
                                        register={register}
                                        errors={errors}
                                        defaultValue={customerPayload?.tax_id || ''}
                                        placeholder="Enter Tax ID"
                                    />
                                </div>
                            </div>
                        </div>
                    </>
                ) : null}

                <div className=" flex justify-end  mt-20 text-right">
                    {!disablemode && (
                        <>
                            <Dynamic_btn type={'submit'} loading={mutation.isPending} disabled={mutation.isPending} text={'Save'} />
                        </>
                    )}
                </div>
            </form>
        </>
    );
}
