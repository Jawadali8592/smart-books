'use client';
import { toast } from 'sonner';
import { useEffect } from 'react';
import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Loader } from '@mantine/core';
import { exitCross, small_bottom_arrow } from '@/books-utilities/components/global/SVGS/AllSvgs';
import current_company_hook from '@/books-utilities/context/current_company_states';
import useDisableNumberInputScroll from '@/books-utilities/utils/hooks/disable_number_scroll';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { apply_credits_api_path, get_pending_invoices_of_customer_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { getCreditsOfCustomers_rq_key, getUnpaidInvoicesOfCustomers_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useRouter } from 'next/navigation';

const Apply_credit_button = ({ customer_id, credit_note_id, amount }) => {
    const router = useRouter();
    const queryClient = useQueryClient();
    // console.log(customer_id);
    // console.log(credit_note_id);
    // console.log(amount);

    const { current_company } = current_company_hook();
    var currency = current_company?.currency || '';
    const [pending_invoices, set_pending_invoice] = useState([]);
    const [credit_amounts, set_credit_amounts] = useState([]);
    const [total_invoice_balance, set_total_invoice_balance] = useState(0);
    const [show_credit_model, set_show_credit_model] = useState(false);

    // console.log(credit_amounts);

    // get unpaid invoices ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    const { isPending, error, data, refetch } = useQuery({
        queryKey: [getUnpaidInvoicesOfCustomers_rq_key, show_credit_model],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_pending_invoices_of_customer_api_path}`, { customer_id: customer_id });
            return data;
        },
        staleTime: 5 * 1000, // 5 minutes
        cacheTime: 5 * 1000, // 5 minutes
        retry: 2, // Retry twice on failure
        // refetchOnWindowFocus: false, // Prevent auto-refetch
        refetchOnMount: true,
    });

    useEffect(() => {
        if (data?.payload?.invoices) {
            set_pending_invoice(data?.payload?.invoices);
        }
    }, [data]);

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            router.refresh();
            await revalidate();
            queryClient.invalidateQueries({ queryKey: [getCreditsOfCustomers_rq_key] });
            toast.success(data?.msg);
            set_show_credit_model(false);
        },
    });

    useEffect(() => {
        if (pending_invoices) {
            const arr_for_credits = pending_invoices?.map((obj) => {
                let object_to_return = {};

                (object_to_return.invoice_id = obj?.id), (object_to_return.currency = obj?.base_currency);
                object_to_return.credit_note_id = credit_note_id;
                object_to_return.customer_id = customer_id;
                object_to_return.amount = 0;

                return object_to_return;
            });
            set_credit_amounts(arr_for_credits);
        }
    }, [pending_invoices, customer_id]);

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

    const totalCreditsApplied = credit_amounts.reduce((sum, item) => sum + item.amount, 0);

    useEffect(() => {
        if (show_credit_model) {
            window.document.body.style.overflow = 'hidden';
        } else {
            window.document.body.style.overflow = 'visible';
        }
    }, [show_credit_model]);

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
            {/* modal */}
            <div className={`fixed inset-0 z-[9999999] flex justify-center bg-black/50 pt-10  transition-opacity duration-500 ${show_credit_model ? 'visible opacity-100' : 'invisible opacity-0'}`}>
                <div
                    className={`mt-10 h-fit w-full  max-w-5xl overflow-hidden rounded-xl  bg-white shadow-lg transition-transform duration-700 ease-in-out ${
                        show_credit_model ? 'translate-y-0' : '-translate-y-[200%]'
                    }`}
                >
                    <div className="xrounded-t-xl flex items-center justify-between bg-[#E0E6ED66] px-4 py-2">
                        <h3 className="text-[14px] font-semibold">Apply Credits</h3>
                        <span onClick={() => set_show_credit_model(false)} className="cursor-pointer ">
                            {exitCross}
                        </span>
                    </div>

                    {/* ------------- */}

                    {isPending && <Loader className="mx-auto my-5" />}

                    {data ? (
                        <>
                            {' '}
                            <div className="px-7 pb-10">
                                <div className="my-7 flex justify-end">
                                    <span className="text-[14px] font-medium ">Credit Amount: {amount}</span>
                                </div>

                                <table className="w-full">
                                    <tbody>
                                        {/* head */}

                                        <tr className=" rounded-3xl bg-[#E0E6ED66]">
                                            <th className="px-3 py-2 text-left font-inter text-sm font-normal">Invoice Number</th>
                                            <th className="px-3 py-2 text-left font-inter text-sm font-normal">Due Date</th>
                                            <th className="font-intert px-3 py-2 text-left text-sm font-normal">Invoice Amount</th>
                                            <th className="px-3 py-2 text-left font-inter text-sm font-normal">Balance</th>
                                            <th className="px-3 py-2  font-inter text-sm font-normal  text-center ">Credits to Apply</th>

                                            <th className="text-rightpx-3 py-2 font-inter text-sm font-normal"></th>
                                        </tr>

                                        {/* head */}
                                        {/* rows start */}

                                        {pending_invoices?.map((obj, index) => {
                                            return (
                                                <>
                                                    <tr className="border-b border-slate-200">
                                                        <th className="px-3 py-1 text-left font-inter text-[14px] font-normal">
                                                            {obj?.inv_ID} <span className="text-[12px] ">( {obj?.createdAt ? convert_date(obj?.createdAt) : null})</span>
                                                        </th>
                                                        <th className="px-3 py-1 text-left font-inter text-[14px] font-normal">
                                                            {obj?.due_date ? convert_date(obj?.due_date) : null}
                                                            {/* {obj?.due_date} */}
                                                        </th>
                                                        <th className="font-intert px-3 py-1 text-left text-[14px] font-normal">£{obj?.invoice_amount}</th>
                                                        <th className="px-3 py-1 text-left font-inter text-[14px] font-normal">
                                                            {/* £{obj?.invoice_balance - obj?.invoice} */}£{obj?.invoice_balance}
                                                        </th>

                                                        <th className="px-3 py-1 text-right font-inter text-[14px] font-normal ">
                                                            <div>
                                                                <input
                                                                    value={obj.amount}
                                                                    onChange={(e) => {
                                                                        add_credit_amount(index, parseFloat(validateNumber(e.target.value)), 'amount');
                                                                    }}
                                                                    id={'amount'}
                                                                    type={'number'}
                                                                    className={`my-1 w-[150px]  form-input`}
                                                                    placeholder={'0'}
                                                                    step={'0.00'}
                                                                />
                                                            </div>
                                                        </th>

                                                        <th className="font-intert flex min-h-full items-center justify-center px-3 py-3 text-[15px] font-normal">
                                                            <span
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
                                            <span className="text-sm">Credits Applied:</span>
                                            <span className="text-sm">{totalCreditsApplied || 0}</span>
                                        </div>

                                        <div className="flex items-center justify-between gap-10 rounded-3xl bg-[#E0E6ED66] px-5 py-1">
                                            <span className="text-sm">Remaining Credits:</span>
                                            <span className="text-sm">{amount - totalCreditsApplied}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 ">
                                    {mutation.isPending ? (
                                        <div>
                                            <Loader />
                                        </div>
                                    ) : (
                                        <button type="submit" onClick={handleSubmit} className="btn btn-primary">
                                            Apply Credits
                                        </button>
                                    )}

                                    <button type="button" onClick={() => set_show_credit_model(false)} className="btn btn-outline-danger">
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : null}

                    {error && <Resource_not_found />}
                </div>
            </div>

            {/* modal */}

            <div
                className="m-1 mx-1 flex gap-2 cursor-pointer items-center justify-start dark:text-dark-light  rounded-md  p-2 px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
                onClick={() => set_show_credit_model(true)}
            >
                <svg height="18" width="18" fill="none" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M9.22941 1.65662H9.42988C11.8238 1.65662 13.0223 1.65662 13.8535 2.24262C14.0915 2.41005 14.303 2.60979 14.4814 2.83376C15.1041 3.61657 15.1041 4.74304 15.1041 6.99746V8.86635C15.1041 11.0422 15.1041 12.1305 14.7597 12.9992C14.206 14.3967 13.0355 15.4982 11.5507 16.0195C10.6276 16.3434 9.47247 16.3434 7.15931 16.3434C5.83897 16.3434 5.17806 16.3434 4.65081 16.1583C3.80265 15.8602 3.13366 15.2309 2.81716 14.4326C2.62036 13.9362 2.62036 13.3142 2.62036 12.071V9"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="0.657947"
                    />
                    <path
                        d="M15.1042 9C15.1042 9.64913 14.8463 10.2717 14.3873 10.7307C13.9283 11.1897 13.3057 11.4476 12.6566 11.4476C12.1675 11.4476 11.5911 11.3624 11.116 11.4894C10.9084 11.5452 10.7192 11.6546 10.5673 11.8065C10.4153 11.9585 10.306 12.1477 10.2502 12.3552C10.1231 12.8303 10.2083 13.4068 10.2083 13.8958C10.2083 14.2173 10.145 14.5355 10.022 14.8325C9.89901 15.1294 9.71872 15.3992 9.49145 15.6265C9.26417 15.8538 8.99436 16.0341 8.6974 16.1571C8.40045 16.2801 8.08218 16.3434 7.76077 16.3434M3.35474 3.49246C3.71603 3.12089 4.67655 1.65662 5.19058 1.65662M5.19058 1.65662C5.70462 1.65662 6.66513 3.12089 7.02643 3.49246M5.19058 1.65662V7.53132"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="0.657947"
                    />
                </svg>
                <p className="font-helvatica text-[14px] ">Apply to invoice</p>
            </div>
        </div>
    );
};

export default Apply_credit_button;
