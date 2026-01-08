'use client';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import GlobalTextInput from '@/components/global/GlobalTextInput';

import { useForm } from 'react-hook-form';
import IndustryDropdown from '@/books-utilities/components/add-company/IndustryAutoSelectDropdown';
import Location_drop from '@/components/global/SelectCountry';
import { DropDownDownArrow, upload_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';

import queryString from 'query-string';
import Currency_dropdown_rhf from '@/books-utilities/components/global/Currency_dropdown_rhf';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import ReactPhoneInput from '@/components/global/ReactPhoneInput';
import { Languages, timeZones } from '@/app/constants/dropdowns';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import { toast } from 'sonner';
import { useMutation } from '@tanstack/react-query';
import { put_api_template_fn } from '@/books-utilities/utils/All_apis/put_apis/put_api_template';
import { edit_Single_organization_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import LogoUploader from '../brandingcomponent/LogoUploader';

const Step1 = ({ organization }) => {
    const pathname = usePathname();
    const params = useSearchParams();
    const router = useRouter();
    const [countryDetail, setcountryDetail] = useState(null);
    const [logo, setLogo] = useState(null);
    const [previous_logo, setPrevious_logo] = useState(null);

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        getValues,
        reset,
        formState: { errors },
    } = useForm();

    const formMethods = {
        register,
        handleSubmit,
        watch,
        setValue,
        getValues,
        reset,
        errors,
    };

    useEffect(() => {
        if (organization) {
            setValue('name', organization.name || '');
            setValue('reg_no', organization.reg_no || '');
            setValue('address_1', organization.address_1 || '');
            setValue('address_2', organization.address_2 || '');
            setValue('city', organization.city || '');
            setValue('post_code', organization.post_code || '');
            setValue('country', organization.country || '');
            setValue('first_name', organization.first_name || '');
            setValue('last_name', organization.last_name || '');
            setValue('title', organization.title || '');
            setValue('time_zone', organization.time_zone || '');
            setValue('phone', organization.phone || '');
            setValue('currency', organization.base_currency || '');
            setPrevious_logo(organization?.logo);
        }
    }, [organization]);

    const toBase64 = (file) =>
        new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            // Create a preview of the selected image
            // const objectUrl = await toBase64(file);
            const objectUrl = URL.createObjectURL(file);
            setLogo({ file, objectUrl: objectUrl });
        }
    };

    // function handleNext() {
    //     var formPayload = {
    //         name: organization?.name,
    //         reg_no: organization?.reg_no,
    //         address_1: organization?.address_1,
    //         address_2: organization?.address_2,
    //         post_code: organization?.post_code,
    //         country: organization?.country,
    //         industry: organization?.industry,
    //     };

    //     const searchParmasStepOne = queryString.stringify(formPayload, { skipNull: true, skipEmptyString: true });

    //     router.push(`${pathname}?step=2&${searchParmasStepOne}`);
    // }

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => put_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            toast.success(`${data?.message || data?.msg}`);
            router.refresh();
            window.location.reload(true);
        },
    });

    const onSubmit = (data) => {
        const formData = new FormData();
        if (logo?.file) {
            formData.append('file', logo?.file); // Append the logo file to FormData
        }
        data.logo = previous_logo
        formData.append('orgdata', JSON.stringify(data));
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${edit_Single_organization_api_path}/${organization?.id}`,
            payload: formData,
        });
    };

    const industries = () => {
        try {
            if (Array.isArray(JSON?.parse(organization?.industry))) {
                return JSON?.parse(organization?.industry);
            } else {
                return [organization?.industry];
            }
        } catch (error) {
            return [organization?.industry];
        }
    };

       const handleRemove = () => {
        setLogo(null); // Remove the file from the parent component as well
        setPrevious_logo(null)
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-6 w-full">
                    <div className="">
                        {/* file uploader */}
                        {/* <div>
                            <label htmlFor="file-upload" className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-light_pink p-6 dark:bg-black">
                                <input type="file" id="file-upload" className="hidden" onChange={handleFileChange} name="fileToUpload" />

                                <div className="flex w-full flex-col items-center justify-center">
                                    <div className=" btn btn-primary mb-2 gap-3 shadow-none">
                                        {upload_svg}
                                        <p className="text-[14px] ">Upload Files</p>
                                    </div>
                                    <div className="text-[12px] text-light_grey">Or Drag & Drop here</div>
                                </div>
                            </label>
                        </div> */}

                        <div className=" max-w-[350px]">
                            <LogoUploader handleRemove={handleRemove} handleFileChange={handleFileChange} setLogo={setLogo} logo={logo} uploadedLogo={previous_logo} />
                        </div>
                        {/* file uploader */}
                    </div>
                    <div className="">
                        <div>
                            <h2 className="pb-4 text-[14px] font-bold dark:text-dark-light">Business Details</h2>
                            {/* <form onSubmit={handleSubmit(onSubmit)} className="mt-[25px] flex flex-col gap-[20px]"> */}
                            {/* company  */}

                            <div className="grid-col-1 mb-6 grid max-w-[700px] gap-3 lg:grid-cols-2  ">
                                {/* --------------- done ---------------------- */}
                                <GlobalTextInput
                                    label={'Company name'}
                                    label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                    name={'name'}
                                    register={register}
                                    errors={errors}
                                    errormsg={'Bussiness trading name is required'}
                                    placeholder={'Enter business trading name...'}
                                    validation={false}
                                    isFullWidth={true}
                                />

                                {/* --------------- done ---------------------- */}
                                <GlobalTextInput
                                    label={'Company Number'}
                                    label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                    // label={BussinessType === 'st' || BussinessType === 'partner' ? 'Tax Registration No' : 'Company number'}
                                    name={'reg_no'}
                                    register={register}
                                    validation={false}
                                    errors={errors}
                                    placeholder={'Enter Company number...'}
                                    isFullWidth={true}
                                />
                            </div>

                            {/* --------------- done ---------------------- */}
                            {/* industry */}
                            <div className="mb-6 w-full max-w-[700px] ">
                                <IndustryDropdown
                                    register={register}
                                    label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                    setValue={setValue}
                                    errors={errors}
                                    sicCode={industries()}
                                    name={'industry'}
                                    label={'Industry'}
                                />
                            </div>

                            {/* --------------- done ---------------------- */}
                            {/* address  */}

                            <div className="grid-col-1 mb-6 grid max-w-[700px]  gap-3 lg:grid-cols-2">
                                <div className="w-full">
                                    <GlobalTextInput
                                        label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                        label={'Address line 1'}
                                        name={'address_1'}
                                        register={register}
                                        validation={false}
                                        errors={errors}
                                        placeholder={'Enter Address line 1...'}
                                    />
                                </div>
                                {/* --------------- done ---------------------- */}

                                <div className="w-full">
                                    <GlobalTextInput
                                        label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                        label={'Address line 2'}
                                        name={'address_2'}
                                        register={register}
                                        validation={false}
                                        errors={errors}
                                        placeholder={'Enter Address line 2...'}
                                    />
                                </div>
                            </div>

                            {/* --------------- done ---------------------- */}
                            {/* City address and post code  */}
                            <div className="grid max-w-[700px] grid-cols-1   items-center gap-3 lg:grid-cols-6">
                                <div className="col-span-1 lg:col-span-2">
                                    <GlobalTextInput
                                        label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                        label={'City'}
                                        name={'city'}
                                        errors={errors}
                                        validation={false}
                                        register={register}
                                        placeholder={'Enter city name...'}
                                    />
                                </div>

                                {/* --------------- done ---------------------- */}
                                <div className="col-span-1">
                                    <GlobalTextInput
                                        label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                        label={'Post code'}
                                        name={'post_code'}
                                        register={register}
                                        errors={errors}
                                        validation={false}
                                        placeholder={'Enter post code...'}
                                    />
                                </div>

                                {/* --------------- done ---------------------- */}

                                {/* setcountryDetail={setcountryDetail} */}
                                <div className="col-span-1 lg:col-span-3 ">
                                    <Location_drop
                                        label_style={' text-[14px] dark:text-dark-light font-[600] text-black'}
                                        label={'Country'}
                                        icon={DropDownDownArrow}
                                        defaultCountryCode={organization?.country}
                                        setcountryDetail={setcountryDetail}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=" my-6">
                        <h2 className="pb-4 text-[14px] font-bold dark:text-dark-light">Additonal info</h2>

                        <div className="flex items-center gap-2">
                            <h3 className="text-[14px] font-[600] dark:text-dark-light">Primary Contact</h3>
                            {
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
                                    <path
                                        d="M8.55957 5.62207H7.30957V4.37207H8.55957M8.55957 10.6221H7.30957V6.87207H8.55957M7.93457 1.24707C7.11381 1.24707 6.30108 1.40873 5.5428 1.72282C4.78451 2.03692 4.09552 2.49729 3.51515 3.07765C2.34305 4.24976 1.68457 5.83947 1.68457 7.49707C1.68457 9.15467 2.34305 10.7444 3.51515 11.9165C4.09552 12.4969 4.78451 12.9572 5.5428 13.2713C6.30108 13.5854 7.11381 13.7471 7.93457 13.7471C9.59217 13.7471 11.1819 13.0886 12.354 11.9165C13.5261 10.7444 14.1846 9.15467 14.1846 7.49707C14.1846 6.67631 14.0229 5.86358 13.7088 5.1053C13.3947 4.34701 12.9344 3.65802 12.354 3.07765C11.7736 2.49729 11.0846 2.03692 10.3263 1.72282C9.56806 1.40873 8.75533 1.24707 7.93457 1.24707Z"
                                        fill="#888EA8"
                                    />
                                </svg>
                            }
                        </div>

                        <div className="mb-6 grid max-w-[800px] grid-cols-1 items-center gap-3  dark:text-dark-light lg:grid-cols-3">
                            <div className="col-span-1">
                                <GlobalDropdown
                                    name={'title'}
                                    register={register}
                                    errors={errors}
                                    validation={false}
                                    placeholder={'Title'}
                                    setValue={setValue}
                                    options={['Mrs', 'Mr']}
                                    defaultValue={'Mr'}
                                    searching={false}
                                />
                            </div>

                            {/* --------------- done ---------------------- */}
                            <div className="col-span-1 ">
                                <GlobalTextInput name={'first_name'} register={register} validation={false} errors={errors} placeholder={'First Name'} isFullWidth={true} />
                            </div>

                            {/* --------------- done ---------------------- */}
                            <div className="col-span-1 ">
                                <GlobalTextInput name={'last_name'} register={register} validation={false} errors={errors} placeholder={'Last Name'} isFullWidth={true} />
                            </div>
                        </div>

                        <div className="grid-col-1 mb-6 grid max-w-[800px] items-center gap-3 lg:grid-cols-3">
                            {/* --------------- done ---------------------- */}
                            <ReactPhoneInput
                                label={'Phone*'}
                                label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                name={'phone'}
                                errors={errors}
                                register={register}
                                watch={watch}
                                setValue={setValue}
                                validation={true}
                                disabled={true}
                                className={''}
                                placeholder={'Enter Phone Number*'}
                            />

                            {/* --------------- done ---------------------- */}
                            <GlobalTextInput
                                label={'Business Email Address'}
                                // label={BussinessType === 'st' || BussinessType === 'partner' ? 'Tax Registration No' : 'Company number'}
                                name={'contact_email'}
                                label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                register={register}
                                validation={false}
                                errors={errors}
                                placeholder={'Enter Company number...'}
                                isFullWidth={true}
                            />

                            <GlobalTextInput
                                label={'Company website'}
                                // label={BussinessType === 'st' || BussinessType === 'partner' ? 'Tax Registration No' : 'Company number'}
                                name={'website'}
                                label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                register={register}
                                validation={false}
                                errors={errors}
                                placeholder={'Enter Company number...'}
                                isFullWidth={true}
                            />
                        </div>

                        <div className="grid-col-1 mb-6 grid max-w-[800px] items-center gap-3 lg:grid-cols-3">
                            {/* --------------- done ---------------------- */}

                            {/* --------------- done ---------------------- */}

                            <div className=" col-span-1 w-full">
                                <GlobalDropdown
                                    label={'Time zone'}
                                    name={'time_zone'}
                                    register={register}
                                    label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                    errors={errors}
                                    validation={true}
                                    placeholder={'Select time zone'}
                                    setValue={setValue}
                                    options={timeZones}
                                    defaultValue={watch('time_zone')}
                                    searching={true}
                                />
                            </div>

                            <div className="col-span-1 w-full">
                                <GlobalDropdown
                                    label={'Preferred Language'}
                                    label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                    name={'languages'}
                                    register={register}
                                    errors={errors}
                                    validation={false}
                                    placeholder={'English'}
                                    setValue={setValue}
                                    options={Languages}
                                    defaultValue={Languages[0]}
                                    searching={true}
                                />
                            </div>

                            <div className="col-span-1">
                                <span className="mb-3 block w-full text-[14px] font-[600] dark:text-dark-light">Base Currency</span>
                                <Currency_dropdown_rhf
                                    searching={true}
                                    register={register}
                                    label_style={' '}
                                    name={'currency'}
                                    validation={true}
                                    errors={errors}
                                    setValue={setValue}
                                    disabled={true}
                                    watch={watch}
                                    defaultValue={'GBP'}
                                    input={true}
                                    placeholder={'GBP'}
                                    isSimpleInput={true}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-5 flex items-center justify-between gap-4">
                    <Dynamic_btn type={'Submit'} text={'Save'} loading={mutation.isPending} disabled={mutation.isPending} />
                </div>
            </form>
        </div>
    );
};

export default Step1;
