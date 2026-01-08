'use client';
import React from 'react';
import Image from 'next/image';
import get_country from '@/books-utilities/utils/actions/getcountry_names';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { invoice_badge_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import InvoiceQRcode from './child_components/onlinePayments/InvoiceQRcode';
import current_company_hook from '@/books-utilities/context/current_company_states';

const Invoice_template = ({ invoice }) => {
    // console.log((invoice))
    const related_credits = invoice?.creditapplications || [];
    const related_payments = invoice?.paymentRecords || [];
    function sumRC_payments(data) {
        // if (!jsonData) {
        //   return 0;
        // }
        // // Parse the JSON string into a JavaScript object
        // const data = JSON.parse(jsonData);

        // // Use the reduce method to calculate the sum of the 'amount' fields
        const totalAmount = data.reduce((sum, item) => {
            return sum + item.amount;
        }, 0);

        return totalAmount;
    }

    function sumrelated_credits(data) {
        // Use the reduce method to calculate the sum of the 'amount' fields
        const totalAmount = data.reduce((sum, item) => {
            return sum + item.amount;
        }, 0);

        return totalAmount;
    }

    function calculateTaxAmount(data) {
        let { quantity, unitPrice, taxValue } = data;
        let subTotal = unitPrice * quantity;
        let taxAmount = (subTotal / 100) * taxValue || 0;
        if (taxAmount) {
            return `${getCurrencySymbol(invoice?.base_currency)}${taxAmount}`;
        }
        return '';
    }

    // Calculate total sum of (price * quantity) using reduce
    const totalSubtotal = invoice?.invoice_items?.reduce((accumulator, item) => {
        return accumulator + (item?.price || 0) * (item?.quantity || 0);
    }, 0);
    // total discount //////////
    const totalDiscount = invoice?.invoice_items?.reduce((accumulator, item) => {
        let discount = 0;
        let subTotal = item?.price * item?.quantity;
        if (item?.discount_type == '%') {
            let dicountAmount = (subTotal / 100) * item?.discount || 0;
            discount = dicountAmount;
        } else {
            discount = item?.discount || 0;
        }

        return accumulator + discount;
    }, 0);

    const taxSummary = invoice?.invoice_items
        ?.map((obj) => {
            let taxValue = obj?.tax?.value || obj?.sales_tax_value || '';
            if (taxValue) {
                let subTotal = obj?.price * obj?.quantity;
                let taxAmount = (subTotal / 100) * taxValue || 0;
                let returnObj = { taxValue: `${taxValue}%`, taxAmount };
                return returnObj;
            }
        })
        .filter((obj) => obj != undefined);

    // console.log(invoice)

    // console.log(taxSummary);

    const { current_company } = current_company_hook();

    // console.log(current_company);

    return (
        <>
            {/* invoice_template start */}
            <div className="relative   w-full bg-white px-[40px] lg:px-[70px] pb-4 pt-[40px] lg:pt-[70px] shadow-md dark:bg-black">
                <div className="flex flex-col justify-between">
                    <div>
                        <div className="mb-4 flex items-center justify-between gap-4 text-center">
                            <Image
                                className="object-contain"
                                src={current_company.logo ? current_company.logo : '/books/assets/images/invoicebooks.webp'}
                                height={current_company.logo ? 40 : 25}
                                width={current_company.logo ? 80 : 171}
                                unoptimized={true}
                                alt="invoice_logo"
                            />

                            {/* invoice  */}
                        </div>

                        {/* company info and invoice numbers start */}
                        <div className="mb-8 mt-4 flex items-start justify-between text-center">
                            {invoice?.organization ? (
                                <>
                                    <div className="text-left md:w-[50%]">
                                        <h1 className="font-nunito text-[14px] font-bold dark:text-dark-light">{(invoice?.organization?.name).toUpperCase() || ''}</h1>

                                        {invoice?.organization?.address_1 ? (
                                            <>
                                                <p className="font-nunito text-[14px] dark:text-dark-light">{invoice?.organization?.address_1 || ''}</p>
                                            </>
                                        ) : null}

                                        {invoice?.organization?.address_2 ? (
                                            <>
                                                <p className="font-nunito text-[14px] dark:text-dark-light">{invoice?.organization?.address_2 || ''}</p>
                                            </>
                                        ) : null}

                                        {invoice?.organization?.country ? (
                                            <>
                                                <p className="font-nunito text-[14px] dark:text-dark-light">{get_country(invoice?.organization?.country ?? '') ?? ''}</p>
                                            </>
                                        ) : null}
                                    </div>
                                </>
                            ) : null}

                            <div className="relative flex items-center  text-right">
                                {invoice?.draft && (
                                    <>
                                        <div className=" badge absolute -left-8 -top-1  bg-primary text-[12px] font-semibold">Draft</div>
                                    </>
                                )}
                                <div>
                                    <h1 className="font-montserrat text-[14px] font-bold dark:text-dark-light">INVOICE</h1>
                                    {invoice?.inv_ID ? (
                                        <>
                                            <p className="text-[12px] dark:text-dark-light">Invoice ID : {invoice?.inv_ID}</p>
                                        </>
                                    ) : null}
                                </div>
                            </div>

                            {/* <div className="text-right md:w-[50%]">
                        {invoice?.invoice_balance ? (
                            <>
                                <p className="font-nunito text-[14px] font-medium dark:text-dark-light">Balance Due</p>
                                <h1 className="font-nunito text-[14px] font-medium dark:text-dark-light">
                                    {getCurrencySymbol(invoice?.base_currency)} {invoice?.invoice_balance}
                                </h1>
                            </>
                        ) : null}
                    </div> */}
                        </div>
                        {/* company info and invoice numbers end */}

                        <div className="mb-10 grid grid-cols-1 justify-between  gap-4 md:grid-cols-3">
                            {/* customer data start */}
                            {/* <div className="mr-5 grid w-full md:w-[55%] justify-between md:grid-cols-2 border border-red-500"> */}
                            {invoice?.contact ? (
                                <>
                                    <div>
                                        <p className="font-nunito text-[12px] font-[600] dark:text-dark-light md:text-[14px]">Invoice To:</p>
                                        <h1 className="font-nunito text-[12px] font-semibold text-black dark:text-dark-light md:text-[14px]">{invoice?.contact?.name || ''}</h1>
                                        <p className="font-nunito text-[12px] font-light  dark:text-dark-light md:text-[14px]">{invoice?.contact?.address_1 ?? ''}</p>
                                        <p className="font-nunito text-[12px] font-light dark:text-dark-light md:text-[14px]">{invoice?.contact?.city ?? ''}</p>
                                        <p className="font-nunito text-[12px] font-light dark:text-dark-light md:text-[14px]">{get_country(invoice?.contact?.country ?? '') ?? ''}</p>
                                    </div>
                                </>
                            ) : null}
                            <div className="mt-0">
                                <p className="font-nunito text-[12px] font-semibold dark:text-dark-light md:text-[14px]">Ship To:</p>
                                <h1 className="max-w-[200px] font-nunito text-[12px] font-light  dark:text-dark-light md:text-[14px]">{invoice?.shipping_address || ''}</h1>
                                <p className="font-nunito text-[12px] font-light dark:text-dark-light md:text-[14px]">{invoice?.shipping_date ?? ''}</p>
                                <p className="font-nunito text-[12px] font-light dark:text-dark-light md:text-[14px]">{invoice?.shipping_via ?? ''}</p>
                            </div>
                            {/* </div> */}
                            {/* customer data end */}
                            {/* invoice data start */}
                            <div className="w-full     ">
                                <div className="flex gap-7  border-none md:justify-between md:gap-6">
                                    <p className=" font-nunito text-[12px] font-[600]  dark:text-dark-light md:text-[14px]">Invoice date:</p>

                                    <p className=" text-right font-nunito text-[12px] dark:text-dark-light md:text-[14px]">{invoice?.invoice_date ? convert_date(invoice?.invoice_date) : ''}</p>
                                </div>
                                <div className="flex gap-14 border-none md:justify-between md:gap-6">
                                    <p className=" font-nunito text-[12px]  font-[600] dark:text-dark-light md:text-[14px]">Terms :</p>

                                    <p className=" text-right font-nunito text-[12px] capitalize dark:text-dark-light md:text-[14px]">{(invoice?.payment_term?.name || '') ||(invoice?.terms ? invoice?.terms?.replaceAll('_', ' ') : null)}</p>
                                </div>
                                <div className="flex gap-10 border-none md:justify-between md:gap-6">
                                    <p className=" font-nunito text-[12px]  font-[600] dark:text-dark-light md:text-[14px]">Due Date:</p>

                                    <p className=" text-right font-nunito text-[12px] dark:text-dark-light md:text-[14px]">{invoice?.due_date ? convert_date(invoice?.due_date) : null}</p>
                                </div>
                            </div>
                            {/* invoice data end */}
                        </div>
                        <div className="">
                            <table className="mb-6 w-full ">
                                <tbody>
                                    <tr className="bg-[#E0E6ED]/30 px-2 text-left dark:bg-dark">
                                        <th className="p-3 font-nunito text-[14px] font-semibold dark:text-dark-light">#</th>
                                        <th className="p-3 font-nunito text-[14px] font-semibold dark:text-dark-light">Products / Services</th>
                                        <th className="p-3 font-nunito text-[14px] font-semibold dark:text-dark-light">Qty</th>
                                        <th className="p-3 font-nunito text-[14px] font-semibold dark:text-dark-light">Rate</th>
                                        <th className="p-3 font-nunito text-[14px] font-semibold dark:text-dark-light">Net Amount</th>
                                        <th className="p-3 font-nunito text-[14px] font-semibold dark:text-dark-light">Discount</th>
                                        <th className="p-3 font-nunito text-[14px] font-semibold dark:text-dark-light">Tax</th>
                                        <th className="p-3 text-right font-nunito text-[14px] font-semibold dark:text-dark-light">Amount</th>
                                    </tr>
                                    {invoice?.invoice_items?.map((obj, index) => {
                                        return (
                                            <>
                                                <tr className={`border-b border-slate-300 ${index % 2 === 0 ? 'bg-white' : 'bg-white-light/20'} dark:bg-black`}>
                                                    <td className="p-3 font-montserrat text-[14px] dark:text-dark-light">{index + 1}</td>
                                                    <td className="p-3 font-montserrat text-[14px] dark:text-dark-light">
                                                        {obj?.title || ''} <p className="text-[12px] text-light_grey">{obj?.description || ''}</p>
                                                    </td>
                                                    <td className="p-3 text-[14px] dark:text-dark-light">{obj?.quantity || 0}</td>
                                                    <td className="p-3 text-[14px] dark:text-dark-light">{obj?.price || 0}</td>
                                                    <td className="p-3 text-[14px] dark:text-dark-light">{obj?.price * obj?.quantity || 0}</td>
                                                    <td className="p-3 text-[14px] dark:text-dark-light">
                                                        {obj?.discount ? (
                                                            <>
                                                                {' '}
                                                                {obj?.discount_type != '%' && (obj?.discount_type || '')}
                                                                {obj?.discount} {obj?.discount_type == '%' && (obj?.discount_type || '')}
                                                            </>
                                                        ) : (
                                                            ''
                                                        )}
                                                    </td>
                                                    <td className="p-3 text-[14px] dark:text-dark-light md:text-[14px]">
                                                        <span className="mx-1">
                                                            {calculateTaxAmount({ quantity: obj?.quantity, unitPrice: obj?.price, taxValue: obj?.tax?.value || obj?.sales_tax_value || 0 })}
                                                        </span>
                                                        <span className="dark:text-dark-light">
                                                            {obj?.tax?.value ? <>({obj?.tax?.value}%)</> : <></>}
                                                            {obj?.sales_tax_value ? <>({obj?.sales_tax_value}%)</> : <></>}
                                                        </span>
                                                    </td>
                                                    <td className="p-3 text-right text-[14px] dark:text-dark-light md:text-[14px]">
                                                        {getCurrencySymbol(invoice?.base_currency)}
                                                        {obj?.amount || 0}
                                                    </td>
                                                </tr>
                                            </>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex flex-col rounded-md border p-5 md:flex-row">
                            <div className="w-full md:w-[60%]">
                                <div className="mb-4">
                                    <InvoiceQRcode />
                                </div>
                                <h2 className="font-bold dark:text-dark-light">Bank Transfer</h2>
                                <div className="flex gap-6 ">
                                    <div>
                                        <p className="mb-1 dark:text-dark-light">Reference:</p>
                                    </div>
                                    <div>
                                        <p className="mb-1 dark:text-dark-light">{invoice?.inv_ID || ''}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full md:w-[40%]">
                                <div className="flex justify-between">
                                    <span className="p-1 text-[14px] font-medium dark:text-dark-light md:text-[14px]">Sub Total</span>

                                    <span className="  text-right text-[14px] font-light dark:text-dark-light">{totalSubtotal || 0}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="p-1 text-[14px] font-medium dark:text-dark-light md:text-[14px]">Discount</span>

                                    <span className="  text-right text-[14px] font-light dark:text-dark-light">{totalDiscount || 0}</span>
                                </div>
                                {taxSummary?.map((obj, index) => {
                                    return (
                                        <>
                                            <div className="flex justify-between">
                                                <span className="p-1 text-[14px] dark:text-dark-light md:text-[14px]">
                                                    VAT{index + 1} ({obj?.taxValue})
                                                </span>

                                                <span className="  text-right text-[14px] dark:text-dark-light md:text-[14px]">{obj?.taxAmount}</span>
                                            </div>
                                        </>
                                    );
                                })}

                                <div className="flex justify-between">
                                    <span className="p-1 text-[14px] font-medium dark:text-dark-light md:text-[14px]">Shipping Charges</span>

                                    <span className="  text-right text-[14px] font-light dark:text-dark-light">{invoice?.shipping_cost}</span>
                                </div>
                                {invoice?.taxOnShippingCharge?.id ? (
                                    <>
                                        <div className="flex justify-between">
                                            <span className="p-1 text-[14px] font-medium text-light_grey dark:text-dark-light md:text-[14px]">VAT On Shipping Charges</span>
                                            <span className=" text-right text-[14px] font-light text-light_grey dark:text-dark-light">
                                                {(invoice?.shipping_cost / 100) * invoice?.taxOnShippingCharge?.value}
                                            </span>
                                        </div>
                                    </>
                                ) : null}
                                <div className="flex justify-between">
                                    <span className="p-1 text-[14px]  font-medium dark:text-dark-light">Adjustment</span>

                                    <span className="p-1 text-right text-[14px]  dark:text-dark-light">{invoice?.adjustment}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="p-1 text-[14px] font-semibold dark:text-dark-light">Total</span>

                                    <span className="p-1 text-right text-[14px] font-semibold dark:text-dark-light">{invoice?.invoice_amount}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="p-1 text-[14px] font-light dark:text-dark-light">Deposit</span>

                                    <span className="p-1 text-right text-[14px] font-medium text-[#F00] ">(-) {sumRC_payments(related_payments) || ''}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="p-1 text-[14px] font-medium dark:text-dark-light">Credits Applied</span>

                                    <span className="p-1 text-right text-[14px] font-medium text-[#F00] ">(-) {sumrelated_credits(related_credits) || ''}</span>
                                </div>

                                <div className="flex justify-between font-bold">
                                    <span className="p-1 text-[14px] font-bold dark:text-dark-light">Balance Due</span>

                                    <span className="p-1 text-right text-[14px] font-bold dark:text-dark-light">
                                        {getCurrencySymbol(invoice?.base_currency)} {invoice?.invoice_balance}
                                    </span>
                                </div>
                                {/* <div className="flex justify-between font-bold">
                            <span className=" p-1 text-[14px] font-medium italic text-[green]"> Exchange rate applied</span>

                            <span className=" p-1 text-right text-[14px] font-medium italic text-[green]">({invoice?.exchange_rate})</span>
                        </div> */}
                                <div className="flex justify-end font-bold dark:text-dark-light">
                                    {/* <span className=" p-1 font-nunito text-[14px] italic">In Customer Currency </span> */}

                                    <span className=" text-right text-[14px] font-[600] italic dark:text-dark-light md:text-[14px]">
                                        {/* {getCurrencySymbol(invoice?.customer_currency)} {invoice?.customer_invoice_amount} */}
                                        {invoice?.invoice_balance_in_customer_currency || ''}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="my-10  text-sm ">
                            {invoice?.notes ? (
                                <>
                                    <h2 className="py-2 text-[14px] font-bold dark:text-dark-light">Notes</h2>
                                    <p className="text-[14px] dark:text-dark-light">{invoice?.notes || ''}</p>
                                </>
                            ) : null}
                            {invoice?.description ? (
                                <>
                                    <h2 className="py-2 text-[14px] font-bold dark:text-dark-light">Statement Description</h2>
                                    <p className="text-[14px] dark:text-dark-light">{invoice?.description || ''}</p>
                                </>
                            ) : null}
                        </div>
                    </div>

                    {/* <div className="mx-auto w-fit">
                      
                        <Image src={'/books/assets/images/powerdlogo.webp'} height={'15'} width={'150'} unoptimized={true} alt="invoice_logo" />
                        
                    </div> */}
                </div>
            </div>

            {/* invoice_template snd */}
        </>
    );
};

export default Invoice_template;
