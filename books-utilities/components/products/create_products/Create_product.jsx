'use client';
import Global_number_input from '@/components/global/Global_number_input';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalDropdown_advance from '@/components/global/GlobalDropdown_advance';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import Box_svg, { box_svg, bundle_box_svg, empty_box_svg, service_svg, upload_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
// import get_current_company from "@/utils/actions/current_company";\\////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

import {
    expense_main_accounts,
    product_accounts,
    product_categories,
    product_units,
    produt_categories,
    sales_through_main_accounts,
    taxes,
} from '@/books-utilities/utils/drop_down_options/dropdown_options';
import { add_product_api_path, edit_product_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { number_validation_no_float, number_validation_not_required, number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
import { useMutation, useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMemo } from 'react';
import { toast } from 'sonner';
import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';
import { useContext } from 'react';
import Context from '@/books-utilities/utils/context';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { useRouter } from 'next/navigation';
import Dynamic_btn from '../../global/Dynamic_btn';
import Image from 'next/image';
import IconX from '@/components/icon/icon-x';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import Global_date_input from '@/components/global/Global_date_input';
import moment from 'moment';
import TaxDropdown_rhf from '../../tax/dropdowns/TaxDropdown_rhf';
import custom_router_hook from '@/books-utilities/context/custom_router';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { items_page_path } from '@/books-utilities/links/ALL_links';
import Advance_accounts_dropdown from '../../chart_of_accounts/child_components/advance/Advance_accounts_dropdown';
import ProductSvg from '@/components/layouts/bookssidebars/settingsidebarsvgs/ProductSvg';
import ServiceSvg from '@/components/layouts/bookssidebars/settingsidebarsvgs/ServiceSvg';
import Nonstock from '@/components/layouts/bookssidebars/settingsidebarsvgs/Nonstock';
import Bundle from '@/components/layouts/bookssidebars/settingsidebarsvgs/Bundle';
import AnimateHeight from 'react-animate-height';
const Create_product = ({ modal, itemForEdit }) => {
    let defaultValues = {
        type: itemForEdit?.type || 'Product',
        name: itemForEdit?.name || '',
        can_be_sold: itemForEdit?.can_be_sold,
        can_be_purchased: itemForEdit?.can_be_purchased,
        file: itemForEdit?.file || null,
    };
    const {
        register,
        handleSubmit,
        watch,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm({ defaultValues: defaultValues });
    const account_field = 'sales_account';
    const purchase_account_field = 'purchase_account';

    const { message, setMessage } = useContext(Context);
    const { start_routing } = custom_router_hook();
    const { main_url } = main_url_hook();
    const router = useRouter();

    const [selectedFile, setSelectedFile] = useState(() => watch('file'));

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
            const objectUrl = await toBase64(file);
            // console.log(objectUrl);
            setSelectedFile(objectUrl);
            setValue('file', objectUrl);
        }
    };

    const mutation = useMutation({
        mutationFn: ({ url, payload, method }) => upload_api_template_fn({ url, payload, method }),
        onError: (error, variables, context) => {
            // I will fire first
            console.log(error)
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();

            // if (modal) {
            //   set_selected_customer(data?.payload);
            // }

            if (itemForEdit) {
                toast.success(`Your product is Updated hang on...`);
                const path = `${main_url}${items_page_path}/${itemForEdit?.id || ''}`;
                start_routing(path, 'replace');
            } else {
                toast.success(`Your product is Created hang on...`);
            }

            // reset();
            setMessage(null);

            // replace(`/app/${data?.company_id}/home`);
        },
    });

    const onSubmit = async (data) => {
        data.file = selectedFile;

        if (itemForEdit) {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${edit_product_api_path}/${itemForEdit?.id || ''}`,
                payload: data,
                method: 'PUT',
            });
        } else if (!itemForEdit) {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${add_product_api_path}`,
                payload: data,
            });
        }
    };

    // async function try_get() {
    //   let data = await get_current_company()
    //   console.log(data)
    // }
    // try_get()

    const company_taxes = company_taxes_hook();
    // console.log(company_taxes)

    const product_type_options = [
        { name: 'Product', icon: <ProductSvg />, key: 'Product' },
        { name: 'Service', icon: <ServiceSvg />, key: 'Service' },
        { name: 'Non stock', icon: <Nonstock />, key: 'Non-stock' },
        { name: 'Bundle', icon: <Bundle />, key: 'Bundle' },
    ];

    const [active1, setActive1] = useState('1');
    const togglePara1 = (value) => {
        setActive1((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    return (
        <>
            <div>
                <form className="px-1 md:px-2" onSubmit={handleSubmit(onSubmit)}>
                    {/* first section start */}

                    <div className="my-2 flex flex-wrap items-center gap-4 border-y border-[#E0E6ED] px-5 py-3 dark:border-dark">
                        <p className=" font-helvatica text-[14px] text-light_black dark:text-white">Type</p>
                        {product_type_options?.map((obj) => {
                            return (
                                <>
                                    <div
                                        onClick={() => {
                                            setValue('type', obj?.key);
                                        }}
                                        className={` flex cursor-pointer items-center rounded-md p-2 px-3  ${
                                            watch('type') == obj?.key ? 'btn btn-outline-primary' : 'btn  shadow-none  dark:text-dark-light'
                                        } `}
                                    >
                                        <i className="px-1">{obj?.icon}</i>
                                        <p className="font-helvatica text-[14px]">{obj?.name}</p>
                                    </div>
                                </>
                            );
                        })}
                    </div>

                    <h2 className="mt-5 p-1 px-1 pl-4 font-helvatica text-[14px] font-[600] dark:text-dark-light">Product Details</h2>
                    <div className="mt-3">
                        <div className="grid w-full gap-x-[14px] gap-y-5 pl-2 pr-5 md:grid-cols-2">
                            <div className="mx-2  w-full ">
                                <GlobalTextInput
                                    label={'Name*'}
                                    name={'name'}
                                    register={register}
                                    defaultValue={itemForEdit?.name || ''}
                                    validation={true}
                                    errors={errors}
                                    placeholder={'name of product'}
                                />
                            </div>
                            <div className="mx-2 w-full">
                                <GlobalTextInput
                                    label={'Code / SKU*'}
                                    label_style={' dark:text-white text-light_black text-[13px] font-[400]'}
                                    name={'code'}
                                    defaultValue={itemForEdit?.code || ''}
                                    register={register}
                                    validation={false}
                                    errors={errors}
                                    placeholder={'code'}
                                />
                            </div>

                            <div className="mx-2  w-full ">
                                <GlobalDropdown
                                    label={'Unit*'}
                                    name={'unit'}
                                    register={register}
                                    validation={true}
                                    setValue={setValue}
                                    errors={errors}
                                    searching={true}
                                    options={product_units}
                                    defaultValue={itemForEdit?.unit}
                                    placeholder={'choose a unit'}
                                />
                            </div>
                            <div className="mx-2  w-full ">
                                <GlobalDropdown
                                    label_style={'dark:text-white text-light_black text-[13px] font-[400]'}
                                    label={'Catogery'}
                                    name={'category'}
                                    register={register}
                                    validation={false}
                                    searching={true}
                                    setValue={setValue}
                                    errors={errors}
                                    options={product_categories}
                                    defaultValue={itemForEdit?.category}
                                    placeholder={'choose a catogery'}
                                />
                            </div>
                        </div>
                        {/* input file section start */}
                        <div className="m-2 mt-7 w-full pl-2 pr-6">
                            {selectedFile ? (
                                <>
                                    <div>
                                        <div className="text-right">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSelectedFile(null);
                                                }}
                                            >
                                                <IconX className="h-5 w-5 text-danger" />
                                            </button>
                                        </div>
                                        <div>
                                            <Image src={selectedFile} width={100} height={100} alt={'itemImg'}/>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div>
                                        <label
                                            htmlFor="file-upload"
                                            className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-light_pink p-6 dark:bg-black"
                                        >
                                            <input type="file" id="file-upload" className="hidden" onChange={handleFileChange} name="fileToUpload" />

                                            <div className="flex w-full flex-col items-center justify-center">
                                                <div className=" btn btn-primary mb-2 gap-3 shadow-none">
                                                    {upload_svg}
                                                    <p className="text-[14px] ">Upload Files</p>
                                                </div>
                                                <div className="text-[12px] text-light_grey">Or Drag & Drop here</div>
                                            </div>
                                        </label>
                                    </div>
                                </>
                            )}
                        </div>
                        {/* input file section end */}
                    </div>

                    {/* first section end */}

                    <div className="mb-5 mt-7 h-[1px] w-full bg-[#E0E6ED]/50" />

                    {/* 2nd section start */}

                    <h2 className=" px-4 font-helvatica text-[14px] font-[600] dark:text-dark-light">Sales Information</h2>

                    <div className="mx-2 my-2 max-w-[382px] p-2 md:my-3">
                        <Global_textarea_input
                            errors={errors}
                            label={'Description'}
                            name={'sales_desc'}
                            rows={'4'}
                            cols={'30'}
                            label_style={' dark:text-white text-black text-[14px] font-[400]'}
                            placeholder={'description'}
                            defaultValue={itemForEdit?.sales_desc || ''}
                            register={register}
                            validation={false}
                        />
                    </div>
                    <div className="mt-3 grid w-full gap-y-5 pl-2 pr-5 md:grid-cols-2">
                        <div className="mx-2 ">
                            <Global_number_input
                                label={'Sale price*'}
                                name={'sale_price'}
                                defaultValue={itemForEdit?.sale_price || 0}
                                register={register}
                                setValue={setValue}
                                validation={number_validation_required}
                                errors={errors}
                                placeholder={'sale price of product'}
                                step={'0.001'}
                            />
                        </div>

                        <div>
                            <div className="mx-2 ">
                                <TaxDropdown_rhf
                                    label_style={'dark:text-white text-light_black text-[13px] font-[400]'}
                                    label={'VAT'}
                                    name={'sales_tax'}
                                    register={register}
                                    defaultValue={itemForEdit?.salesTax}
                                    validation={false}
                                    setValue={setValue}
                                    watch={watch}
                                    fieldstoselect={'id'}
                                    fieldtoshow={'name'}
                                    errors={errors}
                                    options={company_taxes}
                                    placeholder={'Tax on product'}
                                />
                            </div>
                        </div>

                        <div className="mx-2 ">
                            <Advance_accounts_dropdown
                                label={'Sales Account *'}
                                name={account_field}
                                register={register}
                                validation={true}
                                fieldstoselect={['id', 'account_name']}
                                errors={errors}
                                placeholder={'Select an account'}
                                setValue={setValue}
                                filter_accounts={sales_through_main_accounts}
                                defaultValue={itemForEdit?.salesAccount || null}
                                searching={true}
                            />
                        </div>
                    </div>

                    <div className="mx-2  max-w-[198px] mt-6 flex justify-between items-center gap-6 p-2">
                        <label htmlFor="" className="font-helvatica text-[14px] text-light_black dark:text-white">
                            Can be sold
                        </label>
                        {/* <label class="switch">
                                    <input type="checkbox" {...register('can_be_sold')} checked={watch('can_be_sold')} />
                                    <span class="switch_slider"></span>
                                </label> */}

                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                            <input
                                {...register('can_be_sold')}
                                checked={watch('can_be_sold')}
                                type="checkbox"
                                className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                id="custom_switch_checkbox1"
                            />
                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                        </label>

                        
                    </div>
                   
                   
                    <div className="mx-2  max-w-[200px] flex justify-between items-center gap-6  p-2">
                        <label htmlFor="" className="font-helvatica text-[14px] text-light_black dark:text-white">
                            Can be purchased
                        </label>
                        {/* <label class="switch">
                                    <input type="checkbox" {...register('can_be_purchased')} checked={watch('can_be_purchased')} />
                                    <span class="switch_slider"></span>
                                </label> */}

                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                            <input
                                {...register('can_be_purchased')}
                                checked={watch('can_be_purchased')}
                                type="checkbox"
                                className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                id="custom_switch_checkbox1"
                            />
                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                        </label>
                    </div>

                    {/* 2nd section end */}
                    {/* 3rd section start */}

                    <div className="mx-4 mb-5 mt-6">
                        <div className="rounded font-semibold">
                            <div className=" ">
                                <button
                                    type="button"
                                    className={`${active1 === '1' ? '!text-primary' : 'dark:text-dark-light'} flex w-full items-center bg-gray-100 p-2.5 text-[14px] font-[600] dark:bg-[#1b2e4b]`}
                                    onClick={() => togglePara1('1')}
                                >
                                    Track Inventory
                                    <div className={`${active1 === '1' ? 'rotate-180' : ''} ltr:ml-auto rtl:mr-auto`}>
                                        {active1 === '1' ? (
                                            <svg height="18" width="18" fill="none" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                                <rect height="18" width="18" fill="#2D2D63" fillOpacity="0.07" rx="3" />
                                                <path d="M2.8125 8.4375V9.5625H15.1875V8.4375H2.8125Z" fill="currentCOlor" />
                                            </svg>
                                        ) : (
                                            <svg height="18" width="18" fill="none" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                                <rect height="18" width="18" fill="#2D2D63" fillOpacity="0.07" rx="3" />
                                                <path
                                                    d="M4.33301 8.99967H8.99967M8.99967 8.99967H13.6663M8.99967 8.99967V4.33301M8.99967 8.99967V13.6663"
                                                    stroke="currentColor"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                />
                                            </svg>
                                        )}
                                    </div>
                                </button>
                                <div>
                                
                                  
                                    <AnimateHeight duration={300} height={active1 === '1' ? 'auto' : 0}>
                                        <div className="space-y-2 p-4 text-[13px] text-white-dark">
                                            <div className="mt-3 grid grid-cols-1 gap-x-5 md:mt-0 md:grid-cols-3 ">
                                                <div className="">
                                                    <Global_number_input
                                                        label={'Initial quantity on hand*'}
                                                        label_style={'dark:text-white text-light_black text-[14px] font-[600]'}
                                                        name={'initial_quantity'}
                                                        register={register}
                                                        type={'number'}
                                                        defaultValue={itemForEdit?.initial_quantity || 0}
                                                        setValue={setValue}
                                                        validation={number_validation_no_float}
                                                        errors={errors}
                                                        placeholder={'quantity on hand'}
                                                        step={'0'}
                                                    />
                                                </div>
                                                <div className="">
                                                    <Global_date_input
                                                        label={'As of date'}
                                                        label_style={'dark:text-white  text-light_black text-[14px] font-[600]'}
                                                        errors={errors}
                                                        name={'as_of_date'}
                                                        setValue={setValue}
                                                        defaultValue={moment(itemForEdit?.as_of_date).format('YYYY-MM-DD') || ''}
                                                        register={register}
                                                        validation={false}
                                                        type={'date'}
                                                    />
                                                    <h2 className="text-[10px] text-primary">What’s the as of date?</h2>
                                                </div>
                                                <div className="">
                                                    <GlobalTextInput
                                                        label={'Reorder point'}
                                                        label_style={'dark:text-white  text-light_black text-[14px] font-[600]'}
                                                        name={'reorder_point'}
                                                        register={register}
                                                        defaultValue={itemForEdit?.reorder_point || ''}
                                                        type={'text'}
                                                        validation={false}
                                                        errors={errors}
                                                        placeholder={'xxxxx'}
                                                    />
                                                    <h2 className="text-[10px] text-primary">What’s the reorder point?</h2>
                                                </div>

                                                <div className="">
                                                    <GlobalTextInput
                                                        label={'Barcode'}
                                                        label_style={'dark:text-white  text-light_black text-[14px] font-[600]'}
                                                        name={'barcode'}
                                                        register={register}
                                                        defaultValue={itemForEdit?.barcode || ''}
                                                        type={'text'}
                                                        validation={false}
                                                        errors={errors}
                                                        placeholder={'xxxxx'}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </AnimateHeight>
                                
                                
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mx-4 mb-5">
                        <div className="rounded  font-semibold  ">
                            <div className=" ">
                                <button
                                    type="button"
                                    className={`${active1 === '2' ? '!text-primary' : 'dark:text-dark-light'} flex w-full items-center bg-[#2D2D6312] p-2.5 text-[14px] font-[600] dark:bg-[#1b2e4b]`}
                                    onClick={() => togglePara1('2')}
                                >
                                    Purchase Information
                                    <div className={`${active1 === '2' ? 'rotate-180' : 'dark:text-dark-light'} ltr:ml-auto rtl:mr-auto`}>
                                        {active1 == '2' ? (
                                            <svg height="18" width="18" fill="none" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                                <rect height="18" width="18" fill="#2D2D63" fillOpacity="0.07" rx="3" />
                                                <path d="M2.8125 8.4375V9.5625H15.1875V8.4375H2.8125Z" fill="currentCOlor" />
                                            </svg>
                                        ) : (
                                            <svg height="18" width="18" fill="none" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                                <rect height="18" width="18" fill="#2D2D63" fillOpacity="0.07" rx="3" />
                                                <path
                                                    d="M4.33301 8.99967H8.99967M8.99967 8.99967H13.6663M8.99967 8.99967V4.33301M8.99967 8.99967V13.6663"
                                                    stroke="currentColor"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                />
                                            </svg>
                                        )}
                                    </div>
                                </button>
                                <div>
                                    <AnimateHeight duration={300} height={active1 === '2' ? 'auto' : 0}>
                                        <div className="space-y-2 p-4 text-[13px] text-white-dark">
                                            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 ">
                                                <div className="">
                                                    <Global_number_input
                                                        label={'Cost'}
                                                        label_style={'dark:text-white  text-light_black text-[14px] font-[600]'}
                                                        name={'purchase_cost'}
                                                        register={register}
                                                        setValue={setValue}
                                                        defaultValue={itemForEdit?.purchase_cost || 0}
                                                        validation={number_validation_not_required}
                                                        errors={errors}
                                                        placeholder={'xxxxx'}
                                                        step={'0.001'}
                                                    />
                                                </div>
                                                <div className="">
                                                    <TaxDropdown_rhf
                                                        label_style={'dark:text-white text-light_black text-[14px] font-[600]'}
                                                        label={'VAT'}
                                                        name={'purchase_tax'}
                                                        register={register}
                                                        defaultValue={itemForEdit?.purchaseTax}
                                                        validation={false}
                                                        setValue={setValue}
                                                        watch={watch}
                                                        fieldstoselect={'id'}
                                                        fieldtoshow={'name'}
                                                        errors={errors}
                                                        options={company_taxes}
                                                        placeholder={'Tax on product'}
                                                    />
                                                </div>

                                                <div>
                                                    <div className="">
                                                        <Advance_accounts_dropdown
                                                            label={'Purchase Account'}
                                                            name={purchase_account_field}
                                                            register={register}
                                                            validation={false}
                                                            fieldstoselect={['id', 'account_name']}
                                                            errors={errors}
                                                            placeholder={'Select an account'}
                                                            setValue={setValue}
                                                            filter_accounts={expense_main_accounts}
                                                            label_style={'dark:text-white text-[14px] text-black font-[600]'}
                                                            defaultValue={itemForEdit?.purchaseAccount || null}
                                                            searching={true}
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="">
                                                        <Global_textarea_input
                                                            errors={errors}
                                                            label={'Purchase info'}
                                                            rows={'4'}
                                                            cols={'30'}
                                                            defaultValue={itemForEdit?.purchasing_info || ''}
                                                            label_style={'dark:text-white  text-black text-[14px] font-[600]'}
                                                            name={'purchasing_info'}
                                                            placeholder={'Description on purchase forms'}
                                                            register={register}
                                                            validation={false}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </AnimateHeight>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3rd section end */}

                    {/* 4th section start */}

                    {/* 4th section end */}

                    {/* submit start */}
                    <div className="sticky bottom-0  w-full bg-[#F1F2F3] p-2 dark:bg-black ">
                        <div className="flex items-center justify-between">
                            <button onClick={()=> reset()} className="btn btn-danger cursor-pointer shadow-none">Clear</button>
                            <Dynamic_btn loading={mutation.isPending} disabled={mutation.isPending} text={'Save'} type={'submit'} />
                        </div>
                    </div>

                    {/* submit  end */}
                </form>
            </div>
        </>
    );
};

export default Create_product;
