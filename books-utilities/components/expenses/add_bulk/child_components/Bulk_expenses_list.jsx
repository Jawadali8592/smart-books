'use client';
import React, { useState } from 'react';

import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';

import current_company_hook from '@/books-utilities/context/current_company_states';
import Bulk_expenses_row from './Bulk_expenses_row';
import PerfectScrollbar from 'react-perfect-scrollbar';

const Bulk_expenses_list = ({ rows, setRows, subTotal, setSubTotal, totalTax, setTotalTax, createEmptyRow }) => {
    // console.log(rows);

    const company_taxes = company_taxes_hook();
    const { current_company } = current_company_hook();

    let currency = current_company?.base_currency || '';
console.log(currency)
    const taxes = company_taxes;

    const handleAccountSelect = (index, account) => {
        const newRows = [...rows];
        newRows[index].account_id = account.id;
        newRows[index].account_name = account.account_name;
        setRows(newRows);
    };

    const handlepaid_through_AccountSelect = (index, account) => {
        const newRows = [...rows];
        newRows[index].paid_through_account_id = account.id;
        newRows[index].paid_through_account_name = account.account_name;
        setRows(newRows);
    };

    const handleCustomerSelect = (index, obj) => {
        const newRows = [...rows];
        newRows[index].customer_id = obj.id;
        newRows[index].customer_name = obj.name;
        setRows(newRows);
    };

    const handleSupplierSelect = (index, obj) => {
        const newRows = [...rows];
        newRows[index].supplier_id = obj.id;
        newRows[index].supplier_name = obj.name;
        setRows(newRows);
    };

    const handleTaxSelect = (index, tax) => {
        const newRows = [...rows];

        // Safety check for tax
        if (tax) {
            newRows[index].tax_id = tax.id;
            newRows[index].tax_value = tax.value;
            setRows(newRows);
            calculateTotal();
        } else {
            console.error('Selected tax is undefined', tax);
        }
    };

    const handleAmountChange = (index, amount) => {
        const newRows = [...rows];
        newRows[index].amount = amount;
        setRows(newRows);
        calculateTotal();
    };

    // Function to handle date change for a specific row
    const handleDateChange = (index, date) => {
        const updatedRows = [...rows];
        updatedRows[index].date = date;
        setRows(updatedRows);
    };

    // Function to handle is_billable toggle for a specific row
    const handleIsBillableChange = (index, isBillable) => {
        const updatedRows = [...rows];
        updatedRows[index].is_billable = isBillable;
        setRows(updatedRows);
    };

    const calculateTotal = () => {
        const totalAmountWithoutTax = rows.reduce((sum, row) => sum + row.amount, 0);
        const totaltax_value = rows.reduce((sum, row) => sum + (row.amount * row.tax_value) / 100, 0);

        setSubTotal(totalAmountWithoutTax);
        setTotalTax(totaltax_value);
    };

    const addNewRow = () => {
        setRows([...rows, createEmptyRow()]);
    };

    const deleteRow = (index) => {
        const newRows = rows.filter((_, rowIndex) => rowIndex !== index);
        setRows(newRows);
        calculateTotal();
    };

    return (
        <div className="mx-auto w-[100%] mt-10 h-[80%] px-3 xl:px-10">
            <div className="mb-6 h-[90%] w-full">
                <div className="h-full w-full overflow-scroll ">
                    <div className="min-w-[1100px] xl:min-w-full">
                       
                       
                        <div className="sticky top-0 z-10 mb-4  grid w-[130%] grid-cols-8 items-center gap-4 bg-[#E0E6ED4D] dark:bg-dark">
                            <div className=" w-[230px] ">
                                <p className="p-3   text-[12px] font-semibold text-danger md:text-[14px]">Date*</p>
                            </div>
                            <div className=" w-[230px] ">
                                <p className="p-3  text-[12px] font-semibold text-danger md:text-[14px]">Expense Account*</p>
                            </div>
                            <div className=" w-[230px] ">
                                <p className="p-3  text-[12px] font-semibold text-danger md:text-[14px]">Amount*</p>
                            </div>
                            <div className=" w-[230px] ">
                                <p className="p-3  text-[12px] font-semibold text-danger md:text-[14px]">Paid Through Account*</p>
                            </div>
                            <div className=" w-[230px] ">
                                <p className="p-3  text-[12px] font-semibold text-[#888EA8] dark:text-dark-light  md:text-[14px]">Vendor</p>
                            </div>
                            
                            <div className=" w-[230px] ">
                                <p className="p-3  text-[12px] font-semibold text-[#888EA8] dark:text-dark-light md:text-[14px] ">Tax</p>
                            </div>
                            <div className=" w-[230px] ">
                                <p className="p-3  text-[12px] font-semibold text-[#888EA8] dark:text-dark-light md:text-[14px] ">Customer</p>
                            </div>

                            <div className=" w-[230px] ">
                                <p className="p-3  text-[12px] font-semibold text-[#888EA8] dark:text-dark-light md:text-[14px]">Billable</p>
                            </div>
                        </div>

                        <div className="min-h-[200px]  px-2 2xl:min-h-[400px]">
                            {rows.map((row, index) => (
                                <Bulk_expenses_row
                                    key={index}
                                    index={index}
                                    taxes={taxes || []}
                                    onAccountSelect={(account) => handleAccountSelect(index, account)}
                                    on_paid_through_AccountSelect={(account) => handlepaid_through_AccountSelect(index, account)}
                                    on_CustomerSelect={(obj) => handleCustomerSelect(index, obj)}
                                    on_SupplierSelect={(obj) => handleSupplierSelect(index, obj)}
                                    onTaxSelect={(tax) => handleTaxSelect(index, tax)}
                                    onAmountChange={(amount) => handleAmountChange(index, amount)}
                                    onDateChange={(date) => handleDateChange(index, date)} // Passing date change handler
                                    onIsBillableChange={(isBillable) => handleIsBillableChange(index, isBillable)}
                                    onDelete={() => deleteRow(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <button type="button" onClick={addNewRow} className="btn btn-sm btn-primary mt-2 text-[14px]  xl:btn-normal">
                    <strong className="px-1">
                        <svg height="21" width="21" fill="none" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M10.5908 5.11639C10.7566 5.11639 10.9156 5.18224 11.0328 5.29945C11.15 5.41666 11.2158 5.57563 11.2158 5.74139V9.49139H14.9658C15.1316 9.49139 15.2906 9.55724 15.4078 9.67445C15.525 9.79166 15.5908 9.95063 15.5908 10.1164C15.5908 10.2822 15.525 10.4411 15.4078 10.5583C15.2906 10.6755 15.1316 10.7414 14.9658 10.7414H11.2158V14.4914C11.2158 14.6572 11.15 14.8161 11.0328 14.9333C10.9156 15.0505 10.7566 15.1164 10.5908 15.1164C10.4251 15.1164 10.2661 15.0505 10.1489 14.9333C10.0317 14.8161 9.96582 14.6572 9.96582 14.4914V10.7414H6.21582C6.05006 10.7414 5.89109 10.6755 5.77388 10.5583C5.65667 10.4411 5.59082 10.2822 5.59082 10.1164C5.59082 9.95063 5.65667 9.79166 5.77388 9.67445C5.89109 9.55724 6.05006 9.49139 6.21582 9.49139H9.96582V5.74139C9.96582 5.57563 10.0317 5.41666 10.1489 5.29945C10.2661 5.18224 10.4251 5.11639 10.5908 5.11639Z"
                                fill="white"
                            />
                        </svg>
                    </strong>{' '}
                    Add more expenses
                </button>
            </div>
        </div>
    );
};

export default Bulk_expenses_list;



