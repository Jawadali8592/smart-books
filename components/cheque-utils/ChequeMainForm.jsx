// import { sha } from '@/books-utilities/components/global/SVGS/AllSvgs';
// import React from 'react';

// export default function ChequeMainForm() {
//     return (
//         <div>
//             <div className="flex justify-end mt-3">
//                 <div className=" flex w-fit items-center gap-3 rounded-[6px] border px-5 ">
//                     <span className="flex items-center gap-3">Get paid faster!</span>
//                     <img src="/books/images/payments.png" className="w-[200px] " alt="" />
//                 {sha}
//                 </div>
//             </div>

//         </div>
//     );
// }
'use client';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import Global_date_input from '@/components/global/Global_date_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';

import { useRouter } from 'next/navigation';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { useSelector } from 'react-redux';
import { initial_product_obj_sample } from '@/books-utilities/context/initial_state_values';
import invoice_items_hook from '@/books-utilities/context/invoice_items_states';
import exchange_rate_hook from '@/books-utilities/context/exchange_rate';
import current_company_hook from '@/books-utilities/context/current_company_states';
import selected_customer_hook from '@/books-utilities/context/customer_states';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import Dropdown from '@/components/dropdown';
import PopUp from '@/components/PopUp';

import Advance_supplier_dropdown from '@/books-utilities/components/suppliers/advance_dropdowns/Advance_supplier_dropdown';
import Payment_options_banner from '@/books-utilities/components/global/paymentoptions_banner/Payment_options_banner';
import Currency_dropdown_rhf from '@/books-utilities/components/global/Currency_dropdown_rhf';
import Exchange_rate_dropdown from '@/books-utilities/components/custom_dropdowns/exchange_rate_dropdowns/Exchange_rate_dropdown';
import Product_table from '@/books-utilities/components/invoices/create_invoice/Product_table';
import ShippingDetails from '@/books-utilities/components/invoices/create_invoice/Tabs/ShippingDetails';
import AdvanceTabs from '@/books-utilities/components/invoices/create_invoice/Tabs/AdvanceTabs';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import { closedd } from '@/books-utilities/components/global/SVGS/AllSvgs';

