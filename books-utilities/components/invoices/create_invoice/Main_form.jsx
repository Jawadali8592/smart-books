'use client';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import GlobalDropdown_advance from '../../../../components/global/GlobalDropdown_advance';
import Advance_customer_dropdown from '../../customers/advance_dropdowns/Advance_customer_dropdown';
import GlobalTextInput from '../../../../components/global/GlobalTextInput';
import { net_array, pay_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import { refresh1, tooltip } from '../../global/SVGS/AllSvgs';
import Product_table from './Product_table';
import { toast } from 'sonner';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { add_invoice_api_path, create_reccurring_invoice_api_base_path, edit_invoice_api_path, edit_reccurring_invoice_api_base_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_num_of_invoices } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useParams, useRouter } from 'next/navigation';
import selected_customer_hook from '@/books-utilities/context/customer_states';
// import get_current_company from '@/utils/actions/current_company';
import MainFormAlert from './Alert/MainFormAlert';
import AdvanceTabs from './Tabs/AdvanceTabs';
import ShippingDetails from './Tabs/ShippingDetails';
import invoice_items_hook from '@/books-utilities/context/invoice_items_states';
import { initial_product_obj_sample } from '@/books-utilities/context/initial_state_values';
import exchange_rate_hook from '@/books-utilities/context/exchange_rate';
import Exchange_rate_dropdown from '../../custom_dropdowns/exchange_rate_dropdowns/Exchange_rate_dropdown';
import main_url_hook from '@/books-utilities/context/main_url_states';
import current_company_hook from '@/books-utilities/context/current_company_states';
import Currency_dropdown_rhf from '../../global/Currency_dropdown_rhf';
import { reccurring_invoices_path, receivables_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import Global_date_input from '@/components/global/Global_date_input';
import custom_router_hook from '@/books-utilities/context/custom_router';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';
import PopUp from '@/components/PopUp';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import Tab1 from './Ancordiantabsdata/Tab1';
import Tab2 from './Ancordiantabsdata/Tab2';
import Payment_options_banner from '../../global/paymentoptions_banner/Payment_options_banner';
import Reccurring_form_data from './Reccurring_form_data';
import { generateDueDate_by_term } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import GlobalRefIdInput from '@/components/global/GlobalRefIdInput';
import { motion } from 'framer-motion';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import moment from 'moment';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import IconX from '@/components/icon/icon-x';
import Dynamic_btn from '../../global/Dynamic_btn';
import Invoice_template from '../single_invoice/invoice_section/Invoice_template';
import PDFWrapper from '../../global/print-pdf/PDFWrapper';
import print_report_hook from '@/books-utilities/context/print_report_states';
import Resource_not_found from '../../global/msg_components/Resource_not_found';
import contactCreditsDataHook from '@/books-utilities/context/contactCreditsDataStates';
import AdvancePaymentTermsDropdown from '../../custom_dropdowns/paymentTermsDropdown/AdvancepaymentTermsDropdown';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import AttachPaymentGateways from './AttachPaymentGateways';

const Main_form = ({ default_ref_id_ssr, invoice_to_edit_SSR, inv_id, reccurringinvoice }) => {
    const router = useRouter();
    const params = useParams();
    const { start_routing } = custom_router_hook();

    const [files, setFiles] = useState({
        newFile: [],
        deletedFile: [],
    });

    const [fetchedFiles, setFetchedFiles] = useState([]);

    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        getValues,
        reset,
        formState: { errors },
    } = useForm();

    var initial_product_obj = {
        ...initial_product_obj_sample,
    };
    // states for products
    // const [products, setProducts] = useState([initial_product_obj]);

    // console.log(products);
    const [selectedTab, setSelectedTab] = useState(0);
    const [model, setModel] = useState(false);
    const [previewModel, setPreviewModal] = useState(false);
    // console.log(model);
    const [invoice_to_edit, setInvoice_to_edit] = useState(null);
    const { products, setProducts } = invoice_items_hook();
    const { current_exchange_rate, set_current_exchange_rate } = exchange_rate_hook();
    const { current_company } = current_company_hook();
    // console.log(current_company)
    const [shipping_cost, setShipping_cost] = useState(0);
    const [can_vat_shipping_cost, setCan_vat_shipping_cost] = useState(false);
    const [vat_shipping_charge, setVat_shipping_charge] = useState(null);
    const [adjustment, setAdjustment] = useState(0);
    const [isFormModified, setIsFormModified] = useState(false);
    const [netAmount, setNetAmount] = useState(0);
    const [total_tax, setTotal_tax] = useState(0);
    const [total_discount, setTotal_discount] = useState(0);
    const [deposit, setDeposit] = useState(0);
    const [second_last_balance_due, setSecond_last_balance_due] = useState(0);
    const [balance, setBalance] = useState(0);
    const [customer_balance, setCustomer_balance] = useState(0);

    const [quickmail, setQuickmail] = useState(false);
    const [quickdraft, setQuickDraft] = useState(false);

    const [currentTab, setCurrentTab] = useState(0);
    const [previewInvoiceData, setPreviewInvoiceData] = useState(null);

    const { selected_customer } = selected_customer_hook();
    const { creditsData_state } = contactCreditsDataHook();
    const { main_url } = main_url_hook();
    const { current_print_report, set_current_print_report } = print_report_hook();

    let reccurring = watch('reccurring');
    const date_term = watch('payment_term');
    const invoice_date = watch('invoice_date');
    const sending_schedule_date = watch('sending_schedule_date');
    const customer_currency = watch('customer_currency');
    const watchedFields = watch();

    // console.log(main_url)

    // let r_pay_obj = {
    //     paymode: '',
    //     deposit: '',
    //     amount: 0,
    // };
    // const [rc_payments, setRc_payments] = useState([r_pay_obj]);
    let r_pay_obj = {
        payment_mode: '',
        deposit_account: {},
        amount: 0,
    };
    const [rc_payments, setRc_payments] = useState([r_pay_obj]);

    const check_reccurring = useMemo(() => reccurring, [reccurring]);

    const queryClient = useQueryClient();

    // console.log(products)
    const form_obj = { register, handleSubmit, watch, getValues, setValue, reset, errors };

    const tabsArray = ['Product/Services', 'Advanced', 'Shipping Details'];

    // //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    useEffect(() => {
        setCustomer_balance(() => Number((balance * current_exchange_rate).toFixed(2)));
    }, [balance, current_exchange_rate]);

    useEffect(() => {
        if (invoice_to_edit_SSR && !invoice_to_edit) {
            setInvoice_to_edit(invoice_to_edit_SSR);
            const invoice_to_edit_items =
                invoice_to_edit_SSR?.invoice_items.map((obj) => {
                    obj.sales_tax_value = Number(obj?.tax?.value) || 0;
                    return obj;
                }) || [];

            setProducts([...invoice_to_edit_items]);
            setAdjustment(invoice_to_edit_SSR?.adjustment);
            setShipping_cost(invoice_to_edit_SSR?.shipping_cost);
            setVat_shipping_charge(invoice_to_edit_SSR?.taxOnShippingCharge || null);
            set_current_exchange_rate(invoice_to_edit_SSR?.exchange_rate);
            setValue('sending_schedule_date', invoice_to_edit_SSR?.sending_schedule_date);
        }
    }, [invoice_to_edit_SSR]);

    useEffect(() => {
        if (invoice_to_edit_SSR && invoice_to_edit_SSR?.invoice_files?.length) {
            setFetchedFiles(invoice_to_edit_SSR?.invoice_files);
        }
    }, [invoice_to_edit_SSR?.invoice_files]);

    useEffect(() => {
        if (date_term) {
            let name = date_term?.name;
            let NumberOfdays = date_term?.number_of_days || 0;
            let date_date;
            if (name === 'Due end of the month') {
                date_date = moment().endOf('month').format('YYYY-MM-DD');
            } else if (name === 'Due end of Next month') {
                date_date = moment().add(1, 'month').endOf('month').format('YYYY-MM-DD');
            } else {
                date_date = moment(invoice_date).add(NumberOfdays, 'days').toDate();
            }
            if (date_date) {
                setValue('due_date', moment(date_date).format('YYYY-MM-DD'));
            }
        }
    }, [date_term, invoice_date]);

    useEffect(() => {
        const hasFormChanged = Object.values(watchedFields).some((value) => value !== '');
        if (hasFormChanged) {
            setIsFormModified(true);
        }
    }, [watchedFields]);

    useEffect(() => {
        // Calculate the sum of all amounts
        // const sumOfAmounts = rc_payments.reduce((sum, item) => sum + item.amount, 0);
        // Update the balance
        // setBalance(() => second_last_balance_due - sumOfAmounts);
        setBalance(() => second_last_balance_due);
    }, [rc_payments, second_last_balance_due]);

    useEffect(() => {
        if (reccurringinvoice) {
            setValue('reccurring', true);
        }
    }, [reccurringinvoice]);

    useMemo(() => {
        if (shipping_cost > 0) {
            setCan_vat_shipping_cost(true);
        } else {
            setCan_vat_shipping_cost(false);
        }

        let grossAmountOfVatOnShippingCharge = (shipping_cost / 100) * (vat_shipping_charge?.value || 0);
        let obj = { ...vat_shipping_charge, grossAmountOfVatOnShippingCharge };
        setVat_shipping_charge(obj);
    }, [shipping_cost]);

    // console.log(vat_shipping_charge)

    // //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            setIsFormModified(false);
            await revalidate();
            router.refresh();

            queryClient.invalidateQueries({ queryKey: [rq_num_of_invoices] });

            if (data?.payload?.id) {
                if (reccurring) {
                    const path = `${main_url}${reccurring_invoices_path}/${data?.payload?.id}`;
                    start_routing(path, 'replace');
                    return;
                }
                // if(re)
                if (invoice_to_edit) {
                    // router.replace(`${main_url}${receivables_path}/${data?.payload?.id}`);
                    const path = `${main_url}${receivables_path}/${data?.payload?.id}`;
                    start_routing(path, 'replace');
                } else {
                    // const path = `${main_url}${create_invoice_path}?inv_id=${data?.payload?.id}`;
                    let path = `${data?.payload?.id}`;
                    if (quickmail) {
                        path = `${data?.payload?.id}/email`;
                    }
                    start_routing(path, 'replace');
                }
            }
            toast.success(`${data.msg || data.message}`);
        },
    });

    // function push_inv(params) {
    //     router.replace(`${main_url}${receivables_path}/7755d813-6198-487d-89f1-b33a18531a4c`);
    // }

    const onSubmit = async (data, key) => {
        let alert = '';
        data.due_date = new Date(data.due_date).toISOString();
        data.invoice_date = new Date(data.invoice_date).toISOString();
        // console.log(products)

        let products_arr = products?.map((obj) => {
            obj.title = obj.title ? (obj?.title).toString().trim() : '';
            // delete obj.sales_tax;
            // delete obj.sales_tax_symbol;
            if (obj?.title == '') {
                alert = 'give proper name to all items in invoice';
                return;
            } else {
                alert = '';
            }
            return obj;
        });

        let rc_payments_filtered = rc_payments?.filter((obj) => {
            if (obj?.amount > 0) {
                return obj;
            }
        });
        if (rc_payments_filtered?.length > 0) {
            data.rc_payments = JSON.stringify(rc_payments_filtered);
        }
        if (alert) {
            toast.error(alert, { duration: 2000 });
            return;
        }
        if (balance < 1) {
            toast.error('Total balance cannot be zero or less than zero');
            return;
        }
        data.shipping_cost = shipping_cost;
        if (shipping_cost && vat_shipping_charge?.id) {
            data.taxOnShippingCharge = vat_shipping_charge;
        }
        data.adjustment = adjustment;
        data.deposit = deposit;
        data.invoice_amount = balance;
        data.customer_invoice_amount = customer_balance;
        data.invoice_balance = balance;
        data.invoice_items = products_arr;
        if (current_exchange_rate) {
            data.exchange_rate = current_exchange_rate;
        }
        if (current_company?.base_currency) {
            data.base_currency = current_company?.base_currency;
        }

        var reccursion_rules = {
            interval_type: data?.interval_type,
            interval_number: data?.interval_number,
            start_date: data?.start_date,
            end_date: data?.end_date,
            cycles: data?.cycles,
            ends_rule: data?.ends,
        };
        if (data?.reccurring) {
            data.reccursion_rules = reccursion_rules;
            data.sending_schedule_date = null;
        }

        if (invoice_to_edit && files?.deletedFile?.length > 0) {
            data.deletedFiles = files?.deletedFile;
        }

        // preview Invoice /////////////////////////////////////////////////////////////////
        if (key == 'preview') {
            previewInvoiceGenerateTemplate(data);
            return;
        }
        // preview Invoice /////////////////////////////////////////////////////////////////

        // if schedule ///////////////////////////////////////////////////////////////////////

        const today = new Date();
        const selected_date = new Date(sending_schedule_date);

        const formData = new FormData();
        // formData.append('file', files);

        Array.from(files?.newFile).forEach((file) => {
            formData.append('files', file); // 'files' should match the backend multer field name
        });
        formData.append('invoice_data', JSON.stringify(data));

        setIsFormModified(false);

        if (data?.reccurring) {
            if (invoice_to_edit) {
                mutation.mutate({
                    url: `${process.env.BACKEND_URL}${edit_reccurring_invoice_api_base_path}/${invoice_to_edit?.id}`,
                    payload: formData,
                });
            } else {
                mutation.mutate({
                    url: `${process.env.BACKEND_URL}${create_reccurring_invoice_api_base_path}`,
                    payload: formData,
                });
            }
            return;
        }

        if (invoice_to_edit) {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${edit_invoice_api_path}/${invoice_to_edit?.id}`,
                payload: formData,
            });
        } else {
            if (!invoice_to_edit && sending_schedule_date && selected_date < today) {
                toast.error('please select schedule date in future');
                return;
            } else if (!invoice_to_edit && sending_schedule_date && selected_date === today) {
                toast.error('please select schedule date in future');
                return;
            }

            let draftStatus = quickdraft;
            let reminderStatus = data.reminder_status;
            if (!invoice_to_edit && !sending_schedule_date && !reminderStatus && !draftStatus) {
                setQuickmail(true);
                data.quickmail = true;
            }
            if (draftStatus) {
                data.draft = true;
                setQuickmail(false);
            }

            mutation.mutate({
                url: `${process.env.BACKEND_URL}${add_invoice_api_path}`,
                payload: formData,
            });
        }
    };

    const default_due_date = () => {
        if (invoice_to_edit?.due_date) {
            return new Date(invoice_to_edit?.due_date).toISOString().substr(0, 10);
        } else {
            return new Date().toISOString().substr(0, 10);
        }
    };
    const default_inv_date = () => {
        if (invoice_to_edit?.invoice_date) {
            return new Date(invoice_to_edit?.invoice_date).toISOString().substr(0, 10);
        } else {
            return new Date().toISOString().substr(0, 10);
        }
    };

    if (!selected_customer && !invoice_to_edit?.contact) {
        return (
            <>
                <div className="mx-auto my-20 w-full md:w-[500px]">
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
                        defaultValue={invoice_to_edit?.contact || ''}
                        searching={true}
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

    const addVatOnShippingCharge = (vat) => {
        let grossAmountOfVatOnShippingCharge = (shipping_cost / 100) * (vat?.value || 0);
        let obj = { ...vat, grossAmountOfVatOnShippingCharge };
        if (!vat?.id) {
            setVat_shipping_charge(null);
        } else {
            setVat_shipping_charge(obj);
        }
    };

    const ScheduleInvoice = () => {
        if (!sending_schedule_date) {
            toast.error('please select schedule date in future');
            return;
        }
        const today = new Date();
        const selected_date = new Date(sending_schedule_date);

        if (selected_date < today) {
            toast.error('please select schedule date in future');
            return;
        } else if (selected_date === today) {
            toast.error('please select schedule date in future');
            return;
        }
        setModel(false);
    };

    const previewInvoice = () => {
        handleSubmit((data) => onSubmit(data, 'preview'))();
    };
    const previewInvoiceGenerateTemplate = (invoiceData) => {
        invoiceData.contact = selected_customer;
        invoiceData.organization = current_company;
        setPreviewInvoiceData(invoiceData);
        setPreviewModal(true);
        // const template = <Invoice_template invoice={invoiceData} />;
        // console.log(template);
        // set_current_print_report(!current_print_report);
        // console.log(invoiceData);
    };

    const clearForm = () => {
        window.location.reload(true);
    };

    return (
        <>
            <>
                <motion.div initial="hidden" animate="visible" exit="exit" variants={modalVariants} transition={{ duration: 0.6 }} className="">
                    <div className=" mx-auto mt-[6px] ">
                        <Tab.Group onChange={setSelectedTab}>
                            <div className="mx-auto flex w-[80%] flex-wrap-reverse items-center justify-between lg:w-[90%] xl:flex-nowrap">
                                <Tab.List className="mt-3 flex flex-wrap border-b">
                                    <Tab as={Fragment}>
                                        {({ selected }) => (
                                            <button
                                                className={`${
                                                    selected ? 'text-[#4361EE] !outline-none before:!w-full' : ''
                                                } relative -mb-[1px] flex items-center p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-[#4361EE] before:transition-all before:duration-700 hover:text-[#4361EE] hover:before:w-full`}
                                            >
                                                Invoice
                                            </button>
                                        )}
                                    </Tab>
                                    {reccurringinvoice || invoice_to_edit ? (
                                        <>
                                            <Tab className="pointer-events-none -mb-[1px] block rounded p-3.5 py-2 text-white-light dark:text-dark">Payment Collection</Tab>
                                        </>
                                    ) : (
                                        <>
                                            <Tab as={Fragment}>
                                                {({ selected }) => (
                                                    <button
                                                        className={`${
                                                            selected ? 'text-[#4361EE] !outline-none before:!w-full' : ''
                                                        } relative -mb-[1px] flex items-center p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-[#4361EE] before:transition-all before:duration-700 hover:text-[#4361EE] hover:before:w-full`}
                                                    >
                                                        Payment Collection
                                                    </button>
                                                )}
                                            </Tab>
                                        </>
                                    )}

                                    {reccurringinvoice || invoice_to_edit ? (
                                        <>
                                            <Tab className="pointer-events-none -mb-[1px] block rounded p-3.5 py-2 text-white-light dark:text-dark">Distribution</Tab>
                                        </>
                                    ) : (
                                        <>
                                            <Tab as={Fragment}>
                                                {({ selected }) => (
                                                    <button
                                                        className={`${
                                                            selected ? 'text-[#4361EE] !outline-none before:!w-full' : ''
                                                        } relative -mb-[1px] flex items-center p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-[#4361EE] before:transition-all before:duration-700 hover:text-[#4361EE] hover:before:w-full`}
                                                    >
                                                        Distribution
                                                    </button>
                                                )}
                                            </Tab>
                                        </>
                                    )}
                                </Tab.List>

                                {/* <DynamicLinkCover link={`${main_url}${receivables_path}/${inv_id}`}>
                                    <button className="btn btn-danger btn-md">Skip</button>
                                </DynamicLinkCover> */}
                                <Payment_options_banner />
                            </div>

                            <div className="">
                                <form
                                    className=""
                                    onSubmit={handleSubmit(onSubmit)}
                                    // onChange={handleFormEventLister}
                                >
                                    <div className="flex min-h-screen flex-col justify-between">
                                        <div className={`mx-auto mt-[6px] w-[80%] flex-1 lg:w-[90%]  ${selectedTab === 2 ? 'pb-20' : ''} `}>
                                            {/* Tab Panels */}
                                            <Tab.Panels>
                                                <Tab.Panel>
                                                    <div className="m-auto mt-2">
                                                        {/* first form start */}
                                                        <div className=" mb-8 grid grid-cols-1 gap-10 rounded-[6px] bg-gray-100 py-4  dark:bg-black xl:grid-cols-2">
                                                            <div className="w-full ">
                                                                <div className="m-2 p-3 ">
                                                                    <Advance_customer_dropdown
                                                                        label={'Customer'}
                                                                        name={'customer_id'}
                                                                        register={register}
                                                                        validation={true}
                                                                        errors={errors}
                                                                        placeholder={'Find a customer '}
                                                                        setValue={setValue}
                                                                        label_style={'text-black text-[14px] font-[400]'}
                                                                        options={[]}
                                                                        defaultValue={invoice_to_edit?.contact || ''}
                                                                        hide_creditLimit_details={false}
                                                                        searching={true}
                                                                        hide_input_when_select={invoice_to_edit?.contact ? false : true}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className=" w-[99%] rounded-xl px-5 py-7   ">
                                                                <div className="grid grid-cols-1 gap-5 md:grid-cols-3 ">
                                                                    <div className="h-fit">
                                                                        <Global_date_input
                                                                            errors={errors}
                                                                            label={`Invoice Date:`}
                                                                            label_style={'text-[14px] font-[600] dark:text-dark-light'}
                                                                            name={'invoice_date'}
                                                                            defaultValue={default_inv_date()}
                                                                            register={register}
                                                                            validation={true}
                                                                            type={'date'}
                                                                        />
                                                                    </div>
                                                                    <div className="h-fit">
                                                                        <AdvancePaymentTermsDropdown
                                                                            label={'Payment Terms'}
                                                                            label_style={'text-[14px] dark:text-dark-light'}
                                                                            name="payment_term"
                                                                            setValue={setValue}
                                                                            watch={watch}
                                                                            register={register}
                                                                            placeholder={'select terms'}
                                                                            fieldstoshow={'name'}
                                                                            defaultValue={invoice_to_edit?.payment_term || selected_customer?.payment_term || null}
                                                                            validation={true}
                                                                            errors={errors}
                                                                            hideCustom={true}
                                                                        />
                                                                    </div>
                                                                    <div className="h-fit">
                                                                        <Global_date_input
                                                                            errors={errors}
                                                                            label={`Due Date:`}
                                                                            name={'due_date'}
                                                                            defaultValue={default_due_date()}
                                                                            label_style={' text-[14px] font-[600] dark:text-dark-light'}
                                                                            register={register}
                                                                            validation={true}
                                                                            type={'date'}
                                                                        />
                                                                    </div>
                                                                    {reccurringinvoice ? null : (
                                                                        <>
                                                                            <div className="h-fit">
                                                                                <GlobalRefIdInput
                                                                                    label={'Invoice #'}
                                                                                    name={'inv_ID'}
                                                                                    defaultValue={watch('inv_ID') || default_ref_id_ssr || invoice_to_edit?.inv_ID}
                                                                                    register={register}
                                                                                    watch={watch}
                                                                                    setValue={setValue}
                                                                                    validation={true}
                                                                                    errors={errors}
                                                                                    placeholder={'INV-XXXX'}
                                                                                    ref_id={true}
                                                                                    disabled={true}
                                                                                />
                                                                            </div>
                                                                        </>
                                                                    )}

                                                                    <div className="h-fit">
                                                                        <GlobalTextInput
                                                                            label={'Order Number'}
                                                                            label_style={' text-[14px] font-[600] dark:text-dark-light'}
                                                                            name={'order_no'}
                                                                            defaultValue={invoice_to_edit?.order_no || ''}
                                                                            register={register}
                                                                            validation={false}
                                                                            errors={errors}
                                                                            placeholder={'1234567'}
                                                                            isFullWidth={true}
                                                                        />
                                                                    </div>

                                                                    <div className="h-fit">
                                                                        <GlobalTextInput
                                                                            label={'Payment Reference'}
                                                                            label_style={' text-[14px] font-[600] dark:text-dark-light'}
                                                                            name={'payment_ref_no'}
                                                                            defaultValue={invoice_to_edit?.payment_ref_no || ''}
                                                                            register={register}
                                                                            validation={false}
                                                                            errors={errors}
                                                                            placeholder={'1234567'}
                                                                            isFullWidth={true}
                                                                        />
                                                                    </div>

                                                                    <div>
                                                                        <GlobalDropdown
                                                                            label={'Payment Method'}
                                                                            label_style={' text-[14px] dark:text-dark-light font-[600]'}
                                                                            name={'payment_method'}
                                                                            register={register}
                                                                            errors={errors}
                                                                            validation={false}
                                                                            placeholder={'Payment Method'}
                                                                            setValue={setValue}
                                                                            options={pay_methods}
                                                                            watch={watch}
                                                                            defaultValue={pay_methods[0]}
                                                                            searching={true}
                                                                        />
                                                                    </div>
                                                                    {reccurringinvoice || invoice_to_edit ? null : (
                                                                        <>
                                                                            <div className="flex gap-4 md:mt-10">
                                                                                <label htmlFor="" className="font-helvatica text-[14px] text-light_black dark:text-white">
                                                                                    Make Reccurring
                                                                                </label>

                                                                                <label className="relative mb-0 mt-1 h-4 w-7 cursor-pointer">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        {...register('reccurring')}
                                                                                        className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                                                        id="custom_switch_checkbox1"
                                                                                    />
                                                                                    <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                                                </label>
                                                                            </div>
                                                                        </>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {/* first form end */}
                                                        {/* reccurring form start */}
                                                        {check_reccurring ? (
                                                            <>
                                                                {' '}
                                                                <div className="my-5 mb-10 w-full">
                                                                    <Reccurring_form_data form_obj={form_obj} invoice_to_edit={invoice_to_edit} />
                                                                </div>
                                                            </>
                                                        ) : null}

                                                        {/* reccurring form end */}

                                                        <div>
                                                            <div className=" flex flex-col flex-wrap items-center justify-between gap-5 md:flex-row md:gap-0">
                                                                <div className="flex flex-wrap justify-center gap-5 px-2 py-2 md:justify-normal">
                                                                    {tabsArray.map((value, index) => (
                                                                        <button
                                                                            key={index}
                                                                            onClick={() => setCurrentTab(index)}
                                                                            type="button"
                                                                            className={`rounded-md border px-4 py-2 font-helvatica text-[14px]  transition-all duration-300 md:text-[14px] 
                                          ${currentTab === index ? 'btn btn-primary shadow-none' : ' btn hover:btn-primary border-none shadow-none '}`}
                                                                        >
                                                                            {value}
                                                                        </button>
                                                                    ))}
                                                                </div>

                                                                <div className=" px-4 py-2 dark:bg-black">
                                                                    {/*  */}
                                                                    <div className="flex  flex-wrap items-center">
                                                                        <div className="flex  w-[240px]  items-center">
                                                                            <p className="mx-2 whitespace-nowrap text-[11px] text-black dark:text-white md:text-[14px]">
                                                                                {customer_currency ? <> Customer Currency:</> : <>Currency:</>}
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
                                                                                defaultValue={invoice_to_edit?.customer_currency || selected_customer?.currency || current_company?.base_currency}
                                                                                // defaultValue={null}
                                                                                // placeholder={"GBP"}
                                                                            />
                                                                        </div>
                                                                        {customer_currency ? (
                                                                            <>
                                                                                <div className="relative   mt-2 flex items-center pr-1.5 md:mt-0">
                                                                                    <p className="mx-1 text-[11px] text-light_black dark:text-white md:text-[14px]">
                                                                                        1 {current_company?.base_currency}
                                                                                    </p>
                                                                                    =
                                                                                    <p className="mx-1 text-[11px] text-light_black dark:text-white md:text-[14px]">
                                                                                        {current_exchange_rate} {customer_currency}
                                                                                    </p>
                                                                                    <div className="absolute -right-1 -top-1">
                                                                                        <Tippy content="09 Aug 2024 at 3:00pm" theme="primary">
                                                                                            <button type="button" className="">
                                                                                                {tooltip}
                                                                                            </button>
                                                                                        </Tippy>
                                                                                    </div>
                                                                                </div>
                                                                            </>
                                                                        ) : (
                                                                            <></>
                                                                        )}

                                                                        <div className="mx-2 cursor-pointer px-1">
                                                                            <Exchange_rate_dropdown customerCurrency={customer_currency} />
                                                                        </div>

                                                                        <div className="dropdown">
                                                                            <Dropdown
                                                                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                                                btnClassName="p-1 cursor-pointer dropdown-toggle"
                                                                                button={<>{refresh1}</>}
                                                                            >
                                                                                <ul className="!min-w-[170px]">
                                                                                    <li className="mx-2">
                                                                                        <button className="whitespace-nowrap rounded-[6px]" type="button">
                                                                                            Refresh exchange rate
                                                                                        </button>
                                                                                    </li>
                                                                                </ul>
                                                                            </Dropdown>
                                                                        </div>
                                                                    </div>

                                                                    {/*  */}
                                                                </div>
                                                            </div>

                                                            {currentTab === 0 ? (
                                                                <>
                                                                    <Product_table
                                                                        form_obj={form_obj}
                                                                        products={products}
                                                                        initial_product_obj={initial_product_obj}
                                                                        setProducts={setProducts}
                                                                        total_tax={total_tax}
                                                                        setTotal_tax={setTotal_tax}
                                                                        total_discount={total_discount}
                                                                        setTotal_discount={setTotal_discount}
                                                                        shipping_cost={shipping_cost}
                                                                        setShipping_cost={setShipping_cost}
                                                                        adjustment={adjustment}
                                                                        setAdjustment={setAdjustment}
                                                                        netAmount={netAmount}
                                                                        setNetAmount={setNetAmount}
                                                                        deposit={deposit}
                                                                        setDeposit={setDeposit}
                                                                        second_last_balance_due={second_last_balance_due}
                                                                        setSecond_last_balance_due={setSecond_last_balance_due}
                                                                        balance={balance}
                                                                        customer_balance={customer_balance}
                                                                        setBalance={setBalance}
                                                                        rc_payments={rc_payments}
                                                                        setRc_payments={setRc_payments}
                                                                        r_pay_obj={r_pay_obj}
                                                                        customer_currency={customer_currency}
                                                                        files={files}
                                                                        setFiles={setFiles}
                                                                        fetchedFiles={fetchedFiles}
                                                                        setFetchedFiles={setFetchedFiles}
                                                                        invoice_form={true}
                                                                        invoice_to_edit={invoice_to_edit}
                                                                        can_vat_shipping_cost={can_vat_shipping_cost}
                                                                        setCan_vat_shipping_cost={setCan_vat_shipping_cost}
                                                                        vat_shipping_charge={vat_shipping_charge}
                                                                        setVat_shipping_charge={setVat_shipping_charge}
                                                                        addVatOnShippingCharge={addVatOnShippingCharge}
                                                                    />

                                                                    <AttachPaymentGateways form_obj={form_obj} defaultValue={invoice_to_edit?.payment_gateways}  />
                                                                </>
                                                            ) : currentTab === 1 ? (
                                                                <AdvanceTabs form_obj={form_obj} />
                                                            ) : (
                                                                <ShippingDetails form_obj={form_obj} />
                                                            )}
                                                        </div>
                                                    </div>
                                                </Tab.Panel>
                                                <Tab.Panel>
                                                    <div className="mt-8 pb-10">
                                                        {/* Payments methods */}
                                                        <Tab1 inv_id={inv_id} form_obj={form_obj} rc_payments={rc_payments} setRc_payments={setRc_payments} balance={balance} />
                                                    </div>
                                                </Tab.Panel>
                                                <Tab.Panel>
                                                    <div className="pb-10 pt-5">
                                                        {/* distribution methods */}
                                                        <Tab2 inv_id={inv_id} form_obj={form_obj} />
                                                    </div>
                                                </Tab.Panel>
                                            </Tab.Panels>
                                        </div>

                                        <div className={`${selectedTab === 2 ? 'fixed bottom-0' : ''} w-full `}>
                                            {/* last form end */}
                                            <div className={` border bg-light_bg_grey py-1  dark:border-black dark:bg-black  ${selectedTab === 2 ? '' : ' mb-2'}`}>
                                                <div className="mx-auto flex w-[90%] flex-wrap  items-center justify-center gap-4 p-3 md:flex-nowrap md:justify-between ">
                                                    <div className="flex items-center gap-3">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                start_routing('', 'back');
                                                            }}
                                                            disabled={mutation?.isPending || false}
                                                            className="btn btn-danger shadow-none"
                                                        >
                                                            Cancel
                                                        </button>
                                                        {!invoice_to_edit && (
                                                            <>
                                                                {!check_reccurring && (
                                                                    <Dynamic_btn
                                                                        loading={mutation.isPending}
                                                                        disabled={mutation.isPending}
                                                                        onClick={() => {
                                                                            setQuickDraft(true);
                                                                        }}
                                                                        type={'submit'}
                                                                        className={'btn btn-warning shadow-none'}
                                                                        text={'Save as Draft'}
                                                                    />
                                                                )}
                                                            </>
                                                        )}
                                                    </div>

                                                    <div className="md:text-md text-sm text-[#4361EE]">
                                                        {!invoice_to_edit && (
                                                            <>
                                                                <span className="cursor-pointer " onClick={previewInvoice}>
                                                                    Preview {'   |   '}
                                                                </span>
                                                                {/* <span className="cursor-pointer ">Print{'   |   '}</span> */}
                                                                <span className="cursor-pointer" onClick={clearForm}>
                                                                    Clear
                                                                </span>
                                                            </>
                                                        )}
                                                        {invoice_to_edit && sending_schedule_date ? (
                                                            <>
                                                                <p>
                                                                    Invoice is Scheduled to send on <strong className="font-semibold">{moment(sending_schedule_date).format('DD/MM/YYYY')}</strong>
                                                                </p>
                                                            </>
                                                        ) : null}
                                                    </div>

                                                    <div>
                                                        {mutation?.isPending ? (
                                                            <WheelLoaderIcon className="h-7 w-7" />
                                                        ) : (
                                                            <>
                                                                {invoice_to_edit ? (
                                                                    <>
                                                                        <button type="submit" className="btn btn-primary">
                                                                            Save
                                                                        </button>
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <div className="flex cursor-pointer items-center  gap-4">
                                                                            {sending_schedule_date ? (
                                                                                <>
                                                                                    <div className="mr-10 flex w-[200px] justify-between">
                                                                                        <p>{moment(sending_schedule_date).format('DD/MM/YYYY')}</p>
                                                                                        <button
                                                                                            onClick={() => {
                                                                                                setValue('sending_schedule_date', null);
                                                                                            }}
                                                                                        >
                                                                                            <IconX className="h-6 w-6 text-danger" />
                                                                                        </button>
                                                                                    </div>
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    {!check_reccurring && (
                                                                                        <div
                                                                                            onClick={() => {
                                                                                                setModel(true);
                                                                                            }}
                                                                                        >
                                                                                            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                                                                                                <path
                                                                                                    d="M10.804 18.1532C6.20154 18.1532 2.4707 14.6089 2.4707 10.2365C2.4707 5.86412 6.20154 2.31982 10.804 2.31982C14.5357 2.31982 17.659 4.6497 18.7207 7.86149H16.6374"
                                                                                                    stroke="#888EA8"
                                                                                                    stroke-width="1.5"
                                                                                                    strokeLinecap="round"
                                                                                                    strokeLinejoin="round"
                                                                                                />
                                                                                                <path
                                                                                                    d="M10.8027 7.06982V10.2365L12.4694 11.8198M19.0986 11.0282C19.1236 10.7669 19.1361 10.503 19.1361 10.2365M13.3027 18.1532C13.5862 18.064 13.8643 17.9604 14.1361 17.8428M18.1277 14.1948C18.2894 13.9003 18.4325 13.5958 18.5569 13.2812M15.9627 16.7511C16.2505 16.5252 16.5219 16.2819 16.7769 16.0212"
                                                                                                    stroke="#888EA8"
                                                                                                    stroke-width="1.5"
                                                                                                    strokeLinecap="round"
                                                                                                    strokeLinejoin="round"
                                                                                                />
                                                                                            </svg>
                                                                                        </div>
                                                                                    )}
                                                                                </>
                                                                            )}

                                                                            <div className="inline-flex">
                                                                                {/* <button type="submit" className="btn btn-primary ltr:rounded-r-none rtl:rounded-l-none">
                                                                                Create Invoice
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
                                                                            </div> */}
                                                                                <button className="btn btn-primary shadow-none" type="submit">
                                                                                    Create Invoice
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    </>
                                                                )}
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </Tab.Group>
                    </div>
                </motion.div>
            </>

            <div>
                <MainFormAlert eventCurrentState={isFormModified} ErrorMessage={'Are you sure you want to leave?'} />

                <PopUp modal={model} setModal={setModel} maxWidth="max-w-[850px] h-auto" modalTitle="Schedule invoice">
                    <div className="">
                        <div className="h-[1px] w-full bg-gray-300"></div>
                        <div className="p-4 ">
                            <h3 className="pr-16  text-[18px] font-semibold ">
                                Select a date for this invoice to be automatically finalised. You will be able to edit the invoice until this date, or disable scheduling before then.
                            </h3>

                            <h4 className="mt-9  text-[18px] font-semibold">New scheduled date:</h4>
                            <div className="mt-3 w-full max-w-[200px]">
                                <Global_date_input errors={errors} label_style={'text-[14px] font-[400]'} name={'sending_schedule_date'} register={register} validation={true} type={'date'} />
                            </div>
                            <div className="mt-10 flex items-center justify-between gap-3">
                                <button type="button" className="rounded-md bg-danger  px-4 py-2 font-helvatica text-[14px] text-white">
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        ScheduleInvoice();
                                    }}
                                    className="rounded-md border bg-primary  px-4 py-2 font-helvatica text-[14px] text-white "
                                >
                                    Schedule
                                </button>
                            </div>
                        </div>
                    </div>
                </PopUp>
            </div>

            {previewInvoiceData && previewModel ? (
                <>
                    <PopUp modal={previewModel} setModal={setPreviewModal} maxWidth="max-w-[1000px] h-auto" modalTitle="Preview invoice">
                        <Invoice_template invoice={previewInvoiceData} />

                        {/* <p>hello world</p> */}

                        {/* <Resource_not_found/> */}
                    </PopUp>
                </>
            ) : null}
        </>
    );
};

export default Main_form;
