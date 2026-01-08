'use client';
import Advance_customer_dropdown from '@/books-utilities/components/customers/advance_dropdowns/Advance_customer_dropdown';
import Currency_dropdown_rhf from '@/books-utilities/components/global/Currency_dropdown_rhf';
import { net_array, transaction_types, vat_treatments } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import Global_date_input from '@/components/global/Global_date_input';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import GlobalDropdown_advance from '@/components/global/GlobalDropdown_advance';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Journal_lists from './child_components/Journal_lists';
import { toast } from 'sonner';
import { useMutation } from '@tanstack/react-query';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { useRouter } from 'next/navigation';
import { create_journal_api_path, edit_manual_journals_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { manual_journals_page_path } from '@/books-utilities/links/ALL_links';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';
import GlobalRefIdInput from '@/components/global/GlobalRefIdInput';
import current_company_hook from '@/books-utilities/context/current_company_states';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
const Main_create_journal_form = ({ journal_to_edit_ssr, edit, default_ref_id_ssr }) => {
    const router = useRouter();
    const { start_routing } = custom_router_hook();
    const { current_company } = current_company_hook();
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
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
        return { account_id: null, account_name: '', tax_id: null, tax_value: 0, amount: 0, notes: '', debit_or_credit: '', customer_id: '', customer_name: '', is_credit: null };
    }

    const [rows, setRows] = useState([createEmptyRow()]);
    const [subTotal, setSubTotal] = useState(0);
    const [totalTax, setTotalTax] = useState(0);

    const [totalDebit, setTotalDebit] = useState(0);
    const [totalCredit, setTotalCredit] = useState(0);
    const [difference, setDifference] = useState(0);
    const [selected_file, set_selected_file] = useState([]);

    const [journal_to_edit, setJournal_to_edit] = useState(null);
    const { main_url } = main_url_hook();

    useEffect(() => {
        if (!journal_to_edit && journal_to_edit_ssr) {
            setJournal_to_edit(journal_to_edit_ssr);
            const expense_list = journal_to_edit_ssr?.manual_journals_lists;
            const new_journal_list = expense_list.map((data) => {
                let setobj = {
                    account_name: data?.chart_of_account?.account_name || '',
                    account_id: data?.chart_of_account?.id || data?.account_id || null,
                    customer_id: data?.contact?.id || data?.customer_id || null,
                    customer_name: data?.contact?.name || '',
                    tax_id: data.tax?.id || null,
                    tax_value: data.tax?.value || 0,
                    amount: data?.amount || 0,
                    notes: data?.notes || '',
                    debit_or_credit: data?.debit_or_credit || '',
                    is_credit: data?.is_credit || '',
                };
                return setobj;
            });
            setRows(new_journal_list);
        }
    }, [journal_to_edit_ssr]);

    // Update totals based on data
    const updateTotals = () => {
        let debit = 0;
        let credit = 0;

        rows.forEach((entry) => {
            if (entry.debit_or_credit === 'debit') {
                debit += entry.amount + entry.tax_value;
            } else if (entry.debit_or_credit === 'credit') {
                credit += entry.amount + entry.tax_value;
            }
        });

        setTotalDebit(debit);
        setTotalCredit(credit);
        setDifference(debit - credit);
    };

    useEffect(() => {
        updateTotals();
    }, [rows]);

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            if (data?.payload?.journal_id) {
                if (edit) {
                    const path = `${main_url}${manual_journals_page_path}/${data?.payload?.journal_id}`;
                    start_routing(path, 'replace');
                    toast.success(`Your Journal is updated`);
                } else {
                    const path = `${data?.payload?.journal_id}`;
                    start_routing(path, 'replace');
                    toast.success(`Your journal is created`);
                }
            }

            router.refresh();
        },
    });

    const onSubmit = (data) => {
        data.status = 'published';
        if (data.journal_type == false) {
            data.journal_type = 'both';
        }

        if (data.journal_type == true) {
            data.journal_type = 'cash';
        }
        if (difference != 0) {
            toast.error(`Credit and Debit should be Equal`);
            return;
        }

        data.journal_rows = rows;
        data.total_debit = totalDebit;
        data.total_credit = totalCredit;
        // console.log(data);

        const formData = new FormData();

        // Append each file to the form data
        Array.from(selected_file).forEach((file) => {
            formData.append('files', file); // 'files' should match the backend multer field name
        });

        formData.append('journal_data', JSON.stringify(data));
        if (edit) {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${edit_manual_journals_api_path}/${journal_to_edit?.id}`,
                payload: formData,
            });
            // toast.error('Edit flow in development');
        } else {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${create_journal_api_path}`,
                payload: formData,
            });
        }
    };

    const default_date = () => {
        if (journal_to_edit_ssr?.date) {
            return new Date(journal_to_edit_ssr?.date).toISOString().substr(0, 10);
        } else {
            return new Date().toISOString().substr(0, 10);
        }
    };

    return (
        <div className="m-auto mx-8">
            <h2 className="mt-6 text-[14px] font-semibold">
                <span className="text-primary">SmartHub</span> . Manual Journal
            </h2>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 rounded-md bg-white  p-4 px-6 py-7 shadow-cardbox dark:border-[#191e3a] dark:bg-black md:justify-between">
                <div className="flex items-center gap-2 dark:text-dark-light">
                    <svg height="24" width="24" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M7.5 0H19.5C20.2956 0 21.0587 0.316071 21.6213 0.87868C22.1839 1.44129 22.5 2.20435 22.5 3V18C22.5 18.7956 22.1839 19.5587 21.6213 20.1213C21.0587 20.6839 20.2956 21 19.5 21C19.5 21.7956 19.1839 22.5587 18.6213 23.1213C18.0587 23.6839 17.2956 24 16.5 24H4.5C3.70435 24 2.94129 23.6839 2.37868 23.1213C1.81607 22.5587 1.5 21.7956 1.5 21H3C3 21.3978 3.15804 21.7794 3.43934 22.0607C3.72064 22.342 4.10218 22.5 4.5 22.5H16.5C16.8978 22.5 17.2794 22.342 17.5607 22.0607C17.842 21.7794 18 21.3978 18 21V6C18 5.60218 17.842 5.22064 17.5607 4.93934C17.2794 4.65804 16.8978 4.5 16.5 4.5H4.5C4.10218 4.5 3.72064 4.65804 3.43934 4.93934C3.15804 5.22064 3 5.60218 3 6H1.5C1.5 5.20435 1.81607 4.44129 2.37868 3.87868C2.94129 3.31607 3.70435 3 4.5 3H16.5C17.2956 3 18.0587 3.31607 18.6213 3.87868C19.1839 4.44129 19.5 5.20435 19.5 6V19.5C19.8978 19.5 20.2794 19.342 20.5607 19.0607C20.842 18.7794 21 18.3978 21 18V3C21 2.60218 20.842 2.22064 20.5607 1.93934C20.2794 1.65804 19.8978 1.5 19.5 1.5H7.5C7.10218 1.5 6.72064 1.65804 6.43934 1.93934C6.15804 2.22064 6 2.60218 6 3H4.5C4.5 2.20435 4.81607 1.44129 5.37868 0.87868C5.94129 0.316071 6.70435 0 7.5 0Z"
                            fill="currentColor"
                        />
                        <path
                            d="M1.5 9V8.25C1.5 8.05109 1.57902 7.86032 1.71967 7.71967C1.86032 7.57902 2.05109 7.5 2.25 7.5C2.44891 7.5 2.63968 7.57902 2.78033 7.71967C2.92098 7.86032 3 8.05109 3 8.25V9H3.75C3.94891 9 4.13968 9.07902 4.28033 9.21967C4.42098 9.36032 4.5 9.55109 4.5 9.75C4.5 9.94891 4.42098 10.1397 4.28033 10.2803C4.13968 10.421 3.94891 10.5 3.75 10.5H0.75C0.551088 10.5 0.360322 10.421 0.21967 10.2803C0.0790176 10.1397 0 9.94891 0 9.75C0 9.55109 0.0790176 9.36032 0.21967 9.21967C0.360322 9.07902 0.551088 9 0.75 9H1.5ZM1.5 13.5V12.75C1.5 12.5511 1.57902 12.3603 1.71967 12.2197C1.86032 12.079 2.05109 12 2.25 12C2.44891 12 2.63968 12.079 2.78033 12.2197C2.92098 12.3603 3 12.5511 3 12.75V13.5H3.75C3.94891 13.5 4.13968 13.579 4.28033 13.7197C4.42098 13.8603 4.5 14.0511 4.5 14.25C4.5 14.4489 4.42098 14.6397 4.28033 14.7803C4.13968 14.921 3.94891 15 3.75 15H0.75C0.551088 15 0.360322 14.921 0.21967 14.7803C0.0790176 14.6397 0 14.4489 0 14.25C0 14.0511 0.0790176 13.8603 0.21967 13.7197C0.360322 13.579 0.551088 13.5 0.75 13.5H1.5ZM1.5 17.25V18H0.75C0.551088 18 0.360322 18.079 0.21967 18.2197C0.0790176 18.3603 0 18.5511 0 18.75C0 18.9489 0.0790176 19.1397 0.21967 19.2803C0.360322 19.421 0.551088 19.5 0.75 19.5H3.75C3.94891 19.5 4.13968 19.421 4.28033 19.2803C4.42098 19.1397 4.5 18.9489 4.5 18.75C4.5 18.5511 4.42098 18.3603 4.28033 18.2197C4.13968 18.079 3.94891 18 3.75 18H3V17.25C3 17.0511 2.92098 16.8603 2.78033 16.7197C2.63968 16.579 2.44891 16.5 2.25 16.5C2.05109 16.5 1.86032 16.579 1.71967 16.7197C1.57902 16.8603 1.5 17.0511 1.5 17.25Z"
                            fill="currentColor"
                        />
                    </svg>
                    <h2 className="text-[18px] font-bold ">New Manual Journal</h2>
                </div>
                {/* <h2 className="text-[14px] font-medium text-primary">Choose Templates</h2> */}
            </div>

            <form
                className="mt-6 bg-white p-6 shadow-sm dark:bg-black"
                onSubmit={handleSubmit(onSubmit)}
                // onChange={handleFormEventLister}
            >
                {/* first form start */}

                <div className="container mb-20 rounded-[6px] ">
                    <div className=" grid  max-w-[1300px] grid-cols-1 gap-10">
                        <div className=" dark:bg-black ">
                            <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-3  lg:grid-cols-4 xl:grid-cols-7 ">
                                <div className="h-fit">
                                    <Global_date_input
                                        label_style={'text-[14px] font-[600] dark:text-dark-light'}
                                        errors={errors}
                                        label={`Journal Date`}
                                        name={'date'}
                                        defaultValue={journal_to_edit_ssr?.date || new Date()}
                                        register={register}
                                        validation={true}
                                        type={'date'}
                                    />
                                </div>
                                <Global_date_input
                                    label_style={'text-[14px] font-[600] dark:text-dark-light'}
                                    errors={errors}
                                    label={`Auto Reversing Date`}
                                    name={'auto_reversing_date'}
                                    defaultValue={journal_to_edit_ssr?.auto_reversing_date || new Date()}
                                    register={register}
                                    validation={true}
                                    type={'date'}
                                />
                                <div className="h-fit">
                                    <GlobalRefIdInput
                                        label={'Journal No'}
                                        label_style={'text-[14px] font-[600] dark:text-dark-light'}
                                        name={'jr_ID'}
                                        defaultValue={watch('jr_ID') || default_ref_id_ssr || journal_to_edit_ssr?.jr_ID || ''}
                                        register={register}
                                        watch={watch}
                                        setValue={setValue}
                                        validation={true}
                                        errors={errors}
                                        placeholder={'JR-XXXX'}
                                        ref_id={true}
                                        disabled={true}
                                    />
                                </div>

                                <div className="h-fit">
                                    <GlobalDropdown_advance
                                        label_style={'text-[14px] font-[600] dark:text-dark-light'}
                                        label={'Transaction Type'}
                                        name={'transaction_type'}
                                        register={register}
                                        // validation={false}
                                        errors={errors}
                                        placeholder={'Select transaction type'}
                                        setValue={setValue}
                                        options={transaction_types}
                                        defaultValue={journal_to_edit_ssr?.transaction_type || transaction_types[2]}
                                    />
                                </div>

                                <div className="h-fit">
                                    <label className={'text-[14px] font-[600] dark:text-dark-light '}>Currency*</label>
                                    <Currency_dropdown_rhf
                                        searching={true}
                                        register={register}
                                        name={'currency'}
                                        validation={true}
                                        errors={errors}
                                        setValue={setValue}
                                        watch={watch}
                                        input={true}
                                        defaultValue={journal_to_edit_ssr?.currency || current_company?.base_currency}
                                        // placeholder={"GBP"}
                                    />
                                </div>

                                <div className="h-fit">
                                    <GlobalDropdown_advance
                                        label_style={'text-[14px] font-[600] dark:text-dark-light'}
                                        label={'VAT Treatment *'}
                                        name={'vat_treatment'}
                                        register={register}
                                        validation={true}
                                        errors={errors}
                                        placeholder={'Select vat '}
                                        setValue={setValue}
                                        options={vat_treatments}
                                        searching={true}
                                        defaultValue={journal_to_edit_ssr?.vat_treatment || ''}
                                    />
                                </div>

                                <div className="h-fit">
                                    <GlobalTextInput
                                        label_style={'text-[14px] font-[600] dark:text-dark-light'}
                                        label={'Reference #'}
                                        name={'ref_no'}
                                        setValue={setValue}
                                        defaultValue={journal_to_edit_ssr?.ref_no || ''}
                                        register={register}
                                        errors={errors}
                                        placeholder={'ref #'}
                                    />
                                </div>
                            </div>
                            <div className="mt-7 grid max-w-[500px]  grid-cols-1 gap-5 md:grid-cols-2">
                                <div className="flex items-center  gap-5">
                                    <span className=" text-[14px] dark:text-dark-light text-[#888EA8]">Cash based journal</span>
                                    <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                        <input
                                            defaultChecked={journal_to_edit_ssr?.journal_type == 'cash' ? true : false}
                                            {...register('journal_type')}
                                            type="checkbox"
                                            className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                            id="custom_switch_checkbox1"
                                        />
                                        <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                    </label>
                                </div>

                                <div className="flex items-center gap-5">
                                    <span className="text-[14px] dark:text-dark-light text-[#888EA8]">Is Adjusting Journal Entry?</span>

                                    <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                            id="custom_switch_checkbox1"
                                            defaultChecked={journal_to_edit_ssr ? journal_to_edit_ssr?.include_in_vat_return : true}
                                            {...register('include_in_vat_return')}
                                        />
                                        <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                    </label>
                                </div>
                            </div>

                            {/* <div className="h-fit max-w-[460px] mt-3">
                            <Global_textarea_input
                                errors={errors}
                                label={'Notes*'}
                                rows={'4'}
                                cols={'30'}
                                name={'notes'}
                                placeholder={'max 500 characters.'}
                                register={register}
                                validation={true}
                                defaultValue={journal_to_edit_ssr?.notes || ''}
                            />
                        </div> */}
                        </div>
                    </div>
                    {/* first form end */}

                    {/* 2nd form started */}
                    <div className="mt-12 ">
                        <Journal_lists
                            rows={rows}
                            setRows={setRows}
                            subTotal={subTotal}
                            setSubTotal={setSubTotal}
                            totalTax={totalTax}
                            setTotalTax={setTotalTax}
                            createEmptyRow={createEmptyRow}
                            totalDebit={totalDebit}
                            totalCredit={totalCredit}
                            difference={difference}
                        />
                    </div>
                    <div className="max-w-[700px]">
                        <Global_textarea_input
                            errors={errors}
                            label={'Notes*'}
                            rows={'4'}
                            cols={'30'}
                            name={'notes'}
                            placeholder={'max 500 characters.'}
                            register={register}
                            validation={true}
                            defaultValue={journal_to_edit_ssr?.notes || ''}
                        />
                    </div>
                </div>

                <div className="sticky bottom-0  mt-16 w-full bg-[#F1F2F3] dark:bg-dark">
                    <div className="mx-auto flex container flex-wrap items-center justify-center gap-4 p-3 md:flex-nowrap md:justify-between">
                        <div className="flex items-center gap-3">
                            <button type="button" className="btn btn-danger">
                                Discard
                            </button>
                        </div>

                        <div className="text-[14px] font-bold text-primary">Save as draft</div>

                        <Dynamic_btn type={'submit'} loading={mutation.isPending} text={'Save'} disabled={mutation.isPending} />
                        {/* <div className="inline-flex ">
                        <Bluebtn type="submit" loading={mutation.isPending} text={'Save and Email'} disabled={mutation.isPending} />
                        <div className="dropdown">
                            <Dropdown
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="btn dropdown-toggle btn-primary ltr:rounded-l-none rtl:rounded-r-none border-l-[#4468fd] before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block before:border-t-white-light h-full"
                                button={<span className="sr-only">Toggle dropdown</span>}
                            >
                                <ul className="!min-w-[170px]">
                                    <li>
                                        <button type="button">Post</button>
                                    </li>
                                    <li>
                                        <button type="button">Post & add another</button>
                                    </li>
                                </ul>
                            </Dropdown>
                        </div>
                    </div> */}
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Main_create_journal_form;
