'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'sonner';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Loader from '../../global/Loder/Loader';
import { useParams, useRouter } from 'next/navigation';
import Advance_customer_dropdown from '../../customers/advance_dropdowns/Advance_customer_dropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { shareIcon } from '../../global/SVGS/AllSvgs';
import ExpenseList from './child_components/ExpenseList';
import AccountsDropdown from '../../chart_of_accounts/child_components/AccountsDropdown';
import Advance_accounts_dropdown from '../../chart_of_accounts/child_components/advance/Advance_accounts_dropdown';
import { add_expense_api_path, edit_expense_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import selected_chart_of_account_hook from '@/books-utilities/context/chart_of_accounts_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
// import File_upload_input from '../../create_invoice/file_input/File_upload_input';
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
// import { taxes } from '@/books-utilities/utils/drop_down_options/dropdown_options';

const Main_addnew_expense_old = ({ expense_to_edit_ssr, edit }) => {
    const { start_routing } = custom_router_hook();
    const router = useRouter();
    const params = useParams();

    const searchParams = useSearchParams();

    // Check if 'mileage=true' is in the URL query parameters initially
    const initialMileageState = searchParams.get('mileage') === 'true';
    const [isMileage, setIsMileage] = useState(initialMileageState);
    const [is_record_mileage, setIs_record_mileage] = useState(isMileage);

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

    // console.log(is_record_mileage);

    const company_taxes = company_taxes_hook();
    // console.log(company_taxes)
    const taxes = company_taxes;

    // console.log()

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const form_obj = { register, handleSubmit, watch, setValue, reset, errors };

    function createEmptyRow() {
        return { account_id: null, account_name: '', tax_id: null, tax_value: 0, amount: 0, notes: '' };
    }

    const [rows, setRows] = useState([createEmptyRow()]);
    const [mileage_rows, setMileage_rows] = useState([createEmptyRow()]);
    const [subTotal, setSubTotal] = useState(0);
    const [totalTax, setTotalTax] = useState(0);
    const [selected_file, set_selected_file] = useState([]);

    const { selected_chart_of_account } = selected_chart_of_account_hook();
    // console.log(rows);

    // satte for a expense to edit
    const [expense_to_edit, setExpense_to_edit] = useState(null);

    useEffect(() => {
        if (!expense_to_edit && expense_to_edit_ssr) {
            setExpense_to_edit(expense_to_edit_ssr);
            const expense_list = expense_to_edit_ssr?.expense_lists;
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
    }, [expense_to_edit_ssr]);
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
        data.paid_through_account_name = selected_chart_of_account?.account_name;

        if (is_record_mileage) {
            data.mileage_rate = current_mileage_rate;
            // const selected_tax = taxes.find((option) => (option?.key || option?.id) == data.tax_id);
            data.tax_id = data?.selected_tax?.id;

            data.total_tax = (data?.mileage_amount / 100) * data?.selected_tax?.value || 0;
            data.sub_total = data?.mileage_amount || 0;
            data.total_amount = data.total_tax + data.sub_total;

            let obj = mileage_rows[0];

            data.expenses = [{ ...obj, tax_id: data?.tax_id, amount: data?.mileage_amount }];
            data.is_record_mileage = true;
            // console.log(data);
        }

        const formData = new FormData();

        // Append each file to the form data
        Array.from(selected_file).forEach((file) => {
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

    // console.log(rows);

    return (
        <>
            <div>
                {/* <MainFormAlert eventCurrentState={isFormModified} ErrorMessage={'Are you sure you want to leave?'} /> */}

                <div className="m-auto max-w-[95%]">
                    <div className="mx-4">
                        <button onClick={() => handleTabClick(false)} className={`tab-button ${!isMileage ? 'active' : ''}`}>
                            Record Expense
                        </button>
                        <button onClick={() => handleTabClick(true)} className={`tab-button ${isMileage ? 'active' : ''}`}>
                            Record Mileage
                        </button>
                        <button className="tab-button">
                            <My_Link href={add_bulk_expenses_path} text={'Add Bulk'} />
                        </button>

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
                </div>
                <form
                    className="m-auto max-w-[95%]"
                    onSubmit={handleSubmit(onSubmit)}
                    // onChange={handleFormEventLister}
                >
                    {/* first form start */}
                    <div className="my-10 mb-14 grid grid-cols-1 gap-10 md:grid-cols-2">
                        <div className="w-full">
                            <div className="m-2 p-3 ">
                                <Advance_customer_dropdown
                                    label={'Customer'}
                                    name={'customer_id'}
                                    register={register}
                                    validation={false}
                                    errors={errors}
                                    placeholder={'Find a customer '}
                                    setValue={setValue}
                                    label_style={'dark:text-white  text-[14px] font-[400] '}
                                    options={[]}
                                    defaultValue={expense_to_edit?.customer || ''}
                                    searching={true}
                                />
                            </div>
                        </div>

                        <div className=" dark: w-[99%] rounded-xl border border-slate-50 bg-white  px-5  py-7 shadow-sm  dark:bg-black ">
                            <div className="mb-5 flex items-center gap-3 ">
                                <span className="flex items-center gap-3">
                                    Get paid faster!
                                    {shareIcon}
                                </span>
                                <img src="/books/images/payments.png" className="w-[200px] " alt="" />
                            </div>
                            <div className="grid grid-cols-2 gap-5 ">
                                <div className="h-fit">
                                    <Global_date_input
                                        errors={errors}
                                        label={`Date*`}
                                        label_style={' dark:text-white text-[14px] font-[400]'}
                                        name={'date'}
                                        defaultValue={default_date()}
                                        register={register}
                                        validation={true}
                                        type={'date'}
                                    />
                                </div>
                                <div className="h-fit">
                                    <Advance_accounts_dropdown
                                        label={'Paid through*'}
                                        name={'paid_through_account_id'}
                                        register={register}
                                        validation={true}
                                        errors={errors}
                                        placeholder={'Select an account'}
                                        setValue={setValue}
                                        label_style={'dark:text-white text-[14px] font-[400]'}
                                        options={[]}
                                        defaultValue={expense_to_edit?.chart_of_account || ''}
                                        searching={true}
                                    />
                                </div>
                            </div>
                            <div className="py-3">
                                <Advance_supplier_dropdown
                                    label={'Supplier'}
                                    name={'supplier_id'}
                                    register={register}
                                    validation={false}
                                    errors={errors}
                                    placeholder={'Select or add a supplier'}
                                    setValue={setValue}
                                    label_style={'dark:text-white text-black text-[14px] font-[400]'}
                                    options={[]}
                                    defaultValue={expense_to_edit?.supplier || ''}
                                    searching={true}
                                />
                            </div>
                        </div>
                    </div>
                    {/* first form end */}

                    <div className="w-full p-2">
                        {is_record_mileage ? (
                            <>
                                {' '}
                                <Record_mileage_form_component form_obj={form_obj} />
                            </>
                        ) : (
                            <>
                                <ExpenseList
                                    rows={rows}
                                    setRows={setRows}
                                    subTotal={subTotal}
                                    setSubTotal={setSubTotal}
                                    totalTax={totalTax}
                                    setTotalTax={setTotalTax}
                                    createEmptyRow={createEmptyRow}
                                />
                            </>
                        )}
                    </div>

                    <div className="w-[90%] px-5 py-3 md:w-[70%]">
                        {/* <File_upload_input set_selected_file={set_selected_file} selected_file={selected_file} /> */}
                    </div>

                    {/* last form end */}
                    <div className="bg-pink dark:bg-dark">
                        <div className="mx-auto flex max-w-[90%] items-center justify-between p-3">
                            <div className="flex items-center gap-3">
                                <button type="button" className="rounded-md border border-[#E7515A] bg-[#E7515A]  px-4 py-2 font-helvatica text-[14px] text-white">
                                    Cancel
                                </button>
                                <button type="button" className="rounded-md border border-[#E2A03F] bg-[#E2A03F]  px-4 py-2 font-helvatica text-[14px] text-black">
                                    Clear
                                </button>
                            </div>

                            <div className="md:text-md text-sm text-[#4361EE]">
                                <span className="cursor-pointer ">Preview {'   |   '}</span>
                                <span className="cursor-pointer ">Print{'   |   '}</span>
                                <span className="cursor-pointer ">Draft</span>
                            </div>

                            <div>
                                {mutation?.isPending ? (
                                    <Loader />
                                ) : (
                                    <button className="rounded-md border border-slate-400  bg-[#4361ee] px-4 py-2 font-helvatica text-[14px] text-white" type="submit">
                                        Save and Email
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
};

export default Main_addnew_expense_old;