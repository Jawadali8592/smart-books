'use client';
import useDisableNumberInputScroll from '@/books-utilities/utils/hooks/disable_number_scroll';
import React, { useEffect, useState } from 'react';
import { addFullPayment, downArrowGray, filterIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import IconSearch from '@/components/icon/icon-search';

const List_unpaid_invoices = ({
    pending_invoices,
    rc_payments,
    set_invoice_balance_total,
    setRc_payments,
    is_amount_received,
    setTotalPayment,
    setExcessAmount,
    setTotalBalance,
    totalBalance,
    // --
    received_amount_total,
    isManualInput,
    setIsManualInput,
    invoice_balance_total,
    editMode = null,
}) => {
    // let initial_obj = {
    //   id: "rtyryuuiy899089",
    //   inv_ID: "INV-000001",
    //   createdAt: "15/05/2024",
    //   due_date: "06/05/2024",
    //   balance: 10.0,
    //   balance_due: 5,
    //   amount: 0,
    // };
    // console.log(pending_invoices);

    const [searchterm, setSearchterm] = useState('');

    useEffect(() => {
        if (pending_invoices) {
            let totalBalanceSum = 0;
            let invoices_e = pending_invoices?.map((obj) => {
                const newInvoice = { ...obj };
                newInvoice.amount = is_amount_received ? newInvoice.invoice_balance : 0;
                totalBalanceSum += newInvoice.invoice_balance || 0;

                if (newInvoice.default_amount) {
                    newInvoice.amount = newInvoice.default_amount || 0;
                }
                return newInvoice;
            });
            const filteredArray = searchterm ? invoices_e.filter((item) => item.inv_ID.toLowerCase().includes(searchterm.toLowerCase())) : invoices_e;

            setRc_payments(filteredArray);

            set_invoice_balance_total(totalBalanceSum);
            setTotalBalance(totalBalanceSum);
        }
    }, [pending_invoices, is_amount_received, searchterm]);
    // console.log(rc_payments);

    function validateNumber(value) {
        const regex = /^[0-9]+(\.[0-9]+)?$/;
        const match = value.match(regex);

        if (match) {
            const number = parseFloat(match[0]);

            // Remove leading zeros if the number is an integer.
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

    useEffect(() => {
        if (received_amount_total) {
            setIsManualInput(false);
        }
    }, [received_amount_total]);

    useEffect(() => {
        if (rc_payments && received_amount_total !== null && !isManualInput && !editMode) {
            let remainingAmount = received_amount_total; // Start with the total received amount
            let updatedInvoices = [...rc_payments]; // Make a copy of the invoices array
            let excess = 0; // To hold any excess amount if applicable

            // Iterate over each invoice and distribute the received amount
            updatedInvoices = updatedInvoices.map((invoice) => {
                if (remainingAmount > 0) {
                    const invoiceBalance = invoice.invoice_balance || 0;

                    if (remainingAmount >= invoiceBalance) {
                        // If the remaining amount is enough to fully pay the invoice
                        invoice.amount = invoiceBalance; // Set the amount paid to the invoice balance
                        remainingAmount -= invoiceBalance; // Deduct the invoice balance from the remaining amount
                    } else {
                        // If the remaining amount is less than the invoice balance
                        invoice.amount = remainingAmount; // Set the amount paid to the remaining amount
                        remainingAmount = 0; // All remaining amount is used
                    }
                } else {
                    if (invoice.default_amount) {
                        invoice.amount = invoice.default_amount;
                    } else {
                        invoice.amount = 0; // No amount to pay if remainingAmount is zero or negative
                    }
                }
                return invoice;
            });

            // If there's any remaining amount after paying all invoices, set it as excess
            if (remainingAmount > 0) {
                excess = remainingAmount;
            }

            // Update the state with the new invoice payments and excess amount
            // setRc_payments(updatedInvoices);

            setTotalPayment(received_amount_total); // Total payment excluding excess
            // setExcessAmount(excess); // Store any excess amount
        }
    }, [rc_payments, received_amount_total, isManualInput]);

    function add_amounts(index, val, key) {
        setIsManualInput(true);

        let value = val || 0;
        // Create a copy of the invoices array
        const updatedInvoices = [...rc_payments];
        // Modify the specific object in the array
        updatedInvoices[index] = {
            ...updatedInvoices[index],
            [key]: value,
        };
        // Update the state
        setRc_payments(updatedInvoices);

        const total = updatedInvoices.reduce((acc, invoice) => {
            const rcAmount = parseFloat(invoice.amount) || 0;
            return acc + rcAmount;
        }, 0);

        setTotalPayment(total);

        // if (total > invoice_balance_total) {
        //     setExcessAmount(total - invoice_balance_total); // Store the excess amount
        // } else {
        //     setExcessAmount(0); // Reset the excess if total amount is within balance
        // }
    }

    return (
        <>
            <div className="min-w-[800px] pt-8">
                <div>
                    {/* head start */}
                    <div className="flex w-full items-center justify-between rounded-md px-3 py-3 ">
                        <div className="flex items-center gap-5  ">
                            <h2 className="font-inter text-[14px] font-[600] text-black dark:text-white">Unpaid Invoices</h2>
                            <div className="flex items-center gap-2">
                                <span className="cursor-pointer ">{filterIcon}</span>
                                <span className="cursor-pointer ">{downArrowGray}</span>
                            </div>
                            <div>
                                {/* <form
                                    className={`${search && '!block'} absolute inset-x-0 top-1/2 z-10 mx-4 hidden -translate-y-1/2 sm:relative sm:top-0 sm:mx-0 sm:block sm:translate-y-0`}
                                    onSubmit={() => setSearch(false)}
                                > */}
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={searchterm}
                                        className="peer form-input  w-full bg-gray-100  placeholder:tracking-widest dark:bg-transparent dark:text-white sm:bg-transparent ltr:pl-9 ltr:pr-9 ltr:sm:pr-4 rtl:pl-9 rtl:pr-9 rtl:sm:pl-4 "
                                        placeholder="Search.."
                                        onChange={(e) => {
                                            setSearchterm(e.target.value);
                                        }}
                                    />
                                    <button type="button" className="absolute right-0 h-9 w-9 appearance-none peer-focus:text-primary ">
                                        <IconSearch className="mx-auto" />
                                    </button>
                                </div>
                                {/* </form> */}
                                {/* <button
                                    type="button"
                                    // onClick={() => setSearch(!search)}
                                    className="search_btn rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 dark:bg-dark/40 dark:hover:bg-dark/60 sm:hidden"
                                >
                                    <IconSearch className="mx-auto h-4.5 w-4.5 dark:text-[#d0d2d6]" />
                                </button> */}
                            </div>
                        </div>
                        <div>
                            <p className="font-inter text-[14px] text-blue dark:text-white">Clear Payment</p>
                        </div>
                    </div>
                    {/* head end */}

                    {/* table start*/}
                    <table className="w-full">
                        <tbody>
                            {/* head */}
                            <tr className="border-b border-slate-200 dark:text-dark-light bg-[#E0E6ED]/20">
                                <th className="rounded-l-lg  px-3 py-3 text-left font-inter text-[14px] font-[600]  dark:bg-dark">Invoice Number</th>
                                <th className=" px-3 py-3 text-left font-inter text-[14px] font-[600]  dark:bg-dark">Due Date</th>
                                <th className="font-intert  px-3 py-3 text-left text-[14px] font-[600]  dark:bg-dark">Invoice Amount</th>
                                <th className=" px-3 py-3 text-left font-inter text-[14px] font-[600]  dark:bg-dark">Balance</th>
                                <th className=" px-3 py-3 text-right font-inter text-[15px]  font-normal dark:bg-dark">Payment</th>
                                <th className="rounded-r-lg  px-3 py-3 text-right font-inter text-[14px] font-[600] dark:bg-dark"></th>
                            </tr>
                            {/* head */}
                            {/* rows start */}

                            {rc_payments?.map((obj, index) => {
                                return (
                                    <>
                                        <tr className="border-b border-slate-200 transition-all duration-200 hover:bg-[#e0e6ed] dark:hover:bg-dark">
                                            <th className="px-3 py-1 text-left font-inter dark:text-dark-light text-[14px] ">
                                                {obj?.inv_ID} <span className="text-[12px] ">( {obj?.createdAt ? convert_date(obj?.createdAt) : null})</span>
                                            </th>
                                            <th className="px-3 py-1 dark:text-dark-light text-left font-inter text-[14px] ">
                                                {obj?.due_date ? convert_date(obj?.due_date) : null}
                                                {/* {obj?.due_date} */}
                                            </th>
                                            <th className="font-intert px-3 dark:text-dark-light py-1 text-left text-[14px] ">£{obj?.invoice_amount}</th>
                                            <th className="px-3 py-1 text-left font-inter text-[15px] dark:text-dark-light font-normal">
                                                {/* £{obj?.invoice_balance - obj?.invoice} */}£{obj?.invoice_balance}
                                            </th>
                                            <th className="px-3 py-1 text-right font-inter text-[14px] ">
                                                <div>
                                                    <input
                                                        value={obj.amount > obj?.invoice_balance ? obj?.invoice_balance : (obj?.amount || '')}
                                                        onChange={(e) => {
                                                            add_amounts(index, parseFloat(validateNumber(e.target.value)), 'amount');
                                                        }}
                                                        id={'amount'}
                                                        type={'number'}
                                                        className={`my-1 w-[150px] rounded-md border border-slate-300 dark:border-dark dark:bg-transparent bg-light_pink p-2 text-[13px] outline-none dark:bg-dark dark:text-white`}
                                                        placeholder={'0'}
                                                        step={'0.00'}
                                                    />
                                                </div>
                                            </th>

                                            <th className="font-intert flex min-h-full items-center justify-center px-3 py-3 text-[14px]">
                                                <span
                                                    onClick={() => {
                                                        add_amounts(index, obj?.invoice_balance, 'amount');
                                                    }}
                                                    className="block cursor-pointer"
                                                >
                                                    {addFullPayment}
                                                </span>
                                            </th>
                                        </tr>
                                    </>
                                );
                            })}

                            {/* rows end */}

                        </tbody>
                    </table>
                    {rc_payments && rc_payments.length < 1 && (
                        <div className="flex min-h-[20vh] items-center justify-center border-b border-b-slate-200">
                            <p className="text-md text-slate-400">Select customer to get the unpaid invoices associated with that customer</p>
                        </div>
                    )}

                    {/* table end*/}
                    
                </div>
            </div>
        </>
    );
};

export default List_unpaid_invoices;
