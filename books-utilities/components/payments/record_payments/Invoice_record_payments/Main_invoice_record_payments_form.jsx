'use client';
import Advance_customer_dropdown from '@/books-utilities/components/customers/advance_dropdowns/Advance_customer_dropdown';
import { useForm } from 'react-hook-form';
import React, { useCallback, useEffect, useState } from 'react';
import Global_number_input from '@/components/global/Global_number_input';
import { number_validation_not_required, number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { deposit_main_accounts, deposit_methods, pay_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import List_unpaid_invoices from './List_unpaid_invoices';
import { useMutation, useQuery } from '@tanstack/react-query';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { add_rc_payments_api_path, edit_rc_payments_api_path, get_pending_invoices_of_customer_api_path, num_of_counts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { toast } from 'sonner';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import current_company_hook from '@/books-utilities/context/current_company_states';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { AlertNofill, back_svg, correct_icon, helpline_svg, record, settings, settings_svg, sha, shareIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import File_upload_input from '@/books-utilities/components/invoices/create_invoice/file_input/File_upload_input';
import Payment_number_modal from './Payment_number_modal';
import { tool_icon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Link from 'next/link';

import { get_payment_records_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { record_payments_path } from '@/books-utilities/links/ALL_links';
import { useRouter } from 'next/navigation';
import Apply_credit_note from '@/books-utilities/components/credit_notes/Modal/Apply_credit_note';
import Credits_available from '@/books-utilities/components/credit_notes/Modal/Credits_available';
import selected_customer_id_hook from '@/books-utilities/context/customer_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import Global_date_input from '@/components/global/Global_date_input';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Dots_svg from '@/books-utilities/components/global/Special_svgs/Dots_svg';
import Cross_svg from '@/books-utilities/components/global/Special_svgs/Cross_svg';
import DepositAccounts_dropdown from '@/books-utilities/components/chart_of_accounts/child_components/advance/deposit_accounts_dropdown/DepositAccounts_dropdown';
import { motion } from 'framer-motion';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import Payment_options_banner from '@/books-utilities/components/global/paymentoptions_banner/Payment_options_banner';
import Advance_accounts_dropdown from '@/books-utilities/components/chart_of_accounts/child_components/advance/Advance_accounts_dropdown';
const Main_invoice_record_payments_form = ({ default_ref_id_ssr, payment_to_edit_ssr, edit }) => {
    // console.log(default_ref_id_ssr);
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const router = useRouter();
    const { start_routing } = custom_router_hook();

    const payment_order = watch('payment_no');
    // console.log(payment_order)
    const amount_received = watch('can_be_sold');
    const { selected_customer } = selected_customer_id_hook();
    let selected_customer_id = selected_customer?.id || '';
    const [rc_payments, setRc_payments] = useState([]);
    const { current_company } = current_company_hook();
    const { main_url } = main_url_hook();
    const [totalPayment, setTotalPayment] = useState(0);
    const [totalBalance, setTotalBalance] = useState(0); // Store the total balance of all invoices
    const [excessAmount, setExcessAmount] = useState(0);
    const [show_modal, set_show_modal] = useState(false);
    const received_amount_total = watch('amount_recieved');
    const [isManualInput, setIsManualInput] = useState(false);
    const [selected_file, set_selected_file] = useState([]);
    const [pending_invoices, setPending_invoices] = useState([]);
    const [is_manual_amount, set_is_manual_amount] = useState(false);
    var is_amount_received = watch('can_be_sold');

    const [invoice_balance_total, set_invoice_balance_total] = useState(0);
    const currency_symbol = getCurrencySymbol(current_company?.base_currency);
    const [is_manual_payment_no, set_is_manual_payment_no] = useState(false);
    const [show_credit_model, set_show_credit_model] = useState(false);
    const [is_credit_available, set_is_credit_available] = useState(false);
    const [prefix_and_order_number, set_prefix_and_order_number] = useState({
        prefix: '',
        order: 0,
    });
    const [credit_info_for_invoice, set_credit_info_for_invoice] = useState({});

    const [payment_to_edit, setPayment_to_edit] = useState(null);

    const [fetchedFiles, setFetchedFiles] = useState([]);
    const [files, setFiles] = useState({
        newFile: [],
        deletedFile: [],
    });

    useEffect(() => {
        if (!payment_to_edit) {
            setPayment_to_edit(payment_to_edit_ssr);
        }
    }, [payment_to_edit_ssr]);

    useEffect(() => {
        if (payment_to_edit && edit) {
            const pending_invoices = payment_to_edit?.paymentRecords?.map((obj) => {
                let pay = { ...obj, invoice_id: obj.invoice_id, invoice_amount: obj.invoice.invoice_amount, invoice_balance: obj.invoice.invoice_balance + obj?.amount, default_amount: obj?.amount };
                return pay;
            });
            setPending_invoices(pending_invoices);
            // setExcessAmount(payment_to_edit?.excess_amount);
        }
    }, [payment_to_edit]);

    useEffect(() => {
        const totalAmount = rc_payments.reduce((sum, item) => sum + item.amount, 0);
        setExcessAmount(() => received_amount_total - totalAmount);
    }, [excessAmount, rc_payments, received_amount_total]);

    // console.log(pending_invoices)

    const mutation_get = useMutation({
        mutationFn: ({ url, query }) => get_api_template(url, query),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            // console.log(data);
            if (data?.payload?.invoices) {
                setPending_invoices(data?.payload?.invoices);
            }
        },
    });

  

    useEffect(() => {
        if (payment_order) {
            const [prefix, order] = payment_order.split('-');
            set_prefix_and_order_number({
                prefix: prefix || '',
                order: parseInt(order, 10) || 0,
            });
        }
    }, [payment_order]);

    const handle_payment_number = (e) => {
        const { name, value } = e.target;
        set_prefix_and_order_number({
            ...prefix_and_order_number,
            [name]: name === 'order' ? parseInt(value, 10) || 0 : value,
        });
    };

    useEffect(() => {
        const new_payment_no = `${prefix_and_order_number.prefix}-${prefix_and_order_number.order}`;
        if (prefix_and_order_number.prefix.trim() != '') {
            setValue('payment_no', new_payment_no);
        }
    }, [prefix_and_order_number, setValue]);

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();

            if (edit) {
                const path = `${main_url}${record_payments_path}/${data?.payload?.id}`;
                start_routing(path, 'replace');
            } else {
                const path = `${main_url}${record_payments_path}/${data?.payload?.id}`;
                start_routing(path, 'push');
            }
            toast.success(data?.msg);
        },
    });

    async function getinvoices() {
        mutation_get.mutate({
            url: `${process.env.BACKEND_URL}${get_pending_invoices_of_customer_api_path}`,
            query: {
                // customer_id: selected_customer_id ? selected_customer_id?.id : "",
                customer_id: selected_customer_id,
            },
        });
    }

    useEffect(() => {
        if (selected_customer_id && !edit) {
            getinvoices();
        }
    }, [selected_customer_id]);

    useEffect(() => {
        if (is_amount_received) {
            setTotalBalance(invoice_balance_total);
            setValue('amount_recieved', invoice_balance_total);
        } else {
            if (!edit) {
                setTotalBalance(0);
                setValue('amount_recieved', null);
            }
        }
    }, [is_amount_received, invoice_balance_total, setValue]);

    useEffect(() => {
        if (received_amount_total && received_amount_total > invoice_balance_total) {
            set_is_manual_amount(true);
        } else if (received_amount_total < invoice_balance_total) {
            set_is_manual_amount(false);
        }
    }, [received_amount_total]);

    async function onSubmit(data) {
        const user_session = await loggeduser();
        let user_id = user_session?.user?.id;
        let company_id = current_company?.id;

        if (!data?.deposit_to?.id || !data?.deposit_to?.account_name) {
            toast.error(`deposit account is required`);
            return;
        }
        data.currency = current_company?.base_currency;
        data.excess_amount = excessAmount;

        const new_arr_to_post = rc_payments?.map((obj) => {
            if (!edit) {
                obj.invoice_id = obj.id;
            }
            obj.currency = current_company?.base_currency;
            delete obj.createdAt;
            return obj;
        });

        let formobj = { ...data, records_payments: new_arr_to_post };

        const formData = new FormData();

        // Append each file to the form data
        Array.from(files?.newFile).forEach((file) => {
            formData.append('files', file); // 'files' should match the backend multer field name
        });

        formData.append('payment_data', JSON.stringify(formobj));

        if (edit) {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${edit_rc_payments_api_path}/${payment_to_edit?.id}`,
                payload: formData,
            });
        } else {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${add_rc_payments_api_path}`,
                payload: formData,
            });
        }
    }

    function calculatePaymentValue() {
        const totalAmount = rc_payments.reduce((sum, item) => sum + item.amount, 0);
        return totalAmount;
    }

    function calculateAmountRecevied() {
        return received_amount_total;
    }

    function handle_payment_modal() {
        set_show_modal(!show_modal);
    }

    const access_amount_json = [
        {
            name: 'Amount Received:',
            value: calculateAmountRecevied(),
            accessIcon: false,
        },
        {
            name: 'Amount used for Payments:',
            value: calculatePaymentValue(),
            accessIcon: false,
        },
        {
            name: 'Credits used for Payments:',
            value: 0,
            accessIcon: false,
        },
        {
            name: 'Amount in Excess:',
            value: excessAmount || 0,
            accessIcon: true,
        },
    ];

    // console.log(selected_customer);

    const default_pay_date = () => {
        if (payment_to_edit_ssr?.payment_date) {
            return new Date(payment_to_edit_ssr?.payment_date).toISOString().substr(0, 10);
        } else {
            return new Date().toISOString().substr(0, 10);
        }
    };

    const add_deposit_account = (acc, key) => {
        if (acc) {
            setValue('deposit_to', acc);
        }
    };

    const discard = () => {
        start_routing('', 'back');
    };

    if (!selected_customer && !payment_to_edit?.contact) {
        return (
            <>
                <div className="mx-auto mt-20 w-full md:w-[500px]">
                    <Advance_customer_dropdown
                        label={'Select Customer'}
                        name={'customer_id'}
                        register={register}
                        validation={true}
                        errors={errors}
                        placeholder={'Find a customer '}
                        setValue={setValue}
                        label_style={'text-black text-[14px] font-[400]'}
                        options={[]}
                        defaultValue={payment_to_edit?.contact || ''}
                        searching={true}
                        hide_add_buttons={true}
                    />
                </div>
            </>
        );
    }

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
    };

    return (
        <>
            <Payment_number_modal my_show_modal={show_modal} my_set_show_modal={set_show_modal} label={'Configure Payment Number Preferences'} maxWidth={'max-w-3xl'}>
                <div className="bg-white dark:bg-black">
                    <div className="flex items-center justify-between px-6 py-5">
                        <div className="flex w-full items-center gap-3 md:w-[80%]">
                            <div className="rounded-lg bg-[#EFF0F6] p-4 dark:bg-dark">
                                <span>{tool_icon}</span>
                            </div>
                            <p className="text-sm text-slate-500">
                                Configure multiple transaction number series to auto-generate transaction numbers with unique prefixes according to your business needs.
                            </p>
                        </div>
                        <div>
                            <Link href={'/'} className="block rounded-md bg-[#EFF0F6] px-6 py-2 text-sm text-slate-500">
                                Configure
                            </Link>
                        </div>
                    </div>

                    <div className="border-b border-t border-b-slate-200 border-t-slate-200 px-6 py-3 ">
                        <p className="mb-6 w-full text-sm text-slate-500 md:w-[70%]">Auto-generating payment numbers can save your time. Would you like to change your current setting?</p>

                        <div className="mb-6 flex items-center gap-10">
                            <span className="flex items-center gap-1">Auto-generate payment numbers{correct_icon}</span>
                            <label class="switch" style={{ fontSize: '8px' }}>
                                <input
                                    type="checkbox"
                                    // {...register("can_be_sold")}

                                    checked={!is_manual_payment_no}
                                    onChange={(e) => set_is_manual_payment_no(false)}
                                />
                                <span class="switch_slider"></span>
                            </label>
                        </div>

                        <div className="mb-6 flex items-center gap-7">
                            <div>
                                <label className="block text-sm text-slate-400" htmlFor="prefix">
                                    Prefix
                                </label>
                                <input
                                    className="mt-[5px] w-full cursor-pointer rounded-[10px] border border-transparent bg-light_pink p-[6px] px-[10px] text-[14px]  font-[400] text-[#252525] outline-none transition duration-200 hover:border-slate-400"
                                    placeholder="eg PR"
                                    type="text"
                                    disabled={!is_manual_payment_no}
                                    name="prefix"
                                    onChange={handle_payment_number}
                                    value={prefix_and_order_number.prefix}
                                    id="prefix"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400" htmlFor="order">
                                    Next number
                                </label>
                                <input
                                    className="mt-[5px] w-full cursor-pointer rounded-[10px] border border-transparent bg-light_pink p-[6px] px-[10px] text-[14px]  font-[400] text-[#252525] outline-none transition duration-200 hover:border-slate-400"
                                    placeholder="1"
                                    type="number"
                                    name="order"
                                    onChange={handle_payment_number}
                                    disabled={!is_manual_payment_no}
                                    value={prefix_and_order_number.order}
                                    id="order"
                                />
                            </div>
                        </div>

                        <div className="mb-6 flex items-center gap-10">
                            <span className="flex items-center gap-1">Add payment number manually for this payment</span>
                            <label class="switch" style={{ fontSize: '8px' }}>
                                <input type="checkbox" checked={is_manual_payment_no} onChange={(e) => set_is_manual_payment_no(true)} />
                                <span class="switch_slider"></span>
                            </label>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 px-6 py-4">
                        <button onClick={() => set_show_modal(false)} className="rounded-lg bg-[#CA024F] px-4 py-2 text-sm text-white">
                            Cancel
                        </button>
                        <button onClick={() => set_show_modal(false)} className="rounded-lg bg-[#2D2D63] px-4 py-2 text-sm text-white">
                            Save
                        </button>
                    </div>
                </div>
            </Payment_number_modal>

            {/* applying credits modal */}
            <Apply_credit_note
                show_credit_model={show_credit_model}
                set_show_credit_model={set_show_credit_model}
                label={'Apply Credits'}
                maxWidth={'max-w-5xl'}
                credit_info_for_invoice={credit_info_for_invoice}
                customer_id={selected_customer_id}
                set_is_credit_available={set_is_credit_available}
            />

            {/* credits available  */}
            <Payment_number_modal my_show_modal={is_credit_available} my_set_show_modal={set_is_credit_available} label={`Credit details for ${selected_customer?.name || ''}`} maxWidth={'max-w-3xl'}>
                <div className="px-10 py-10">
                    {selected_customer_id ? (
                        <>
                            <Credits_available
                                customer_id={selected_customer_id}
                                set_credit_info_for_invoice={set_credit_info_for_invoice}
                                set_show_credit_model={set_show_credit_model}
                                set_is_credit_available={set_is_credit_available}
                            />
                        </>
                    ) : null}
                </div>
            </Payment_number_modal>

            <motion.div initial="hidden" animate="visible" exit="exit" variants={modalVariants} transition={{ duration: 0.6 }} className="">
                <div className="mx-auto mt-3 w-full ">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="container">
                            <div className="ml-auto w-fit">
                                <Payment_options_banner />
                            </div>

                            {/* first 2 divs */}
                            <div className="my-[10px] grid grid-cols-1 gap-10 rounded-md bg-light_bg_grey/70 dark:bg-black xl:grid-cols-2">
                                <div className="w-full">
                                    {/* <button onClick={getinvoices}>get invoices</button> */}
                                    <div className="m-5 rounded-md py-2">
                                        <Advance_customer_dropdown
                                            label={'Customer Name'}
                                            name={'customer_id'}
                                            register={register}
                                            validation={true}
                                            errors={errors}
                                            placeholder={'Find a customer '}
                                            setValue={setValue}
                                            label_style={'text-black text-[14px] font-[400]'}
                                            options={[]}
                                            defaultValue={payment_to_edit?.contact || ''}
                                            searching={true}
                                            hide_add_buttons={true}
                                            disabled={edit}
                                            hide_input_when_select={payment_to_edit?.contact ? false : true}
                                        />
                                    </div>
                                </div>
                                <div className="w-full rounded-md   px-7 py-7  xl:m-2 ">
                                    <div className="grid grid-cols-1 gap-5   md:grid-cols-3">
                                        <div>
                                            <div className="mb-1 flex items-center justify-between">
                                                <label className={'text-[14px] font-[600] text-black dark:text-white'}>Credits Available</label>

                                                {/* <label class="switch" style={{ fontSize: '8px' }}>
                                                        <input type="checkbox" checked={is_credit_available} onChange={() => set_is_credit_available(true)} />
                                                        <span class="switch_slider"></span>
                                                    </label> */}

                                                <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                    <input
                                                        checked={is_credit_available}
                                                        onChange={() => set_is_credit_available(true)}
                                                        type="checkbox"
                                                        className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                        id="custom_switch_checkbox1"
                                                    />
                                                    <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                </label>
                                            </div>

                                            <Global_number_input
                                                name={'credits_available'}
                                                setValue={setValue}
                                                className={`form-input mt-[2px]  w-full  rounded-md  border   px-3 py-2 text-[14px]    font-[400] transition duration-200 hover:border-primary dark:border-dark`}
                                                register={register}
                                                validation={number_validation_not_required}
                                                readOnly={true}
                                                errors={errors}
                                                placeholder={'0'}
                                                step={'0.001'}
                                            />
                                        </div>
                                        <div>
                                            <div className="mb-1 flex items-center justify-between">
                                                <label className={'text-[14px] font-[600] text-black dark:text-white'}>
                                                    {/* Amount Received ({current_company?.base_currency})* */}
                                                    Amount Received *
                                                </label>
                                                {/* <label class="switch" style={{ fontSize: '8px' }}>
                                                    <input type="checkbox" {...register('can_be_sold')} />
                                                    <span class="switch_slider"></span>
                                                </label> */}

                                                <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                    <input
                                                        {...register('can_be_sold')}
                                                        type="checkbox"
                                                        className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                        id="custom_switch_checkbox1"
                                                    />
                                                    <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                </label>
                                            </div>

                                            <Global_number_input
                                                name={'amount_recieved'}
                                                setValue={setValue}
                                                className={`form-input mt-[2px] w-full  rounded-md  border   px-3 py-2 text-[14px]    font-[400] transition duration-200 hover:border-primary dark:border-dark `}
                                                register={register}
                                                validation={number_validation_required}
                                                defaultValue={payment_to_edit?.amount_recieved}
                                                errors={errors}
                                                placeholder={'0'}
                                                step={'0.001'}
                                            />
                                        </div>
                                        {/* <div className="hidden md:block"></div> */}

                                        <div>
                                            <GlobalTextInput
                                                label={'Payment # '}
                                                name={'payment_no'}
                                                setValue={setValue}
                                                defaultValue={payment_to_edit?.payment_no || default_ref_id_ssr}
                                                register={register}
                                                validation={false}
                                                errors={errors}
                                                placeholder={'XXXX'}
                                                isSVG={true}
                                                SVG_value={settings}
                                                SVG_function={handle_payment_modal}
                                                disabled={true}
                                            />
                                        </div>

                                        <div>
                                            <div className="flex flex-col">
                                                {/* <label className="text-[14px] font-[600] dark:text-dark-light ">Deposit to</label>
                                                <DepositAccounts_dropdown
                                                    onAccountSelect={(account) => add_deposit_account(account, 'deposit_account')}
                                                    default_account={payment_to_edit?.depositAccount || null}
                                                /> */}
                                                <Advance_accounts_dropdown
                                                    label={'Deposit to'}
                                                    name={'deposit_to'}
                                                    register={register}
                                                    validation={true}
                                                    errors={errors}
                                                    placeholder={'Select an account'}
                                                    setValue={setValue}
                                                    filter_accounts={deposit_main_accounts}
                                                    label_style={'text-[14px] font-[600] dark:text-dark-light '}
                                                    options={[]}
                                                    defaultValue={payment_to_edit?.depositAccount || ''}
                                                    searching={true}
                                                    fieldstoselect={['id', 'account_name']}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <GlobalTextInput
                                                label={'Payment Reference'}
                                                name={'reference'}
                                                setValue={setValue}
                                                //   defaultValue={inv_count}
                                                register={register}
                                                validation={false}
                                                errors={errors}
                                                placeholder={'XXXX'}
                                            />
                                        </div>

                                        <div>
                                            <GlobalDropdown
                                                label={'Payment Method'}
                                                label_style={'text-black dark:text-dark-light'}
                                                name={'payment_mode'}
                                                register={register}
                                                errors={errors}
                                                validation={true}
                                                placeholder={'Cash'}
                                                setValue={setValue}
                                                options={pay_methods}
                                                defaultValue={payment_to_edit?.payment_mode || ''}
                                                // searching={true}
                                            />
                                        </div>

                                        <div>
                                            <Global_date_input
                                                label_style={'text-black dark:text-dark-light'}
                                                errors={errors}
                                                label={`Payment Date`}
                                                name={'payment_date'}
                                                defaultValue={default_pay_date()}
                                                register={register}
                                                validation={true}
                                                type={'date'}
                                            />
                                        </div>

                                        <div>
                                            <Global_number_input
                                                label_style={'text-black dark:text-dark-light'}
                                                label={'Bank Charges (if any)'}
                                                name={'bank_charges'}
                                                register={register}
                                                setValue={setValue}
                                                validation={number_validation_not_required}
                                                errors={errors}
                                                placeholder={'bank_charges'}
                                                step={'0.001'}
                                                defaultValue={payment_to_edit?.bank_charges || 0}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* first 2 divs */}

                            {/* list invoices start */}
                            <div className="overflow-x-auto">
                                <List_unpaid_invoices
                                    setTotalPayment={setTotalPayment}
                                    set_invoice_balance_total={set_invoice_balance_total}
                                    is_amount_received={is_amount_received}
                                    pending_invoices={pending_invoices}
                                    rc_payments={rc_payments}
                                    setRc_payments={setRc_payments}
                                    setExcessAmount={setExcessAmount}
                                    setTotalBalance={setTotalBalance}
                                    totalBalance={totalBalance}
                                    received_amount_total={received_amount_total}
                                    isManualInput={isManualInput}
                                    setIsManualInput={setIsManualInput}
                                    invoice_balance_total={invoice_balance_total}
                                    editMode={edit}
                                />
                            </div>
                            {/* list invoices end */}

                            <div className="mb-10  flex min-h-[500px] flex-col justify-center px-2  xs:px-4 md:flex-row md:justify-between">
                                <div className="w-full md:w-[80%]">
                                    {/* <Upload_record_payments /> */}
                                    <div className="mt-0 flex flex-col items-start md:mt-14">
                                        <div className="mb-5 mt-4 w-full md:mt-0 md:w-[80%]">
                                            <File_upload_input set_selected_file={set_selected_file} selected_file={selected_file} />
                                        </div>

                                        <p className="mb-5 text-sm text-slate-500 dark:text-white">Maximum size: 20MB</p>

                                        {!payment_to_edit_ssr ? (
                                            <>
                                                <div className="mb-4 flex items-center gap-2">
                                                    <input type="checkbox" className="form-checkbox h-[20px] w-[20px] border-white-light dark:border-white-dark ltr:mr-0 rtl:ml-0" defaultChecked />
                                                    <label htmlFor="" className="mt-2 block text-sm text-slate-500">
                                                        Email a ‘’Thankyou’’ note for this payment
                                                    </label>
                                                </div>
                                            </>
                                        ) : null}

                                        {/* <div className="mb-4 flex w-fit items-center gap-2 rounded-lg bg-slate-200 px-2 py-1">
                                        <input type="checkbox" checked className="rounded-2xl bg-blue p-1" />
                                        <label htmlFor="" className="block text-sm font-semibold text-blue">
                                            rajoka@live.com
                                        </label>
                                    </div> */}

                                        <div className="mt-6 w-full md:w-[80%]">
                                            <Global_textarea_input
                                                errors={errors}
                                                label={'Notes'}
                                                label_style={'text-black text-[14px] font-[400]'}
                                                name={'internal_notes'}
                                                defaultValue={payment_to_edit?.internal_notes || ''}
                                                rows={'8'}
                                                cols={'30'}
                                                placeholder={'Internal Note'}
                                                register={register}
                                                validation={false}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="h-fit w-full  rounded-b-lg p-5 shadow-md md:w-[60%]">
                                    {access_amount_json?.map((accessValue, accessIndex) => (
                                        <div className="flex items-center justify-between gap-10 " key={accessIndex}>
                                            <span className="flex items-center gap-3 text-sm">
                                                {accessValue.accessIcon && AlertNofill}
                                                {accessValue.name}
                                            </span>
                                            <div className="flex justify-between p-2 ">
                                                <div className="flex w-fit min-w-[120px] items-center  gap-3 rounded-[5px] border  bg-[#EFF0F6] dark:border-dark  dark:bg-dark">
                                                    <span className="block rounded-l-[6px] px-3 py-2 text-[14px] dark:text-dark-light">{currency_symbol || '£'}</span>
                                                    <p
                                                        className={`${
                                                            accessValue.accessIcon && excessAmount > 0 ? 'text-red-600' : 'text-black'
                                                        } rounded-r-[6px] bg-white px-9 py-2 font-helvatica text-[13px] dark:bg-black dark:text-white `}
                                                    >
                                                        {accessValue.value || 0}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="sticky bottom-0 w-full bg-[#F1F2F3] py-2 dark:bg-dark">
                            <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-5 py-3">
                                <div>
                                    <button type="button" className="btn btn-danger shadow-none" onClick={() => discard()}>
                                        Discard
                                    </button>
                                </div>
                                <div className="">
                                    <span className="cursor-pointer text-[12px] font-semibold text-primary md:text-[14px]">Print Receipt</span>
                                </div>
                                <div>
                                    <Dynamic_btn type={'submit'} loading={mutation.isPending} disabled={mutation.isPending} text={'Record Payment'} />
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </motion.div>
        </>
    );
};

export default Main_invoice_record_payments_form;