import Global_number_input from '../global/Global_number_input';
import { number_validation_not_required } from '@/books-utilities/utils/validations/input_vaildations';
import { settings } from '@/insightsutils/SVG';
import { deposit_methods, pay_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';

export default function ChequeMainForm({ default_ref_id_ssr, invoice_to_edit, inv_id }) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const [expense_to_edit, setExpense_to_edit] = useState(null);
    const report = ['Assign customer'];
    const [payment_to_edit, setPayment_to_edit] = useState(null);
    const [currentTab, setCurrentTab] = useState(0);
    const status = ['Close', 'Open'];

    const router = useRouter();

    const { start_routing } = custom_router_hook();

    // console.log(invoice_to_edit);
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    // let initial_product_obj =
    //   {
    //     id: "",
    //     title: "",
    //     quantity: 1,
    //     price: 0,
    //     discount: 0,
    //     // sales_tax: 0,
    //     // // tax_type: "%",
    //     // sales_tax_symbol: "",
    //     sale_tax_id: "",
    //     discount_type: "%",
    //     amount: 0,
    //   }
    // const obj = {...initial_product_obj}

    const invoice_to_edit_items =
        invoice_to_edit?.invoice_items.map((obj) => {
            obj.sales_tax_value = Number(obj?.tax?.value) || 0;
            return obj;
        }) || [];

    // console.log(invoice_to_edit_items);

    var initial_product_obj = {
        ...initial_product_obj_sample,
    };
    // states for products
    // const [products, setProducts] = useState([initial_product_obj]);

    // console.log(products);
    const [selectedTab, setSelectedTab] = useState(0);
    const [model, setModel] = useState(false);
    // console.log(model);
    const { products, setProducts } = invoice_items_hook();
    const { current_exchange_rate, set_current_exchange_rate } = exchange_rate_hook();
    const { current_company } = current_company_hook();
    // console.log(current_company)
    const [shipping_cost, setShipping_cost] = useState(0);
    const [adjustment, setAdjustment] = useState(0);
    const [isFormModified, setIsFormModified] = useState(false);
    const [netAmount, setNetAmount] = useState(0);
    const [total_tax, setTotal_tax] = useState(0);
    const [total_discount, setTotal_discount] = useState(0);
    const [deposit, setDeposit] = useState(0);
    const [second_last_balance_due, setSecond_last_balance_due] = useState(0);
    const [balance, setBalance] = useState(0);
    const [customer_balance, setCustomer_balance] = useState(0);
    const [show_modal, set_show_modal] = useState(false);
    function handle_payment_modal() {
        set_show_modal(!show_modal);
    }

    useEffect(() => {
        setCustomer_balance(() => Number((balance * current_exchange_rate).toFixed(2)));
    }, [balance, current_exchange_rate]);

    useEffect(() => {
        if (invoice_to_edit) {
            setProducts([...invoice_to_edit_items]);
            setAdjustment(invoice_to_edit?.adjustment);
            setShipping_cost(invoice_to_edit?.shipping_cost);
            set_current_exchange_rate(invoice_to_edit?.exchange_rate);
        }
    }, []);

    const { selected_customer } = selected_customer_hook();
    const { main_url } = main_url_hook();
    // console.log(main_url)

    let r_pay_obj = {
        paymode: '',
        deposit: '',
        amount: 0,
    };
    const [rc_payments, setRc_payments] = useState([r_pay_obj]);
    const [selected_file, set_selected_file] = useState([]);

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            toast.success(`${data.msg || data.message}`);
            queryClient.invalidateQueries({ queryKey: [rq_num_of_invoices] });
            await revalidate();
            router.refresh();
            if (data?.payload?.id) {
                if (invoice_to_edit) {
                    // router.replace(`${main_url}${receivables_path}/${data?.payload?.id}`);
                    const path = `${main_url}${receivables_path}/${data?.payload?.id}`;
                    start_routing(path, 'replace');
                } else {
                    // router.replace(`${data?.payload?.id}`);
                    const path = `${main_url}${create_invoice_path}?inv_id=${data?.payload?.id}`;
                    start_routing(path, 'replace');
                }
            }
        },
    });

    // function push_inv(params) {
    //     router.replace(`${main_url}${receivables_path}/7755d813-6198-487d-89f1-b33a18531a4c`);
    // }

    const onSubmit = async (data) => {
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

        const formData = new FormData();
        // formData.append('file', selected_file);
        Array.from(selected_file).forEach((file) => {
            formData.append('files', file); // 'files' should match the backend multer field name
        });
        formData.append('invoice_data', JSON.stringify(data));
        console.log(data);
        if (invoice_to_edit) {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${edit_invoice_api_path}/${invoice_to_edit?.id}`,
                payload: formData,
            });
        } else {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${add_invoice_api_path}`,
                payload: formData,
            });
        }
    };

    // console.log(products)
    const form_obj = { register, handleSubmit, watch, setValue, reset, errors };

    const watchedFields = watch();
    useEffect(() => {
        const hasFormChanged = Object.values(watchedFields).some((value) => value !== '');
        if (hasFormChanged) {
            setIsFormModified(true);
        }
    }, [watchedFields]);
    const tabsArray = ['Product/Services', 'Advanced', 'Shipping Details'];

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

    const days = [
        '1 Day',
        '2 Day',
        '3 Day',
        '4 Day',
        '5 Day',
        '6 Day',
        '7 Day',
        '8 Day',
        '9 Day',
        '10 Day',
        '11 Day',
        '12 Day',
        '13 Day',
        '14 Day',
        '15 Day',
        '16 Day',
        '17 Day',
        '18 Day',
        '19 Day',
        '20 Day',
        '21 Day',
        '22 Day',
        '23 Day',
        '24 Day',
        '25 Day',
        '26 Day',
        '27 Day',
        '28 Day',
        '29 Day',
        '30 Day',
    ];

    return (
        <div>
            <div className="m-auto w-[90%]">
                <div className=" mt-3 flex justify-end pb-4">
                    {' '}
                    <Payment_options_banner />
                </div>
                <div className="bg-[#F1F2F3] p-4 py-10">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 ">
                        <div className=" py-3">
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

                        <div className="w-full rounded-md   px-7 py-7  xl:m-2 ">
                            <div className="grid gap-6 xl:grid-cols-3 md:grid-cols-2 grid-cols-1">
                                <div>
                                    <Global_date_input errors={errors} label={`Payment Date`} name={'payment_date'} register={register} validation={true} type={'date'} />
                                </div>

                                <div>
                                    <div className="mb-1 flex items-center justify-between">
                                        <label className={'text-[14px] font-[600] text-[#3f3f3f] dark:text-white'}>Cheque Available</label>

                                   
                                    </div>

                                    <Global_number_input
                                        name={'Cheque Number'}
                                        setValue={setValue}
                                        className={`mt-[1px] w-full cursor-pointer rounded-[10px] border border-slate-300 bg-white p-[6px] px-[10px] text-[14px] font-[400]  text-[#252525] outline-none transition duration-200 hover:border-slate-400 dark:bg-black dark:text-white `}
                                        register={register}
                                        validation={number_validation_not_required}
                                        readOnly={true}
                                        errors={errors}
                                        placeholder={'£1,005.00'}
                                        step={'0.001'}
                                    />
                                </div>
                                <div>
                                    <div className="mb-1 flex items-center justify-between">
                                        <label className={'text-[13px] font-[400] text-[#3f3f3f] dark:text-white'}>Payment Amount*</label>
                                    </div>

                                    <Global_number_input
                                        name={'amount_recieved'}
                                        setValue={setValue}
                                        className={`mt-[1px] w-full cursor-pointer rounded-[10px] border border-slate-300 bg-white p-[6px] px-[10px] text-[14px] font-[400]  text-[#252525] outline-none transition duration-200 hover:border-slate-400 dark:bg-black dark:text-white `}
                                        register={register}
                                        validation={number_validation_not_required}
                                        errors={errors}
                                        placeholder={'0'}
                                        step={'0.001'}
                                    />
                                </div>

                                <div>
                                    <GlobalTextInput
                                        label={'Payment # '}
                                        name={'payment_no'}
                                        setValue={setValue}
                                        register={register}
                                        validation={false}
                                        errors={errors}
                                        placeholder={'XXXX'}
                                        isSVG={true}
                                        SVG_value={settings}
                                        SVG_function={handle_payment_modal}
                                    />
                                </div>

                                <div>
                                    <GlobalDropdown
                                        label={'Bank account'}
                                        name={'deposit_to'}
                                        register={register}
                                        errors={errors}
                                        validation={true}
                                        placeholder={'Cash'}
                                        setValue={setValue}
                                        options={deposit_methods}
                                        defaultValue={payment_to_edit?.deposit_to || ''}
                                        // searching={true}
                                    />
                                </div>

                                <div>
                                    <GlobalTextInput
                                        label={'Label'}
                                        name={'reference'}
                                        setValue={setValue}
                                        //   defaultValue={inv_count}
                                        register={register}
                                        validation={false}
                                        errors={errors}
                                        placeholder={'01234567'}
                                    />
                                </div>

                                <div>
                                    <GlobalDropdown
                                        label={'Project / Customer'}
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
                                    <GlobalDropdown
                                        label={'Reporting Tags'}
                                        label_style={' text-[14px] font-[400]'}
                                        name={'Reporting Tags'}
                                        register={register}
                                        errors={errors}
                                        validation={false}
                                        placeholder={'Reporting Tags'}
                                        setValue={setValue}
                                        options={report}
                                        defaultValue={report[0]}
                                        searching={true}
                                    />
                                </div>
                                <div>
                                    {/* <Global_number_input
                                        label={'Bank Charges (if any)'}
                                        name={'bank_charges'}
                                        register={register}
                                        validation={number_validation_not_required}
                                        errors={errors}
                                        placeholder={'bank_charges'}
                                        step={'0.001'}
                                        defaultValue={payment_to_edit?.bank_charges || 0}
                                    /> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12">
                    <div className="mb-3 flex flex-col items-center justify-between gap-5 rounded-lg border border-slate-200 md:flex-row md:gap-0">
                        <div className="px-2 py-2">
                            {tabsArray.map((value, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentTab(index)}
                                    type="button"
                                    className={`rounded-md border px-4 py-2 font-helvatica text-[14px] font-bold transition-all duration-300 md:text-[14px] 
                                          ${currentTab === index ? 'border-[#4361EE] text-[#4361EE]' : 'border-white text-black dark:text-white  '}`}
                                >
                                    {value}
                                </button>
                            ))}
                        </div>

                        <div className=" px-4 py-2 dark:bg-dark">
                            {/*  */}
                            <div className="flex items-center">
                                <div className="flex w-[300px] items-center">
                                    <p className="whitespace-nowrap text-[11px] text-black dark:text-white md:text-[13px]">{selected_customer?.currency ? <> Customer Currency:</> : <>Currency:</>}</p>
                                    <Currency_dropdown_rhf
                                        searching={true}
                                        register={register}
                                        name={'customer_currency'}
                                        validation={true}
                                        errors={errors}
                                        setValue={setValue}
                                        watch={watch}
                                        input={false}
                                        defaultValue={invoice_to_edit?.contact?.currency || selected_customer?.currency || current_company?.base_currency}
                                        // placeholder={"GBP"}
                                    />
                                </div>
                                {selected_customer?.currency ? (
                                    <>
                                        <div className="flex items-center border-x border-slate-300 px-1">
                                            <p className="mx-1 text-[11px] text-light_black dark:text-white md:text-[13px]">
                                                {current_exchange_rate} {selected_customer?.currency}
                                            </p>
                                            =<p className="mx-1 text-[11px] text-light_black dark:text-white md:text-[13px]">1 {current_company?.base_currency}</p>
                                        </div>
                                    </>
                                ) : (
                                    <></>
                                )}

                                <div className="mx-2 cursor-pointer px-1">
                                    <Exchange_rate_dropdown />
                                </div>
                            </div>

                            {/*  */}
                        </div>
                    </div>

                    {currentTab === 0 ? (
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
                            customer_currency={() => watch('customer_currency')}
                            set_selected_file={set_selected_file}
                            selected_file={selected_file}
                            invoice_form={true}
                        />
                    ) : currentTab === 1 ? (
                        <AdvanceTabs form_obj={form_obj} />
                    ) : (
                        <ShippingDetails form_obj={form_obj} />
                    )}
                </div>
            </div>

            <div className="bg-pink dark:bg-dark">
                <div className="mx-auto flex max-w-[90%] flex-wrap items-center justify-center gap-4 p-3 md:flex-nowrap md:justify-between ">
                    <div className="flex items-center gap-3">
                        <button type="button" className="rounded-md border border-[#E7515A] bg-[#E7515A]  px-4 py-2 font-helvatica text-[14px] text-white">
                            Cancel
                        </button>
                        {/* <button type="button" className="rounded-md border border-[#E2A03F] bg-[#E2A03F]  px-4 py-2 font-helvatica text-[14px] text-black">
                            Save as Draft
                        </button> */}
                    </div>

                    <div className="md:text-md text-sm text-[#4361EE]">Save draft</div>

                    {/* <div>
                                                <button type="button" onClick={checkrouting}>
                                                    check routing
                                                </button>
                                            </div> */}

                    <div>
                        {mutation?.isPending ? (
                            <Loader />
                        ) : (
                            <div className="flex cursor-pointer items-center  gap-4">
                                <div className="flex flex-wrap gap-4 md:flex-nowrap">
                                    <div className="inline-flex">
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
                                    </div>

                                    <div className="inline-flex">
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
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
