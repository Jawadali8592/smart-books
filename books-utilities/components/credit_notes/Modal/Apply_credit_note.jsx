'use client';
import { toast } from 'sonner';
import { useEffect } from 'react';
import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import { exitCross } from '@/books-utilities/components/global/SVGS/AllSvgs';
import current_company_hook from '@/books-utilities/context/current_company_states';
import useDisableNumberInputScroll from '@/books-utilities/utils/hooks/disable_number_scroll';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { apply_credits_api_path, get_pending_invoices_of_customer_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { getCreditsAppliedOnInvoice_rq_key, getCreditsOfCustomers_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';

const Apply_credit_note = ({ label, maxWidth, show_credit_model, set_show_credit_model, credit_info_for_invoice, customer_id, set_is_credit_available }) => {
    const queryClient = useQueryClient();
    const { current_company } = current_company_hook();
    var currency = current_company?.currency || '';
    const [pending_invoices, set_pending_invoice] = useState([]);
    const [credit_amounts, set_credit_amounts] = useState([]);
    const [total_invoice_balance, set_total_invoice_balance] = useState(0);

    // console.log(credit_amounts);

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [getCreditsOfCustomers_rq_key] });
            queryClient.invalidateQueries({ queryKey: [getCreditsAppliedOnInvoice_rq_key] });
            toast.success(data?.msg);
            window.location.reload();
        },
    });

    useEffect(() => {
        if (pending_invoices) {
            const arr_for_credits = pending_invoices?.map((obj) => {
                let object_to_return = {};

                (object_to_return.invoice_id = obj?.id), (object_to_return.currency = obj?.base_currency);
                object_to_return.credit_note_id = credit_info_for_invoice.credit_note_id;
                object_to_return.customer_id = customer_id;
                object_to_return.amount = 0;

                return object_to_return;
            });
            set_credit_amounts(arr_for_credits);
        }
    }, [pending_invoices, credit_info_for_invoice]);

    function validateNumber(value) {
        const regex = /^[0-9]+(\.[0-9]+)?$/;
        const match = value.match(regex);

        if (match) {
            const number = parseFloat(match[0]);

            if (Number.isInteger(number) && number > 0) {
                return parseFloat(number.toString().replace(/^0+/, ''));
            } else {
                return number;
            }
        } else {
            return 0;
        }
    }
    useDisableNumberInputScroll();

    function add_credit_amount(index, val, key) {
        let value = val || 0;

        if (value > pending_invoices[index].invoice_balance) {
            toast.error(`The credit amount cannot be greater than the invoice balance of ${pending_invoices[index].invoice_balance}`);
            return;
        }

        const updatedCreditAmount = [...credit_amounts];
        updatedCreditAmount[index] = {
            ...updatedCreditAmount[index],
            [key]: value,
        };
        set_credit_amounts(updatedCreditAmount);
    }

    useEffect(() => {
        if (show_credit_model) {
            window.document.body.style.overflow = 'hidden';
        } else {
            window.document.body.style.overflow = 'visible';
        }
    }, [show_credit_model]);

    const mutation_get = useMutation({
        mutationFn: ({ url, query }) => get_api_template(url, query),
        onError: (error, variables, context) => {
            toast.error(error.message);
            console.log(error.message);
        },
        onSuccess: async (data, variables, context) => {
            console.log(data);
            if (data?.payload?.invoices) {
                set_pending_invoice(data?.payload?.invoices);
            }
        },
    });

    async function getinvoices() {
        mutation_get.mutate({
            url: `${process.env.BACKEND_URL}${get_pending_invoices_of_customer_api_path}`,
            query: {
                customer_id: customer_id,
            },
        });
    }

    useEffect(() => {
        console.log(customer_id + 'customer id');
        if (customer_id) {
            getinvoices();
        }
    }, [customer_id]);

    useEffect(() => {
        if (pending_invoices) {
            const totalInvoiceBalance = pending_invoices?.reduce((sum, invoice) => {
                return sum + invoice.invoice_balance;
            }, 0);

            set_total_invoice_balance(totalInvoiceBalance);
        }
    }, [pending_invoices]);

    const handleSubmit = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${apply_credits_api_path}`,
            payload: { credits: credit_amounts },
        });
    };

    return (
        <div>
            <div className={`fixed inset-0 z-50 flex justify-center bg-black/50 transition-opacity  duration-500 ${show_credit_model ? 'visible opacity-100' : 'invisible opacity-0'}`}>
                <div
                    className={`w-full ${maxWidth && maxWidth} mt-10  h-fit overflow-hidden rounded-[6px] bg-white dark:bg-black shadow-lg transition-transform duration-700 ease-in-out ${
                        show_credit_model ? 'translate-y-0' : '-translate-y-full'
                    }`}
                >
                    <div className=" flex items-center justify-between bg-[#F1F2F3] dark:bg-dark px-4 py-3">
                        <h3 className="text-[14px] dark:text-dark-light ">{label}</h3>
                        <span onClick={() => set_show_credit_model(false)} className="cursor-pointer ">
                            {exitCross}
                        </span>
                    </div>

                    {/* ------------- */}

                    <div className="px-7 pb-7">
                        <div className="my-7 flex justify-end">
                            <span className="text-[14px] dark:text-danger-light">Creditsa Amount: {credit_info_for_invoice?.amount}</span>
                        </div>

                        <table className="w-full">
                            <tbody>
                                {/* head */}

                                <tr className=" rounded-3xl bg-[#F1F2F3] dark:text-danger-light dark:bg-dark">
                                    <th className="px-3 py-2 text-left font-inter text-sm font-normal">Invoice Number</th>
                                    <th className="px-3 py-2 text-left font-inter text-sm font-normal">Due Date</th>
                                    <th className="font-intert px-3 py-2 text-left text-sm font-normal">Invoice Amount</th>
                                    <th className="px-3 py-2 text-left font-inter text-sm font-normal">Balance</th>
                                    <th className="px-3 py-2 text-right font-inter text-sm font-normal">Payment</th>

                                    <th className="text-rightpx-3 py-2 font-inter text-sm font-normal"></th>
                                </tr>

                                {/* head */}
                                {/* rows start */}

                                {pending_invoices?.map((obj, index) => {
                                    return (
                                        <>
                                            <tr key={index} className="border-b border-slate-200">
                                                <th key={index} className="px-3 py-1 text-left dark:text-danger-light font-inter text-[15px] font-normal">
                                                    {obj?.inv_ID} <span className="text-[12px] ">( {obj?.createdAt ? convert_date(obj?.createdAt) : null})</span>
                                                </th>
                                                <th key={index} className="px-3 py-1 text-left font-inter dark:text-danger-light text-[15px] font-normal">
                                                    {obj?.due_date ? convert_date(obj?.due_date) : null}
                                                    {/* {obj?.due_date} */}
                                                </th>
                                                <th key={index} className="font-intert px-3 py-1 dark:text-danger-light text-left text-[15px] font-normal">
                                                    £{obj?.invoice_amount}
                                                </th>
                                                <th key={index} className="px-3 py-1 text-left dark:text-danger-light font-inter text-[15px] font-normal">
                                                    {/* £{obj?.invoice_balance - obj?.invoice} */}£{obj?.invoice_balance}
                                                </th>

                                                <th key={index} className="px-3 py-1 text-right font-inter text-[15px] font-normal">
                                                    <div key={index}>
                                                        <input
                                                            key={index}
                                                            value={obj.amount}
                                                            onChange={(e) => {
                                                                add_credit_amount(index, parseFloat(validateNumber(e.target.value)), 'amount');
                                                            }}
                                                            id={'amount'}
                                                            type={'number'}
                                                            className={`my-1 w-[150px] rounded-md dark:bg-dark border dark:border-black border-slate-300 p-2 text-[13px] dark:text-danger-light outline-none`}
                                                            placeholder={'0'}
                                                            step={'0.00'}
                                                        />
                                                    </div>
                                                </th>

                                                <th key={index} className="font-intert flex min-h-full items-center justify-center px-3 py-3 text-[15px] font-normal">
                                                    <span
                                                        key={index}
                                                        // onClick={() => {
                                                        //   add_rc_amounts(
                                                        //     index,
                                                        //     obj?.invoice_balance,
                                                        //     "rc_amount"
                                                        //   );
                                                        // }}
                                                        className="block cursor-pointer"
                                                    >
                                                        {/* {addFullPayment} */}
                                                    </span>
                                                </th>
                                            </tr>
                                        </>
                                    );
                                })}

                                {/* rows end */}
                            </tbody>
                        </table>

                        <div className="flex justify-end">
                            <div>
                                <div className="my-3 flex items-center justify-between gap-10 rounded-3xl px-5 py-1">
                                    <span className="text-sm">Amount to Credit:</span>
                                    <span className="text-sm">0.00</span>
                                </div>

                                <div className="dark:text-danger-light flex items-center justify-between gap-10 rounded-[6px] bg-[#F1F2F3] dark:bg-dark px-5 py-2">
                                    <span className="text-sm">Invoice Balance Due:</span>
                                    <span className="text-sm">{total_invoice_balance}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 ">
                            {mutation.isPending ? (
                                <div>
                                    <Loader />
                                </div>
                            ) : (
                                <button onClick={handleSubmit} className="btn btn-primary text-[12px]">
                                    Apply Credits
                                </button>
                            )}

                            <button onClick={() => set_show_credit_model(false)} className="btn btn-outline-danger">
                                Cancel
                            </button>
                        </div>
                    </div>

                    {/* ------------- */}
                </div>
            </div>
        </div>
    );
};

export default Apply_credit_note;
