'use client';
import React, { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import IconSearch from '@/components/icon/icon-search';
import ClientSelectDropDown from '../elements/ClientSelectDropDown';
import CompaniesHouseSideBar from '../companyhouse/CompaniesHouseSideBar';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import ReactPhoneInput from '@/components/global/ReactPhoneInput';
import ClientCustomSwitch from '../elements/ClientCustomSwitch';
import SelectCountry from '@/components/global/SelectCountry';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import { DropDownDownArrow } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { useMutation } from '@tanstack/react-query';
import { update_contact_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import PopEmptyFeilds from '@/books-utilities/components/global/PopEmptyFeilds';
import axios from 'axios';
import { toast } from 'sonner';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import GlobalRefIdInput from '@/components/global/GlobalRefIdInput';
import { put_api_template_fn } from '@/books-utilities/utils/All_apis/put_apis/put_api_template';

export const ConatactsType = ['Customer', 'Supplier', 'Employee', 'Client'];

export default function BasicDetails({ setIsPopupOpen, customerPayload, reset, handleSubmit, setTabs, watch, control, org_id, setValue, register, errors }) {
    const [AllClients, setAllClients] = useState([]);
    const [countryDetail, setcountryDetail] = useState('');

    useEffect(() => {
        setValue('country', countryDetail?.code);
    }, [watch, countryDetail]);

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => put_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            toast.success(data?.message || data?.msg);
            setIsPopupOpen(false);
        },
    });

    const onSubmit = (data) => {
        const finalPayload = PopEmptyFeilds(data);

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${update_contact_api_path}/${customerPayload?.id}`,
            payload: finalPayload,
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex-1 rounded-md bg-white p-6 shadow dark:bg-black">
            <div className="p-[24px]">
                <h2 className="text-[18px] font-[700] text-[#0E1726]">Basic Details</h2>

                <div className="md:grid-col-2 mt-[25px] grid max-w-[1172px] grid-cols-1  gap-[24px] md:grid-cols-2 lg:grid-cols-4">
                    <div className="w-full ">
                        <GlobalDropdown
                            defaultValue={'customer'}
                            setValue={setValue}
                            register={register}
                            errors={errors}
                            control={control}
                            disabled={true}
                            label={'Contact Type'}
                            placeholder={'Customer'}
                            name={'contact_type'}
                            options={ConatactsType}
                        />
                    </div>

                    <div className="w-full ">
                        <GlobalDropdown
                            setValue={setValue}
                            register={register}
                            errors={errors}
                            control={control}
                            label={'Entity Type'}
                            name={'type'}
                            defaultValue={customerPayload?.type || ''}
                            placeholder={'Select Entity Type'}
                            options={['Company', 'Individual']} // Simple array as required
                        />
                    </div>

                    <div className="w-full ">
                        <GlobalDropdown
                            setValue={setValue}
                            register={register}
                            errors={errors}
                            control={control}
                            label={'Contact Owner'}
                            placeholder={'Select the contact owner'}
                            name={'contact_owner'}
                            options={AllClients}
                        />
                    </div>

                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} label={'Name'} errors={errors} name={'name'} register={register} />
                    </div>

                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} errors={errors} label={'Company number'} name={'reg_no'} register={register} />
                    </div>

                    <div className="w-full ">
                        <GlobalDropdown
                            name={'title'}
                            label={'Title'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'Mr'}
                            setValue={setValue}
                            options={['Mrs', 'Mr']}
                            defaultValue={'Mr'}
                            searching={false}
                        />
                    </div>

                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} errors={errors} label={'First Name'} name={'firstname'} required={true} register={register} />
                    </div>
                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} errors={errors} label={'Middle Name'} name={'middlename'} register={register} />
                    </div>
                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} errors={errors} label={'Last Name'} name={'lastname'} required={true} register={register} />
                    </div>
                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} errors={errors} label={'Address line 1'} name={'billing_address_1'} register={register} />
                    </div>

                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} errors={errors} label={'Address line 2'} name={'billing_address_2'} register={register} />
                    </div>
                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} errors={errors} label={'City'} name={'billing_city'} register={register} />
                    </div>

                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} errors={errors} label={'Postal code'} name={'billing_post_code'} register={register} />
                    </div>

                    <div className="w-full ">
                        <GlobalRefIdInput
                            label={'Contact ID'}
                            name={'cusID'}
                            defaultValue={customerPayload?.cusID || ''}
                            register={register}
                            watch={watch}
                            setValue={setValue}
                            validation={true}
                            errors={errors}
                            placeholder={'CUS-XXX'}
                            ref_id={true}
                            disabled={true}
                        />
                    </div>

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
                            validation={false}
                            placeholder="Enter your mobile number"
                        />
                    </div>

                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} errors={errors} label={'Email'} name={'email'} register={register} />
                    </div>

                    <div className="w-full ">
                        <GlobalTextInput setValue={setValue} label={'Tags'} placeholder={'Company'} errors={errors} name={'tags'} register={register} />
                    </div>

                    <div className="w-full ">
                        <SelectCountry label={`Location*`} defaultCountryCode={customerPayload?.country} icon={DropDownDownArrow} setcountryDetail={setcountryDetail} />
                    </div>

                    <div className={`${watch('is_parent_customer') ? 'pt-[0px]' : 'pt-[35px]'} flex flex-col`}>
                        <ClientCustomSwitch control={control} name={'is_parent_customer'} label={watch('is_parent_customer') ? 'Parent customer' : 'Is a sub customer'} />
                        {watch('is_parent_customer') && <ClientSelectDropDown control={control} name={'parent_contact_id'} placeholder={'Select parent customer'} options={AllClients} />}
                    </div>
                </div>

                <div className={`mt-[24px] flex items-center justify-between`}>
                    <button
                        onClick={() => {
                            setIsPopupOpen(false);
                        }}
                        type="button"
                        className="btn btn-outline-primary"
                    >
                        Close
                    </button>

                    <button type="submit" className="btn btn-primary">
                        {mutation.isPending && <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-l-transparent align-middle ltr:mr-4 rtl:ml-4"></span>}
                        Save
                    </button>
                </div>
            </div>
        </form>
    );
}
