'use client';
import { bookkeepingMethod } from '@/app/constants/dropdowns';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import current_company_hook from '@/books-utilities/context/current_company_states';
import get_current_company from '@/books-utilities/utils/actions/current_company';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { put_api_template_fn } from '@/books-utilities/utils/All_apis/put_apis/put_api_template';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { edit_Single_organization_vatSettings_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Global_date_input from '@/components/global/Global_date_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';

import IconCaretDown from '@/components/icon/icon-caret-down';

// import InfoSvg from '@/people-utils/Components/svg/InfoSvg';
import { useMutation } from '@tanstack/react-query';
import moment from 'moment';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

export function DropBox({ head, name, lable, sublable, children }) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm();
    const [isSelected, setIsSelected] = useState(false);
    return (
        <div className="max-w-[800px] rounded-md border bg-white  dark:border-dark dark:bg-black-dark-light">
            <div
                onClick={() => {
                    setIsSelected(!isSelected);
                }}
                className="flex items-center justify-between rounded-t-md bg-[#F1F2F3] p-2 px-4 transition-all delay-200 dark:bg-dark"
            >
                <p className="font-semibold">{head}</p>
                <IconCaretDown className={` h-5 w-5  object-contain ${isSelected ? 'rotate-180' : ''}`} />
            </div>
            <div className={`${isSelected ? 'max-h-full' : 'max-h-0 overflow-hidden'}`}>
                <div className="p-4">
                    {/* <div className="">
                        <label className="inline-flex">
                            <input type="checkbox" {...register(name)} className="peer form-checkbox" />
                            <div>
                                <span className="peer-checked:text-primary">{lable}</span>
                                <p className="text-[#888EA8]">{sublable}</p>
                            </div>
                        </label>
                    </div> */}
                    {children}
                </div>
            </div>
        </div>
    );
}
export default function VatSettingsContent() {
    const { current_company, set_current_company } = current_company_hook();
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => put_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            const org = await get_current_company();
            set_current_company(org);
            toast.success(data?.message || '');
            await revalidate();
        },
    });

    const onSubmit = (data) => {
        // console.log(data); // Handle form submission logic here
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${edit_Single_organization_vatSettings_api_path}/${current_company?.id}`,
            payload: data,
        });
    };

    return (
        <div className="">
            <form className="dark:text-dark-light" onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-3  p-2 md:px-4">
                    <div className="flex gap-8">
                        <div>
                            <p className="text-[14px] text-[#888EA8]">Business VAT Registered?</p>
                            <h2 className="mt-1 text-primary">Not sure?</h2>
                        </div>

                        <div className="">
                            <label className="relative mb-0 mt-[2px] h-4 w-7 cursor-pointer">
                                <input
                                    {...register('settingToggle', { required: true })}
                                    type="checkbox"
                                    className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                    id="custom_switch_checkbox1"
                                    defaultChecked={current_company?.vat_registration_number ? true : false}
                                />
                                <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                            </label>
                        </div>
                    </div>
                </div>
                {watch('settingToggle') && (
                    <div className="ml-4 mt-6 grid w-fit max-w-[700px] gap-4 lg:px-8">
                        <div className="grid grid-cols-2 items-center gap-x-8 gap-y-5   ">
                            <div className=" ">
                                <GlobalTextInput
                                    label={'VAT Registration Number Label'}
                                    name={'vat_registration_label'}
                                    register={register}
                                    errors={errors}
                                    placeholder={'VAT label...'}
                                    defaultValue={current_company?.vat_registration_label || ''}
                                    validation={false}
                                    isFullWidth={true}
                                />
                            </div>
                            <div className=" text-[14px] font-[600]">
                                <GlobalTextInput
                                    label={'VAT Registration Number (VRN)*'}
                                    name={'vat_registration_number'}
                                    defaultValue={current_company?.vat_registration_number || ''}
                                    register={register}
                                    errors={errors}
                                    placeholder={'VAT number...'}
                                    validation={false}
                                    isFullWidth={true}
                                />
                            </div>
                            <div className=" ">
                                <Global_date_input
                                    errors={errors}
                                    label={`VAT Registration Date*:`}
                                    name={'vat_registration_date'}
                                    defaultValue={current_company?.vat_registration_date || null}
                                    register={register}
                                    validation={false}
                                    type={'date'}
                                />
                            </div>

                            <div>
                                <GlobalDropdown
                                    label={'Select accounting method'}
                                    name={'book_keeping_method'}
                                    register={register}
                                    errors={errors}
                                    validation={false}
                                    placeholder={'Payment Method'}
                                    setValue={setValue}
                                    options={bookkeepingMethod}
                                    defaultValue={current_company?.book_keeping_method || null}
                                />
                            </div>
                        </div>

                        <div className="mt-4">
                            <p className="font-semibold">Domestic Reverse Charge</p>
                            <div className="mt-3">
                                <label className="inline-flex ">
                                    <input type="checkbox" {...register('domesticReverseCharge')} className="peer form-checkbox" />
                                    <span className="peer-checked:text-primary">Enable Domestic Reverse Charge in sales transactions</span>
                                </label>
                            </div>
                        </div>
                        <DropBox head={'International Trade'}>
                            <div className="text-[14px]">
                                <label className="inline-flex gap-2">
                                    <input type="checkbox" {...register('internationalTrade')} className="peer form-checkbox" />
                                    <div>
                                        <span className="peer-checked:text-primary">Enable trade with contacts outside United Kingdom</span>
                                        <p className="text-[#888EA8]">If you are doing business outside United Kingdom, enable this option for handling your imports and exports</p>
                                    </div>
                                </label>
                            </div>
                            {watch('internationalTrade') && (
                                <div className="text-[14px]">
                                    <label className="mt-3 inline-flex gap-2">
                                        <input type="checkbox" {...register('internationalTradeGoods')} className="peer form-checkbox" />
                                        <div>
                                            <span className="peer-checked:text-primary">Enable trading of goods between Northern Ireland and the European Union (NI Protocol)</span>
                                            <p className="text-[#888EA8]">
                                                Mark this option if your business trades goods between Northern Ireland and the EU. Once enabled, EU VAT Registered [NI Protocol] will be listed as a
                                                VAT Treatment in contacts and transactions.
                                            </p>
                                        </div>
                                    </label>{' '}
                                    <label className="mt-3 inline-flex gap-2">
                                        <input type="checkbox" {...register('internationalTradeMoss')} className="peer form-checkbox" />
                                        <div>
                                            <span className="peer-checked:text-primary">My business is registered for VAT MOSS or IOSS</span>
                                            <p className="text-[#888EA8]">
                                                Enabling this option will let you create items as digital services and track their sale to individuals in the EU member states. Also, when you sell
                                                imported goods to buyers in the EU member states, you can collect VAT as per the IOSS scheme.
                                            </p>
                                        </div>
                                    </label>{' '}
                                </div>
                            )}
                            {watch('internationalTradeMoss') && (
                                <div className="mt-3 flex items-end gap-3 text-[14px]">
                                    <div className=" mx-10 max-w-[330px]">
                                        <label htmlFor="eoriNumber" className={`${errors.eoriNumber && 'text-danger'}`}>
                                            EORI Number
                                        </label>
                                        <input id="eoriNumber" type="number" placeholder="EORI Number" className="form-input" {...register('eoriNumber', { required: true })} />
                                    </div>
                                    {/* <InfoSvg className="mb-2.5 text-[#837E86]" /> */}
                                </div>
                            )}
                        </DropBox>
                        <DropBox head={'Flat Rate Scheme'}>
                            <label className="inline-flex gap-2 text-[14px]">
                                <input type="checkbox" {...register('flatRateScheme')} className="peer form-checkbox" />
                                <div>
                                    <span className="peer-checked:text-primary">Use Flat Rate scheme for VAT</span>
                                    <p className="text-[#888EA8]">If you use flat rate, the VAT payable will be calculated as a percentage of total VAT-inclusive turnover</p>
                                </div>
                            </label>
                            {watch('flatRateScheme') && (
                                <div className="mt-5 grid max-w-[550px] items-end gap-5 text-[14px]  lg:grid-cols-2">
                                    <div>
                                        <label htmlFor="flatRate" className={`${errors.flatRate && 'text-danger'}`}>
                                            Flat Rate VAT*
                                        </label>
                                        <div className="flex">
                                            <input
                                                type="text"
                                                id="flatRate"
                                                {...register('flatRate', { required: true })}
                                                // placeholder="Recipient's username"
                                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                            />
                                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                                %
                                            </div>
                                        </div>
                                    </div>
                                    <div></div>
                                    <div>
                                        <label htmlFor="preDatedFlatRate" className={`${errors.preDatedFlatRate && 'text-danger'}`}>
                                            Flat rate for the pre-dated transactions
                                        </label>
                                        <div className="flex">
                                            <input
                                                type="date"
                                                id="preDatedFlatRate"
                                                {...register('preDatedFlatRate', { required: true })}
                                                // placeholder="Recipient's username"
                                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex">
                                            <input
                                                type="text"
                                                id="flatRate"
                                                {...register('flatRate', { required: true })}
                                                // placeholder="Recipient's username"
                                                className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                            />
                                            <div className="flex items-center justify-center border border-white-light bg-[#eee] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-r-md ltr:border-l-0 rtl:rounded-l-md rtl:border-r-0">
                                                %
                                            </div>
                                        </div>
                                        {/* <InfoSvg className=" text-[#837E86]" /> */}
                                    </div>
                                </div>
                            )}
                        </DropBox>

                        <Dynamic_btn loading={mutation.isPending} disabled={mutation.isPending} text={'Save'} type="submit" className="btn btn-primary w-fit" />
                    </div>
                )}
            </form>
        </div>
    );
}
