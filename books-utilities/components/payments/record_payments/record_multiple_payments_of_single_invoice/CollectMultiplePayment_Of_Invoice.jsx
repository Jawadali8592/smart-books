'use client';
import DepositAccounts_dropdown from '@/books-utilities/components/chart_of_accounts/child_components/advance/deposit_accounts_dropdown/DepositAccounts_dropdown';
import Rc_payment_dropdowns from '@/books-utilities/components/invoices/create_invoice/small_dropdowns/Rc_payment_dropdowns';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import get_org_chart_of_accounts_hook from '@/books-utilities/context/Get_org_chart_of_accounts_states';
import get_default_ref_id_ssr from '@/books-utilities/utils/actions/get_default_ref_id';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { deposit_methods, pay_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import { add_collect_payments_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import validateNumber_fn from '@/books-utilities/utils/validations/validate_numbers';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import current_company_hook from '@/books-utilities/context/current_company_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';

const CollectMultiplePayment_Of_Invoice = ({ inv_id, form_obj, rc_payments, setRc_payments, balance }) => {
    // console.log(balance)
    const { current_company } = current_company_hook();
    let currency_symbol = getCurrencySymbol(current_company?.base_currency);

    let collect_payments_field = 'collect_payments';
    const { watch, setValue } = form_obj;

    let r_pay_obj = {
        payment_mode: '',
        deposit_account: {},
        amount: 0,
    };

    const { org_chartofaccounts } = get_org_chart_of_accounts_hook();
    const add_split_payment = () => {
        setRc_payments([...rc_payments, r_pay_obj]);
    };

    function add_rc_amounts(index, val, key) {
        let value = val || 0;

        const payments = [...rc_payments];
        payments[index][key] = value;
        setRc_payments(payments);
    }
    const remove_rc_pay = (index) => {
        const payments = [...rc_payments];
        payments.splice(index, 1);
        setRc_payments(payments);
    };

    const sumOfAmounts = rc_payments.reduce((sum, item) => sum + item.amount, 0);

    const router = useRouter();

    // const mutation = useMutation({
    //     mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
    //     onError: (error, variables, context) => {
    //         toast.error(error.message);
    //     },
    //     onSuccess: async (data, variables, context) => {
    //         toast.success(data?.msg);
    //         await revalidate();
    //         // const path = `${main_url}${receivables_path}/${invoice?.id}`;
    //         // start_routing(path, 'replace');
    //         router.refresh();
    //     },
    // });

    async function setvalues() {
        let payloadobj = {
            records_payments: rc_payments,
        };
        if (!payloadobj?.pay_no) {
            const default_number = await get_default_ref_id_ssr('payment');
            payloadobj.pay_no = default_number;
        }
        setValue(collect_payments_field, payloadobj);
    }

    useEffect(() => {
        setvalues();
    }, [rc_payments]);

    // const onSubmit = async (data) => {
    //     let invoice_id = inv_id;

    //     let payloadobj = {
    //         pay_no: default_number,
    //         inv_id: invoice_id,
    //         records_payments: rc_payments,
    //     };

    //     mutation.mutate({
    //         url: `${process.env.BACKEND_URL}${add_collect_payments_api_path}`,
    //         payload: payloadobj,
    //     });
    // };

    return (
        <div className="max-w-[450px]">
            <div className="my-2 px-3">
                {/* <div className="relative grid  grid-cols-1 items-center gap-3  xl:grid-cols-2 2xl:grid-cols-3">
                    <div>
                        <label htmlFor="" className="text-[14px]">
                            Payment Method
                        </label>
                    </div>
                    <div>
                        <label htmlFor="" className="text-[14px]">
                            Deposit to
                        </label>
                    </div>
                    <div>
                        <label htmlFor="" className="text-[14px]">
                            Amount Received
                        </label>
                    </div>
                </div> */}
                {rc_payments?.map((obj, index) => {
                    return (
                        <>
                            <div className="relative mt-4  grid grid-cols-1 items-center gap-3   xl:grid-cols-2 2xl:grid-cols-3">
                                <div className="w-full">
                                    
                                     <div>
                        <label htmlFor="" className="text-[14px]">
                            Payment Method
                        </label>
                    </div>
                                    
                                    <Rc_payment_dropdowns
                                        className={`form-input mt-[5px] flex w-full cursor-pointer items-center  justify-between rounded-lg px-4 py-2 text-start  text-[14px] font-[400] transition duration-200 hover:border-primary`}
                                        defaultValue={obj?.payment_mode || pay_methods[0]}
                                        placeholder={'payment mode'}
                                        options={pay_methods}
                                        set_func={(val) => {
                                            add_rc_amounts(index, val, 'payment_mode');
                                        }}
                                    />
                                </div>
                                <div className="w-full">
                                   
                                   <div>
                        <label htmlFor="" className="text-[14px]">
                            Deposit to
                        </label>
                    </div> 
                                   
                                   
                                    <DepositAccounts_dropdown onAccountSelect={(account) => add_rc_amounts(index, account, 'deposit_account')} default_account={obj?.deposit_account} />
                                </div>
                                <div className="flex w-full flex-col">
                                  
                                    <div>
                        <label htmlFor="" className="text-[14px]">
                            Amount Received
                        </label>
                    </div>
                                  
                                    <input
                                        value={obj?.amount}
                                        onChange={(e) => {
                                            add_rc_amounts(index, parseFloat(validateNumber_fn(e.target.value)), 'amount');
                                        }}
                                        id={'rc_amount'}
                                        type={'number'}
                                        className={`form-input`}
                                        placeholder={'0'}
                                    />
                                </div>
                                {index > 0 ? (
                                    <>
                                        <i
                                            onClick={() => {
                                                remove_rc_pay(index);
                                            }}
                                            className="absolute right-[-30px] top-[35px] hidden cursor-pointer md:block "
                                        >
                                            <IconTrashLines className="text-danger" />
                                        </i>
                                    </>
                                ) : null}
                            </div>

                            {index > 0 ? (
                                <>
                                    <i
                                        onClick={() => {
                                            remove_rc_pay(index);
                                        }}
                                        className="mt-6 block cursor-pointer md:hidden "
                                    >
                                        <IconTrashLines className="text-danger" />
                                    </i>
                                </>
                            ) : null}
                        </>
                    );
                })}
            </div>

            <div className="mt-6  md:flex pl-4  items-start justify-between 2xl:flex-nowrap">
                <button type="button" onClick={add_split_payment} className="btn btn-outline-primary">
                    +  Add Split Payment
                </button>

                <div>
                    <div className="flex mt-1 items-center gap-6">
                        <h2 className="text-[14px] text-black">Total</h2>

                        <div className="flex w-[130px] items-center  gap-3 rounded-md  border border-primary bg-primary text-white">
                            <span className="block rounded-l-md  py-2 pl-2 text-[14px] font-[700]">{currency_symbol}</span>

                            <input
                                value={sumOfAmounts || 0}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] text-black outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                        <h2 className="text-[14px] text-black">Balance</h2>

                        <div className="flex w-[130px] items-center  gap-3 rounded-md  border border-primary bg-primary text-white">
                            <span className="block rounded-l-md  py-2 pl-2 text-[14px] font-[700]">{currency_symbol}</span>

                            <input
                                value={balance || 0}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] text-black outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>
                </div>
            </div>
            {/* <Dynamic_btn
                text={'Submit'}
                type={'button'}
                onClick={() => {
                    onSubmit();
                }}
                loading={mutation.isPending}
                disabled={mutation.isPending}
            /> */}
        </div>
    );
};

export default CollectMultiplePayment_Of_Invoice;
