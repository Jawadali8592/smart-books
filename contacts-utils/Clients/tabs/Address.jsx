'use client';
import React, { useEffect, useState } from 'react';
import ClientGlobalInput from '../elements/ClientGlobalInput';
import ReactPhoneInput from '@/components/global/ReactPhoneInput';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import ClientSelectDropDown from '../elements/ClientSelectDropDown';
import get_currency from '@/books-utilities/utils/actions/get_currencies';
import { GetClientsFromConsole } from '../utils/clients/GetClientsFromConsole';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { update_contact_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import axios from 'axios';
import { useMutation } from '@tanstack/react-query';
import PopEmptyFeilds from '@/books-utilities/components/global/PopEmptyFeilds';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { toast } from 'sonner';

export const ConatactsType = [
    { value: 'Customer', label: 'Customer' },
    { value: 'Supplier', label: 'Supplier' },
    { value: 'General', label: 'General' },
    { value: 'Employee', label: 'Employee' },
    { value: 'Client', label: 'Client' },
];

export default function Address({ setIsPopupOpen, customerPayload }) {
    const [Currencies, setCurrencies] = useState([]);
    const [navTabs, setNavTabs] = useState('invoiceAddress');

    const {
        control,
        handleSubmit,
        setValue,
        reset,
        register,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: {
            street_1: '',
            street_1: '',
            billing_city: '',
            phone: '',
            billing_post_code: '',
            email: '',
        },
    });

    useEffect(() => {
        if (customerPayload) {
            reset({
                street_1: customerPayload?.street_1,
                street_2: customerPayload?.street_2,
                billing_city: customerPayload?.billing_city,
                phone: customerPayload?.phone,
                county: customerPayload?.county,
                billing_post_code: customerPayload?.billing_post_code || customerPayload?.shipping_post_code,
                email: customerPayload?.email,
            });
        }
    }, [customerPayload, reset]);

    const toggleTabs = (name) => {
        setNavTabs(name);
    };

    const updateContacts = async (data) => {
        try {
            const fullUrl = `${process.env.BACKEND_URL}${update_contact_api_path}/${customerPayload?.id}`;
            const response = await axios.put(fullUrl, data);

            if (response?.data?.success && response?.data?.message) {
                toast.success(response?.data?.message);
                await revalidate();
                setIsPopupOpen(false);
            }
        } catch (error) {
            if (error?.response?.data?.msg) {
                toast.error(error?.response?.data?.msg);
            }
        }
    };

    const mutation = useMutation({
        mutationFn: updateContacts,
        onSuccess: async (data) => {
            console.log('Files successfully uploaded:', data);
        },
        onError: (error) => {
            console.error('Error uploading files:', error);
        },
    });

    const onSubmit = (data) => {
        const finalPayload = PopEmptyFeilds(data);
        mutation.mutate(finalPayload);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="p-[24px]">
            <h2 className="text-[18px] font-[700] text-[#0E1726]">Address</h2>

            <div>
                <ul className="mb-5 overflow-y-auto whitespace-nowrap border-b border-[#ebedf2] font-semibold dark:border-[#191e3a] sm:flex">
                    <li className="inline-block">
                        <button
                            onClick={() => toggleTabs('invoiceAddress')}
                            className={`flex gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${navTabs === 'invoiceAddress' ? '!border-primary text-primary' : ''}`}
                        >
                            Invoice Address
                        </button>
                    </li>
                    <li className="inline-block">
                        <button
                            disabled
                            onClick={() => toggleTabs('deliveryAddress')}
                            className={`flex cursor-not-allowed gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                                navTabs === 'deliveryAddress' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            Delivery Address
                        </button>
                    </li>
                    <li className="inline-block">
                        <button
                            disabled
                            onClick={() => toggleTabs('follow-upAddress')}
                            className={`flex cursor-not-allowed gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                                navTabs === 'follow-upAddress' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            Follow-up Address
                        </button>
                    </li>
                    <li className="inline-block">
                        <button
                            disabled
                            onClick={() => toggleTabs('danger-zone')}
                            className={`flex cursor-not-allowed gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                                navTabs === 'danger-zone' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            Danger Zone
                        </button>
                    </li>
                </ul>
            </div>

            {/* <div className="mt-[25px] grid max-w-[1172px] gap-[24px] lg:grid-cols-4">
                    <ClientSelectDropDown
                        control={control}
                        label={'Attention'}
                        placeholder={'Naeem Sajjad'}
                        name={'attention'}
                        options={[
                            { label: 'Naeem Sajjad', value: 'naeemSajjad' },
                            { label: 'Mian Husnain', value: 'mianHusnain' },
                        ]}
                    />
                </div> */}

            <div className="mt-[25px] grid max-w-[1172px] gap-[24px] lg:grid-cols-4">
                <div className="w-full ">
                    <GlobalTextInput setValue={setValue} label={'Street 1'} errors={errors} name={'street_1'} register={register} />
                </div>
                <div className="w-full ">
                    <GlobalTextInput setValue={setValue} label={'Street 2'} errors={errors} name={'street_2'} register={register} />
                </div>
            </div>

            <div className="mt-[25px]">
                <div className="mt-[25px] grid max-w-[1172px] gap-[24px] lg:grid-cols-4">
                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} label={'City'} errors={errors} name={'billing_city'} register={register} />
                    </div>
                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} label={'State / County'} errors={errors} name={'county'} register={register} />
                    </div>
                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} label={'Post Code'} errors={errors} name={'billing_post_code'} register={register} />
                    </div>
                </div>
            </div>

            <div className="mt-[25px]">
                <div className="mt-[25px] grid max-w-[1172px] grid-cols-4 gap-[24px]">
                    <div className="w-full ">
                        <ReactPhoneInput
                            errors={errors}
                            name={'phone_no'}
                            register={register}
                            setValue={setValue}
                            watch={watch}
                            label="Phone"
                            type="tel"
                            validation={false}
                            placeholder="Enter your phone number"
                        />
                    </div>

                    <div className="w-full ">
                        <ReactPhoneInput
                            errors={errors}
                            name={'phone'}
                            register={register}
                            setValue={setValue}
                            watch={watch}
                            label="Mobile"
                            type="tel"
                            validation={true}
                            placeholder="Enter your mobile number"
                        />
                    </div>

                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} label={'Email'} errors={errors} name={'email'} register={register} />
                    </div>
                </div>
            </div>

            <div className="mt-[24px] flex items-center justify-between">
                <button type="button" className="btn btn-outline-primary">
                    Back
                </button>
                <button type="submit" className="btn btn-primary">
                    {mutation.isPending && <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-l-transparent align-middle ltr:mr-4 rtl:ml-4"></span>}
                    Save
                </button>
            </div>
        </form>
    );
}
