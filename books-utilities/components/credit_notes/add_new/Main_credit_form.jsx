'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { creditNoteStatus } from '@/app/constants/dropdowns';

import { useState } from 'react';

import current_company_hook from '@/books-utilities/context/current_company_states';
import invoice_items_hook from '@/books-utilities/context/invoice_items_states';
import selected_customer_hook from '@/books-utilities/context/customer_states';
import { initial_product_obj_sample } from '@/books-utilities/context/initial_state_values';
import { toast } from 'sonner';
import Advance_customer_dropdown from '@/books-utilities/components/customers/advance_dropdowns/Advance_customer_dropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { GoToSvg, settings } from '@/books-utilities/components/global/SVGS/AllSvgs';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import Product_table from '@/books-utilities/components/invoices/create_invoice/Product_table';
import { useMutation } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import { add_credit_notes_api_path, credit_notes_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Global_date_input from '@/components/global/Global_date_input';
import Dynamic_btn from '../../global/Dynamic_btn';
import GlobalRefIdInput from '@/components/global/GlobalRefIdInput';
import { method } from 'lodash';
import { creditnotes_path } from '@/books-utilities/links/ALL_links';
import main_url_hook from '@/books-utilities/context/main_url_states';
import Payment_options_banner from '../../global/paymentoptions_banner/Payment_options_banner';

const Main_credit_form = ({ default_ref_id_ssr, creditNote_to_edit, editMode }) => {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const form_obj = { register, handleSubmit, watch, setValue, reset, errors };
    const { start_routing } = custom_router_hook();

    const router = useRouter();
    const params = useParams();

    var initial_product_obj = { ...initial_product_obj_sample };
    let r_pay_obj = {
        paymode: '',
        deposit: '',
        amount: 0,
    };
    const [rc_payments, setRc_payments] = useState([r_pay_obj]);
    const { products, setProducts } = invoice_items_hook();
    const { current_company } = current_company_hook();
    const { selected_customer } = selected_customer_hook();
    const [shipping_cost, setShipping_cost] = useState(0);
    const [adjustment, setAdjustment] = useState(0);
    const [total_tax, setTotal_tax] = useState(0);
    const [total_discount, setTotal_discount] = useState(0);
    const [netAmount, setNetAmount] = useState(0);
    const [deposit, setDeposit] = useState(0);
    const [second_last_balance_due, setSecond_last_balance_due] = useState(0);
    const [balance, setBalance] = useState(0);
    const [customer_balance, setCustomer_balance] = useState(0);
    const { main_url } = main_url_hook();

    const [files, setFiles] = useState({
        newFile: [],
        deletedFile: [],
    });

    const [fetchedFiles, setFetchedFiles] = useState([]);

    const customer_currency = selected_customer?.currency ?? current_company?.base_currency;

    // if invoice is in edit mode ///////////////////////////////////////////////////////////

    useEffect(() => {
        if (creditNote_to_edit && editMode) {
            const creditNote_to_edit_listItems =
                creditNote_to_edit?.credit_items.map((obj) => {
                    obj.sales_tax_value = Number(obj?.tax?.value) || 0;
                    return obj;
                }) || [];

            setProducts([...creditNote_to_edit_listItems]);
            setAdjustment(creditNote_to_edit?.adjustment);
            setShipping_cost(creditNote_to_edit?.shipping_cost);
        }
        if (creditNote_to_edit && creditNote_to_edit?.creditnote_files?.length) {
            setFetchedFiles(creditNote_to_edit?.creditnote_files);
        }
    }, [creditNote_to_edit, editMode]);

    // if invoice is in edit mode ///////////////////////////////////////////////////////////

    useEffect(() => {
        // Calculate the sum of all amounts
        // const sumOfAmounts = rc_payments.reduce((sum, item) => sum + item.amount, 0);
        // Update the balance
        // setBalance(() => second_last_balance_due - sumOfAmounts);
        setBalance(() => second_last_balance_due);
    }, [rc_payments, second_last_balance_due]);

    const mutation = useMutation({
        mutationFn: ({ url, payload, method }) => upload_api_template_fn({ url, payload, method }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            toast.success(`${data?.msg || data?.message}`);
            // queryClient.invalidateQueries({ queryKey: [rq_num_of_invoices] });
            if (data?.payload?.id) {
                if (editMode) {
                    const path = `${main_url}${creditnotes_path}/${data?.payload?.id}`;
                    start_routing(path, 'replace');
                } else {
                    const path = `${data?.payload?.id}`;
                    start_routing(path, 'replace');
                }
            }
        },
    });

    const onSubmit = async (data) => {
        let alert = '';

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
        data.total_credit_amount = balance;
        // data.customer_invoice_amount = customer_balance;
        data.remaining_credit_amount = balance;
        data.credit_items = products_arr;

        if (current_company?.base_currency) {
            data.base_currency = current_company?.base_currency;
        }
        if (selected_customer?.currency) {
            data.customer_currency = current_company?.base_currency;
        }

        if (creditNote_to_edit && editMode) {
            if (creditNote_to_edit && files?.deletedFile?.length > 0) {
                data.deletedFiles = files?.deletedFile;
            }
        }

        const formData = new FormData();

        Array.from(files?.newFile).forEach((file) => {
            formData.append('files', file);
        });
        formData.append('credit_note_data', JSON.stringify(data));

        // console.log(data);

        if (creditNote_to_edit && editMode) {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${credit_notes_base_api_path}/${creditNote_to_edit?.id}`,
                payload: formData,
                method: 'PUT',
            });
        } else {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${add_credit_notes_api_path}`,
                payload: formData,
            });
        }
    };



    if (!selected_customer && !creditNote_to_edit?.contact) {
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
                            defaultValue={creditNote_to_edit?.contact || ''}
                            searching={true}
                        />
                    </div>
                </>
            );
        }

    // console.log(files);

    const goback = () => {
        start_routing('', 'back');
    };

    return (
        <div className="mx-auto mt-3 w-full">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="w-[80%] lg:w-[90%] mx-auto  flex-1 ">
                    <div className=" flex justify-end">
                        <Payment_options_banner />
                    </div>
                    <div className=" grid grid-cols-1 items-start gap-10  bg-gray-100  dark:bg-black md:mt-3  px-4 py-3 xl:grid-cols-2">
                        <div className="">
                            <div className="m-2 rounded-md p-3  max-w-[700px]">
                                <Advance_customer_dropdown
                                    label={'Customer'}
                                    name={'customer_id'}
                                    register={register}
                                    validation={true}
                                    errors={errors}
                                    placeholder={'Find a customer '}
                                    hide_input_when_select={true}
                                    setValue={setValue}
                                    label_style={'text-black text-[14px] font-[400]'}
                                    options={[]}
                                    defaultValue={creditNote_to_edit?.contact || ''}
                                    searching={true}
                                />
                            </div>
                        </div>

                        <div className="">
                            <div className="h-full rounded-2xl mt-1 p-4 lg:pb-14 ">
                                <div className="grid  max-w-[450px] xl:ml-auto  grid-cols-2 gap-5">
                                    <div>
                                        <Global_date_input
                                            errors={errors}
                                            label={`Credit note Date`}
                                            label_style={"text-[14px] dark:text-dark-light"}
                                            name={'creditnote_date'}
                                            defaultValue={creditNote_to_edit?.creditnote_date || new Date().toISOString().substr(0, 10)}
                                            // label_style={"text-black text-[13px] font-[400]"}
                                            register={register}
                                            validation={true}
                                            type={'date'}
                                        />
                                    </div>

                                    <div>
                                        <Global_date_input
                                            errors={errors}
                                            label={`Expiry Date`}
                                               label_style={"text-[14px] dark:text-dark-light"}
                                            name={'expiry_date'}
                                            defaultValue={creditNote_to_edit?.expiry_date || new Date()}
                                            // label_style={"text-black text-[13px] font-[400]"}
                                            register={register}
                                            validation={false}
                                            type={'date'}
                                        />
                                    </div>

                                    <div>
                                        <GlobalRefIdInput
                                            label={'Credit note #.'}
                                            name={'cn_ID'}
                                            label_style={"text-[14px] dark:text-dark-light"}
                                            defaultValue={watch('cn_ID') || default_ref_id_ssr || creditNote_to_edit?.cn_ID}
                                            register={register}
                                            watch={watch}
                                            setValue={setValue}
                                            validation={true}
                                            errors={errors}
                                            placeholder={'CN-XXX'}
                                            ref_id={true}
                                            disabled={true}
                                        />
                                    </div>

                                    <div>
                                        <GlobalTextInput
                                            label={'Reference #'}
                                            name={'ref'}
                                            setValue={setValue}
                                            label_style={"text-[14px] dark:text-dark-light"}
                                            defaultValue={creditNote_to_edit?.ref || ''}
                                            register={register}
                                            validation={false}
                                            errors={errors}
                                            placeholder={'XXXX'}
                                            isSVG={false}
                                            // SVG_value={settings}
                                            //   SVG_function={handle_payment_modal}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-5">
                        <Product_table
                            form_obj={form_obj}
                            products={products}
                            initial_product_obj={initial_product_obj}
                            setProducts={setProducts}
                            shipping_cost={shipping_cost}
                            setShipping_cost={setShipping_cost}
                            adjustment={adjustment}
                            setAdjustment={setAdjustment}
                            total_tax={total_tax}
                            setTotal_tax={setTotal_tax}
                            total_discount={total_discount}
                            setTotal_discount={setTotal_discount}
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
                            customer_currency={() => customer_currency}
                            files={files}
                            setFiles={setFiles}
                            fetchedFiles={fetchedFiles}
                            setFetchedFiles={setFetchedFiles}
                        />
                    </div>
                </div>

                {/* last form end */}
                <div className="sticky bottom-0 py-2 w-full bg-[#F1F2F3] dark:bg-black">
                    <div className=" mx-auto flex items-center justify-between px-5 py-3 pb-5 w-[80%] lg:w-[90%]">
                        <div>
                            <button
                                type="button"
                                onClick={() => {
                                    goback();
                                }}
                                className="btn btn-danger"
                            >
                                Discard
                            </button>
                        </div>



                        <div>
                            <Dynamic_btn type={'submit'} loading={mutation.isPending} disabled={mutation.isPending} text={'Save as Open'} />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Main_credit_form;
