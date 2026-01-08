'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

import { toast } from 'sonner';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Loader from '../../global/Loder/Loader';
import { useParams, useRouter } from 'next/navigation';
import Advance_customer_dropdown from '../../customers/advance_dropdowns/Advance_customer_dropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { back_svg, bigplus, DropDownDownArrow, helpline_svg, invoicesvg, settings_svg, shareIcon, uploadd } from '../../global/SVGS/AllSvgs';
import ExpenseList from './child_components/ExpenseList';
import AccountsDropdown from '../../chart_of_accounts/child_components/AccountsDropdown';
import Advance_accounts_dropdown from '../../chart_of_accounts/child_components/advance/Advance_accounts_dropdown';
import { add_expense_api_path, edit_expense_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import selected_chart_of_account_hook from '@/books-utilities/context/chart_of_accounts_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import File_upload_input from '../../invoices/create_invoice/file_input/File_upload_input';
import Record_mileage_form_component from './child_components/mileage_components/Record_mileage_form_component';
import GlobalDropdown_advance from '@/components/global/GlobalDropdown_advance';
import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';
import mileage_rate_hook from '@/books-utilities/context/mileage_rate';
import current_company_hook from '@/books-utilities/context/current_company_states';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import { useSearchParams } from 'next/navigation';

import { add_bulk_expenses_path, expenses_path } from '../../../links/ALL_links';
import { My_Link } from '../../global/Link_component/My_Link';
import Advance_supplier_dropdown from '../../suppliers/advance_dropdowns/Advance_supplier_dropdown';
import { books_starting_path } from '@/components/module_paths';
import Global_date_input from '@/components/global/Global_date_input';
import main_url_hook from '@/books-utilities/context/main_url_states';
import Bluebtn from '../../global/Bluebtn';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Dynamic_btn from '../../global/Dynamic_btn';
import DynamicLinkCover from '../../global/Link_component/DynamicLinkCover';
import Dots_svg from '../../global/Special_svgs/Dots_svg';
import Cross_svg from '../../global/Special_svgs/Cross_svg';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import SelectCountry from '../../../../components/global/SelectCountry';
import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';
import Currency_dropdown_rhf from '../../global/Currency_dropdown_rhf';
import selected_customer_hook from '@/books-utilities/context/customer_states';
import Exchange_rate_dropdown from '../../custom_dropdowns/exchange_rate_dropdowns/Exchange_rate_dropdown';

import get_org_chart_of_accounts_hook from '@/books-utilities/context/Get_org_chart_of_accounts_states';
import { number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';

import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import GlobalDopdown_ultra from '@/components/global/GlobalDopdown_ultra';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import GlobalAmountWithCurrencyComponent from '../../global/GlobalAmountWithCurrencyComponent';
import { expense_main_accounts, paid_through_main_accounts, vehicle_types } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import GlobalFileUploaderlg from '@/components/global/GlobalFileUploaderlg';
import AdvanceEmployeeDropdown from '../../employees/dropdowns/AdvanceDropdowns/AdvanceEmployeeDropdown';
// import { taxes } from '@/books-utilities/utils/drop_down_options/dropdown_options';

const Main_addnew_expense = ({ expense_to_edit_ssr, edit }) => {
    // console.log(expense_to_edit_ssr)
    const { start_routing } = custom_router_hook();
    const company_taxes = company_taxes_hook();

    const router = useRouter();
    const params = useParams();

    const searchParams = useSearchParams();
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    // Check if 'mileage=true' is in the URL query parameters initially
    const initialMileageState = searchParams.get('mileage') === 'true';
    const [isMileage, setIsMileage] = useState(initialMileageState);
    const [is_record_mileage, setIs_record_mileage] = useState(isMileage);

    const taxes = company_taxes;

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const form_obj = { register, handleSubmit, watch, setValue, reset, errors };

    let expense_account_field = 'expense_account';
    let expense_amount_field = 'expense_amount';
    let expense_tax_field = 'selected_tax';
    let vehicle_type_field = 'vehicle_type';
    let watchTax = watch(expense_tax_field);
    let watchExpenseAmount = watch(expense_amount_field);

    function createEmptyRow() {
        return { account_id: null, account_name: '', tax_id: null, tax_value: 0, amount: 0, notes: '' };
    }

    const [rows, setRows] = useState([createEmptyRow()]);
    const [mileage_rows, setMileage_rows] = useState([createEmptyRow()]);
    const [subTotal, setSubTotal] = useState(0);
    const [totalTax, setTotalTax] = useState(0);
    const [selected_file, set_selected_file] = useState([]);
    const [showBreakdown, setShowBreakdown] = useState(true);

    const { selected_chart_of_account } = selected_chart_of_account_hook();
    const { selected_customer } = selected_customer_hook();

    const [expense_to_edit, setExpense_to_edit] = useState(null);

    const [fetchedFiles, setFetchedFiles] = useState([]);
    const [files, setFiles] = useState({
        newFile: [],
        deletedFile: [],
    });

    useEffect(() => {
        if (!expense_to_edit && expense_to_edit_ssr) {
            setExpense_to_edit(expense_to_edit_ssr);
            const expense_list = expense_to_edit_ssr?.expense_lists;
            const expense_list_length = expense_list?.length;
            if (expense_to_edit_ssr?.is_record_mileage) {
                setIs_record_mileage(true);
            } else if (expense_list_length == 1) {
                setShowBreakdown(true);
                setValue(expense_amount_field, expense_list[0]?.amount);
                setValue(expense_tax_field, expense_list[0]?.tax);
            } else if (expense_list_length > 1) {
                setShowBreakdown(false);
                const new_expense_list = expense_list.map((data) => {
                    let setobj = {
                        account_name: data?.chart_of_account?.account_name || '',
                        account_id: data?.chart_of_account?.id || data?.account_id || null,
                        tax_id: data.tax?.id || null,
                        tax_value: data.tax?.value || 0,
                        amount: data?.amount || 0,
                        notes: data?.notes || '',
                    };
                    return setobj;
                });
                setRows(new_expense_list);
            }
        }
    }, [expense_to_edit_ssr]);

    useEffect(() => {
        if (expense_to_edit_ssr && expense_to_edit_ssr?.expense_files?.length) {
            setFetchedFiles(expense_to_edit_ssr?.expense_files);
        }
    }, [expense_to_edit_ssr?.expense_files]);

    const { main_url } = main_url_hook();

    // console.log(expense_to_edit)

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            if (data?.payload?.expense_id) {
                if (edit) {
                    toast.success(`Your expense is updated`);
                    const path = `${main_url}${expenses_path}/${data?.payload?.expense_id}`;
                    start_routing(path, 'replace');
                } else {
                    toast.success(`Your expense is created`);
                    const path = `${data?.payload?.expense_id}`;
                    start_routing(path, 'replace');
                }
            }

            router.refresh();
        },
    });

    const { current_mileage_rate } = mileage_rate_hook();
    const { current_company } = current_company_hook();
    // console.log(current_company)

    const onSubmit = async (data) => {
        data.currency = current_company?.base_currency;

        data.expenses = rows;
        data.sub_total = subTotal;
        data.total_tax = totalTax;
        data.total_amount = subTotal + totalTax;

        if (showBreakdown) {
            let taxvalue = data?.selected_tax?.value ? Number(data?.selected_tax?.value) : 0;
            let total_tax = (data?.expense_amount * taxvalue) / 100;
            data.sub_total = data?.expense_amount;
            data.total_tax = total_tax;
            data.total_amount = data?.expense_amount + total_tax;
            data.expenses = [
                {
                    account_id: data?.expense_account?.id,
                    account_name: data?.expense_account?.account_name,
                    tax_id: data?.selected_tax?.id,
                    tax_value: taxvalue,
                    amount: data?.expense_amount,
                    notes: '',
                },
            ];
        }

        if (is_record_mileage) {
            data.mileage_rate = current_mileage_rate;
            // const selected_tax = taxes.find((option) => (option?.key || option?.id) == data.tax_id);
            data.tax_id = data?.selected_tax?.id;
            data.total_tax = (data?.mileage_amount / 100) * data?.selected_tax?.value || 0;
            data.sub_total = data?.mileage_amount || 0;
            data.total_amount = data.total_tax + data.sub_total;

            let obj = mileage_rows[0];

            data.expenses = [{ ...obj, tax_id: data?.tax_id, amount: data?.mileage_amount, tax_value: data?.selected_tax?.value }];
            data.is_record_mileage = true;
            data.mileage_unit = 'miles';
            // console.log(data);
        }

        const formData = new FormData();

        if (expense_to_edit && files?.deletedFile?.length > 0) {
            data.deletedFiles = files?.deletedFile;
        }

        // Append each file to the form data
        Array.from(files?.newFile).forEach((file) => {
            formData.append('files', file); // 'files' should match the backend multer field name
        });

        formData.append('expense_data', JSON.stringify(data));
        if (edit) {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${edit_expense_api_path}/${expense_to_edit?.id}`,
                payload: formData,
            });
        } else {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${add_expense_api_path}`,
                payload: formData,
            });
        }
    };

    const default_date = () => {
        if (expense_to_edit_ssr?.date) {
            return new Date(expense_to_edit_ssr?.date).toISOString().substr(0, 10);
        } else {
            return new Date().toISOString().substr(0, 10);
        }
    };

    // const { org_chartofaccounts } = get_org_chart_of_accounts_hook();
    // console.log(org_chartofaccounts)

    // console.log(rows);

    const [countryDetail, setcountryDetail] = useState(null);

    const tesco = ['Tesco', 'Tesco'];

    const expaccount = ['1', '2'];

    const pay = ['Business Money', 'Personal Money'];
    const asign = ['123456789', '123456789'];

    const report = [];
    const percent = ['10%', '20%', '30%', '40%'];
    const [image, setImage] = useState(null);
    const fileInputRef = useRef(null);

    // Function to handle file selection
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setImage(imageUrl);
        }
    };

    // Function to trigger file input click
    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    // Handle tab click and update query parameters
    const handleTabClick = (isMileageTab) => {
        setIsMileage(isMileageTab);
        setIs_record_mileage(isMileageTab);

        const newParams = new URLSearchParams(searchParams.toString());
        if (isMileageTab) {
            newParams.set('mileage', 'true');
        } else {
            newParams.delete('mileage');
        }

        const path = `?${newParams.toString()}`;
        start_routing(path, 'push');
    };

    return (
        <>
            <div>
                {/* <MainFormAlert eventCurrentState={isFormModified} ErrorMessage={'Are you sure you want to leave?'} /> */}

                {/* <div className="m-auto mt-4 max-w-[95%]">
                    <div className="mx-4">
                        <button onClick={() => handleTabClick(false)} className={`tab-button ${!isMileage ? 'active' : ''}`}>
                            Record Expense
                        </button>
                        <button onClick={() => handleTabClick(true)} className={`tab-button ${isMileage ? 'active' : ''}`}>
                            Record Mileage
                        </button>
                        <DynamicLinkCover link={main_url + add_bulk_expenses_path}>
                            <button className="tab-button">Add Bulk</button>
                        </DynamicLinkCover>

                        <style jsx>{`
                            .tab-button {
                                padding: 10px 20px;
                                margin: 5px;
                                border: 1px solid #ccc;
                                border-radius: 8px;
                                background-color: #f9f9f9;
                                cursor: pointer;
                                transition: background-color 0.3s ease;
                            }
                            .tab-button:hover {
                                background-color: #e0e0e0;
                            }
                            .active {
                                font-weight: bold;
                                color: white;
                                background-color: #0070f3;
                                border-color: #0070f3;
                            }
                        `}</style>
                    </div>
                </div> */}

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    // onChange={handleFormEventLister}
                >
                    <div className="m-auto mt-10 max-w-[90%]">
                        {/* first form start */}
                        <div className=" mb-14 grid grid-cols-1 gap-4 xl:grid-cols-2">
                            <div className=" dark: w-[99%] rounded-[6px] bg-light_bg_grey  px-5 py-7 shadow-sm dark:bg-black">
                                {/* <div className="mb-5 flex items-center gap-3 ">
                                <span className="flex items-center gap-3">
                                    Get paid faster!
                                    {shareIcon}
                                </span>
                                <img src="/books/images/payments.png" className="w-[200px] " alt="" />
                            </div> */}

                                <div className="grid grid-cols-1 gap-5  md:grid-cols-2 xl:grid-cols-3">
                                    <div className="h-fit">
                                        <Global_date_input
                                            errors={errors}
                                            label={`Date*`}
                                            label_style={' dark:text-white text-[14px] font-[600]'}
                                            name={'date'}
                                            defaultValue={default_date()}
                                            register={register}
                                            validation={true}
                                            type={'date'}
                                        />
                                    </div>
                                      <div className="mt-1">
                                        <>
                                            <Advance_supplier_dropdown
                                                label={'Supplier'}
                                                name={'supplier_id'}
                                                register={register}
                                                validation={false}
                                                errors={errors}
                                                placeholder={'Select or add a supplier'}
                                                setValue={setValue}
                                                label_style={'dark:text-white text-black text-[14px] font-[600]'}
                                                options={[]}
                                                defaultValue={expense_to_edit?.supplier || ''}
                                                searching={true}
                                                maxWidthOfDropDown="w-[300px]"
                                            />
                                        </>
                                    </div>
                                    <div>
                                        {!is_record_mileage && showBreakdown ? (
                                            <Advance_accounts_dropdown
                                                label={'Expense Account'}
                                                name={expense_account_field}
                                                register={register}
                                                validation={true}
                                                fieldstoselect={['id', 'account_name']}
                                                errors={errors}
                                                placeholder={'Select an account'}
                                                setValue={setValue}
                                                filter_accounts={expense_main_accounts}
                                                label_style={'dark:text-white text-[14px] font-[600]'}
                                                defaultValue={expense_to_edit?.expense_lists[0]?.chart_of_account || ''}
                                                searching={true}
                                            />
                                        ) : null}
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <Global_textarea_input
                                    label_style={"font-[600]"}
                                        className={'form-input rounded-[6px] border  bg-white p-2 dark:border-dark dark:bg-transparent'}
                                        errors={errors}
                                        label={'Description'}
                                        name={'desc'}
                                        rows={'2'}
                                        cols={'20'}
                                        placeholder={'What was it for ?'}
                                        register={register}
                                    />
                                </div>

                                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                                    <div>
                                        <GlobalDropdown
                                            label={'How did you pay?'}
                                            label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                            name={'paid_by'}
                                            register={register}
                                            errors={errors}
                                            validation={false}
                                            placeholder={'Business Money'}
                                            setValue={setValue}
                                            options={pay}
                                            defaultValue={pay[0]}
                                            searching={true}
                                        />
                                    </div>
                                    <div className="h-fit">
                                        <Advance_accounts_dropdown
                                            label={'Paid via'}
                                            name={'paid_through_account_id'}
                                            register={register}
                                            validation={true}
                                            errors={errors}
                                            placeholder={'Select an account'}
                                            setValue={setValue}
                                            filter_accounts={paid_through_main_accounts}
                                            label_style={'dark:text-white text-[14px] font-[600]'}
                                            options={[]}
                                            defaultValue={expense_to_edit?.chart_of_account || ''}
                                            searching={true}
                                        />
                                    </div>
                                     <div>
                                        <Advance_customer_dropdown
                                            label={'Customer Name'}
                                            name={'customer_id'}
                                            register={register}
                                            validation={false}
                                            errors={errors}
                                            placeholder={'Select Customer'}
                                            setValue={setValue}
                                            label_style={'dark:text-white  text-[14px] font-[600] '}
                                            defaultValue={expense_to_edit?.customer || ''}
                                            searching={true}
                                            hide_add_buttons={false}
                                            hide_details={true}
                                            maxWidthOfDropDown="w-[300px]"
                                        />
                                    </div>
                                 
                                </div>

                                <div className="mt-4 grid grid-cols-1 gap-5  md:grid-cols-2 xl:grid-cols-3">
                                   
                                    <div>
                                        <GlobalDropdown
                                            label={'Reporting Tags:'}
                                            label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                            name={'associate_tags'}
                                            register={register}
                                            errors={errors}
                                            validation={false}
                                            placeholder={'Associate Tags'}
                                            setValue={setValue}
                                            options={report}
                                            defaultValue={report[0]}
                                            searching={true}
                                        />
                                    </div>
                                    <div>
                                        {is_record_mileage ? (
                                            <>
                                                <AdvanceEmployeeDropdown
                                                    label={'Employee'}
                                                    name="employee"
                                                    label_style={'text-[14px]'}
                                                    setValue={setValue}
                                                    watch={watch}
                                                    register={register}
                                                    placeholder={'Select Employee'}
                                                    fieldstoshow={'name'}
                                                    defaultValue={expense_to_edit?.employee || ''}
                                                    validation={true}
                                                    errors={errors}
                                                />
                                            </>
                                        ) : null}
                                    </div>
                                    <div>
                                        {is_record_mileage ? (
                                            <>
                                                <GlobalDropdown
                                                    label={'Vehicle Type'}
                                                    name={vehicle_type_field}
                                                    register={register}
                                                    errors={errors}
                                                    validation={true}
                                                    placeholder={''}
                                                    defaultValue={watch(vehicle_type_field) || ''}
                                                    setValue={setValue}
                                                    options={vehicle_types}
                                                />
                                            </>
                                        ) : null}
                                    </div>
                                </div>

                                <div className="mt-4 flex w-full flex-wrap  gap-6 md:flex-nowrap">
                                    <div className="flex items-center gap-3">
                                        <div className="text-[14px] font-[600] dark:text-dark-light">Invoiceable</div>

                                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                            <input
                                                {...register('is_billable')}
                                                defaultValue={expense_to_edit?.is_billable}
                                                type="checkbox"
                                                className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                id="custom_switch_checkbox1"
                                            />
                                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                        </label>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="text-[14px] font-[600] dark:text-dark-light">This transaction is applicable for reverse charge</div>
                                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                            <input type="checkbox" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" id="custom_switch_checkbox1" />
                                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div className="flex w-full flex-col items-center justify-center rounded-[6px] bg-white p-4 shadow-sm dark:bg-black">
                                {/* Clickable Upload Button */}
                                {/* {!image && (
                                    <div onClick={handleUploadClick} className="flex cursor-pointer flex-col items-center">
                                        <div className="bg-blue-500 rounded-lg p-4 text-white">{uploadd} Upload Receipt(s)</div>
                                    </div>
                                )} */}

                                {/* Hidden File Input */}
                                {/* <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} /> */}

                                {/* Display Selected Image */}
                                {/* {image && (
                                    <div className="mt-4">
                                        <img src={image} alt="Uploaded Preview" className="h-80 w-80 rounded-md object-contain" />
                                    </div>
                                )} */}

                                <GlobalFileUploaderlg files={files} setFiles={setFiles} fetchedFiles={fetchedFiles} setFetchedFiles={setFetchedFiles} />
                            </div>
                        </div>
                        {/* first form end */}

                        {!is_record_mileage ? (
                            <>
                                {showBreakdown ? (
                                    <div className="w-full max-w-[600px] rounded-[6px]  bg-white p-4 shadow-sm dark:bg-black">
                                        <div onClick={() => setShowBreakdown(false)} className="flex w-fit cursor-pointer items-center gap-2 p-1">
                                            {bigplus}
                                            <h2 className="text-[14px] text-primary">Breakdown</h2>
                                        </div>

                                        {/* <div className="mt-5 flex items-center justify-between">
                                            <h2 className="text-[12px] font-semibold">Expense Amount</h2>

                                            <div className="mt-1 flex w-fit items-center gap-3 rounded-[5px]  border  bg-[#EFF0F6] dark:bg-black">
                                                <span className="block rounded-l-[6px] px-3  py-2 text-[14px] ">{getCurrencySymbol(current_company?.base_currency) || ''}</span>
                                                <input
                                                    type="number"
                                                    className="form-input rounded-r-[6px]  px-5 py-2 font-helvatica text-[13px]  dark:bg-dark dark:text-white"
                                                    {...register(expense_amount_field, number_validation_required)}
                                                />
                                            </div>
                                        </div> */}

                                        <div className="mb-2 mt-4 flex justify-between p-2">
                                            <p className="font-helvatica text-[14px] font-[600] text-black dark:text-white">Expense Amount</p>
                                            <div className="flex w-[125px] items-center  gap-3 overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                                                <span className="block rounded-l-md  py-1 pl-2 text-[14px]">{getCurrencySymbol(current_company?.base_currency) || ''}</span>

                                                <input
                                                    {...register(expense_amount_field, number_validation_required)}
                                                    placeholder='0'
                                                    className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-8 flex flex-wrap items-center  justify-between gap-2 ">
                                            <div className="">
                                                <h2 className="text-[14px] ">VAT Summary</h2>

                                                <div className="mt-2 flex items-center gap-2">
                                                    <div className="text-[14px] font-semibold text-[#888EA8]">Vat inclusive</div>
                                                    <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                            id="custom_switch_checkbox1"
                                                        />
                                                        <span className="block h-full rounded-full border border-[#adb5bd]  before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                    </label>
                                                </div>
                                            </div>

                                            <div className="flex items-center  gap-4">
                                                <div className="w-[200px]">
                                                    <GlobalDopdown_ultra
                                                        name={expense_tax_field}
                                                        register={register}
                                                        field_to_show={'name'}
                                                        validation={false}
                                                        errors={errors}
                                                        placeholder={'Select tax'}
                                                        setValue={setValue}
                                                        defaultValue={watch(expense_tax_field)}
                                                        options={taxes}
                                                    />
                                                </div>

                                                <div>
                                                    <GlobalAmountWithCurrencyComponent value={(watchExpenseAmount * Number(watchTax?.value || 0)) / 100} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-5 w-full border-t"></div>

                                        <div className="mt-5 flex items-center justify-between">
                                            <h2 className="text-[14px] font-bold">Total Amount</h2>

                                            <GlobalAmountWithCurrencyComponent
                                                className={'bg-primary text-white'}
                                                value={(watchExpenseAmount * Number(watchTax?.value || 0)) / 100 + watchExpenseAmount}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-full p-2">
                                        <div className="flex flex-wrap items-center justify-between md:flex-nowrap">
                                            <div onClick={() => setShowBreakdown(true)} className="flex w-fit cursor-pointer items-center  gap-1 p-1">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
                                                    <path d="M10.0083 4.87695L6.0083 8.87695L10.0083 12.877" stroke="#4361EE" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <h2 className="text-primary">Switch to simple Form</h2>
                                            </div>

                                            {/* <div className="flex items-center">
                                                <div className="flex w-[300px] items-center gap-2">
                                                    <p className="whitespace-nowrap text-[11px] text-black dark:text-white md:text-[13px]">
                                                        {selected_customer?.currency ? <> Expense Currency:</> : <>Expense Currency:</>}
                                                    </p>
                                                    <Currency_dropdown_rhf
                                                        searching={true}
                                                        register={register}
                                                        name={'customer_currency'}
                                                        validation={true}
                                                        errors={errors}
                                                        setValue={setValue}
                                                        watch={watch}
                                                        input={false}
                                                    />
                                                </div>
                                                {selected_customer?.currency ? (
                                                    <>
                                                        <div className="flex items-center border-x border-slate-300 px-1">
                                                            <p className="mx-1 text-[11px] text-light_black dark:text-white md:text-[13px]">{selected_customer?.currency}saasada</p>=
                                                            <p className="mx-1 text-[11px] text-light_black dark:text-white md:text-[13px]">1 {current_company?.base_currency}</p>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <></>
                                                )}

                                                <div className="mx-2 cursor-pointer px-1">
                                                    <Exchange_rate_dropdown />
                                                </div>

                                                {
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="none">
                                                        <path
                                                            d="M5.22388 9.85572C3.95376 9.85572 2.87779 9.41523 1.99594 8.53425C1.11453 7.65284 0.673828 6.5773 0.673828 5.30762C0.673828 4.03794 1.11453 2.96196 1.99594 2.07968C2.87735 1.1974 3.95333 0.756049 5.22388 0.755615C5.99652 0.755615 6.71998 0.939134 7.39425 1.30617C8.06809 1.67321 8.61128 2.18563 9.02382 2.84344V0.755615H9.67383V4.15515H6.27429V3.50515H8.67932C8.34045 2.8573 7.86421 2.34532 7.2506 1.96918C6.63699 1.59304 5.96142 1.40519 5.22388 1.40562C4.14053 1.40562 3.21969 1.78479 2.46135 2.54314C1.70301 3.30148 1.32384 4.22232 1.32384 5.30567C1.32384 6.38901 1.70301 7.30985 2.46135 8.0682C3.21969 8.82654 4.14053 9.20571 5.22388 9.20571C6.05805 9.20571 6.81098 8.96737 7.48265 8.4907C8.15433 8.01403 8.62558 7.38569 8.89642 6.60568H9.58673C9.29986 7.57896 8.75515 8.36395 7.95261 8.96066C7.15007 9.55736 6.24049 9.85572 5.22388 9.85572Z"
                                                            fill="#888EA8"
                                                        />
                                                    </svg>
                                                }
                                            </div> */}
                                        </div>

                                        <>
                                            <div className="mt-4 w-full">
                                                <ExpenseList
                                                    rows={rows}
                                                    setRows={setRows}
                                                    subTotal={subTotal}
                                                    setSubTotal={setSubTotal}
                                                    totalTax={totalTax}
                                                    setTotalTax={setTotalTax}
                                                    createEmptyRow={createEmptyRow}
                                                />
                                            </div>
                                        </>
                                    </div>
                                )}
                            </>
                        ) : null}

                        {is_record_mileage && (
                            <>
                                <Record_mileage_form_component form_obj={form_obj} expense_to_edit={expense_to_edit} />
                            </>
                        )}
                        {/* <div className="w-[90%] px-5 py-3 md:w-[70%]">
                        <File_upload_input set_selected_file={set_selected_file} selected_file={selected_file} />
                    </div> */}
                    </div>

                    {/* last form end */}
                    <div className="sticky bottom-[1px] mt-20 w-full bg-[#F1F2F3] dark:bg-black ">
                        <div className=" mx-auto flex w-[90%]  flex-wrap items-center justify-center gap-4 p-3 py-5 md:flex-nowrap  md:justify-between">
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        start_routing('', 'back');
                                    }}
                                    disabled={mutation?.isPending || false}
                                    className="rounded-md border border-[#E7515A] bg-[#E7515A]  px-4 py-2 font-helvatica text-[14px] text-white"
                                >
                                    Discard
                                </button>
                            </div>

                            <div className="cursor-pointer text-[14px] font-bold text-primary">Save draft</div>

                            <div className="flex flex-wrap gap-4 md:flex-nowrap">
                                {/* <div className="inline-flex">
                                    <button type="submit" className="btn btn-primary ltr:rounded-r-none rtl:rounded-l-none">
                                        Approve
                                    </button>
                                    <div className="dropdown">
                                        <Dropdown
                                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                            btnClassName="btn dropdown-toggle btn-primary ltr:rounded-l-none rtl:rounded-r-none border-l-[#4468fd] before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block before:border-t-white-light h-full"
                                            button={<span className="sr-only">Toggle dropdown</span>}
                                        >
                                            <ul className="!min-w-[170px]">
                                                <li>
                                                    <button type="button">Save and new</button>
                                                </li>
                                                <li>
                                                    <button type="button">Save and close</button>
                                                </li>
                                                <li>
                                                    <button type="button">Save and share</button>
                                                </li>
                                            </ul>
                                        </Dropdown>
                                    </div>
                                </div> */}

                                <div className="inline-flex">
                                    <Dynamic_btn loading={mutation.isPending} disabled={mutation.isPending} type={'submit'} text={'Submit'} />
                                    {/* {mutation?.isPending ? (
                                        <WheelLoaderIcon className="h-5 w-5" />
                                    ) : (
                                        <>
                                            <button type="submit" className="btn btn-primary ltr:rounded-r-none rtl:rounded-l-none">
                                                Submit
                                            </button>
                                            <div className="dropdown">
                                                <Dropdown
                                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                    btnClassName="btn dropdown-toggle btn-primary ltr:rounded-l-none rtl:rounded-r-none border-l-[#4468fd] before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block before:border-t-white-light h-full"
                                                    button={<span className="sr-only">Toggle dropdown</span>}
                                                >
                                                    <ul className="!min-w-[170px]">
                                                        <li>
                                                            <button type="submit">Save and new</button>
                                                        </li>
                                                        <li>
                                                            <button type="submit">Save and close</button>
                                                        </li>
                                                        <li>
                                                            <button type="submit">Save and share</button>
                                                        </li>
                                                    </ul>
                                                </Dropdown>
                                            </div>
                                        </>
                                    )} */}
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
};

export default Main_addnew_expense;
