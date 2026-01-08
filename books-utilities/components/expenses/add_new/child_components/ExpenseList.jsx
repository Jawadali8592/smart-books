'use client';
import React, { useState } from 'react';

import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';
import ExpenseRow from './ExpenseRow';
import current_company_hook from '@/books-utilities/context/current_company_states';
import { sixdots, tablesvg, tableSvg } from '@/books-utilities/components/global/SVGS/AllSvgs';

const ExpenseList = ({ rows, setRows, subTotal, setSubTotal, totalTax, setTotalTax, createEmptyRow }) => {
    // console.log(rows);
    let table_heading_style = ' p-3 text-[13px] font-bold border-r dark:border-r-black font-inter dark:text-white text-black bg-light_bg_grey dark:bg-black ';
    const company_taxes = company_taxes_hook();
    const { current_company } = current_company_hook();

    let currency = current_company?.base_currency || '';

    const taxes = company_taxes;

    const handleAccountSelect = (index, account) => {
        const newRows = [...rows];
        newRows[index].account_id = account.id;
        newRows[index].account_name = account.account_name;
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

    const handleNotesChange = (index, notes) => {
        const newRows = [...rows];
        newRows[index].notes = notes;
        setRows(newRows);
    };

    const handleAmountChange = (index, amount) => {
        const newRows = [...rows];
        newRows[index].amount = amount;
        setRows(newRows);
        calculateTotal();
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
        <div className=" mx-auto ">
            <div className="relative mb-6">
                <div className="absolute -left-8 top-2 ">{tablesvg}</div>

                <div className="absolute -left-7 top-[75px] ">{sixdots}</div>

                {/* 
                <div className="mb-4 grid  grid-cols-4 items-center gap-4 border bg-[#F1F2F3] dark:bg-black dark:text-white lg:grid-cols-5">
                   
                   
                   
                    <div>
                        <p className="border-l p-2 text-[14px] text-light_black dark:text-white md:text-[16px] ">Expense Account*</p>
                    </div>
                    <div>
                        <p className="border-l p-2 text-[14px] text-light_black dark:text-white md:text-[16px] ">Notes</p>
                    </div>
                    <div>
                        <p className="border-l p-2 text-[14px] text-light_black dark:text-white md:text-[16px] ">Tax</p>
                    </div>
                    <div>
                        <p className="border-l p-2 text-[14px] text-light_black dark:text-white md:text-[16px] ">Amount*</p>
                    </div>
                </div> */}

                <table className="w-[100%] ">
                    <tbody className="h-full w-full ">
                        <tr className='sr-only xl:not-sr-only '>
                            <th className={table_heading_style + 'w-[50px] border-r border-slate-300  text-center'}>#</th>
                            <th className={table_heading_style + ' border-r border-slate-300 '}>Expense Account</th>
                            <th className={table_heading_style + 'border-r border-slate-300 text-center '}>Description</th>
                            <th className={table_heading_style + ' border-r border-slate-300 text-center '}>QTY</th>
                            <th className={table_heading_style + ' border-r border-slate-300 text-center'}>Rate</th>
                            <th className={table_heading_style + ' border-r border-slate-300 text-center'}>VAT</th>
                            <th className={table_heading_style + ''}>Amount</th>
                            {/* <th className={"table_heading_style"}></th> */}
                        </tr>

                        {rows.map((row, index) => (
                            
                            <ExpenseRow
                                default_row={row}
                                key={index}
                                index={index}
                                taxes={taxes || []}
                                onAccountSelect={(account) => handleAccountSelect(index, account)}
                                onTaxSelect={(tax) => handleTaxSelect(index, tax)}
                                onAmountChange={(amount) => handleAmountChange(index, amount)}
                                onNotesChange={(index, notes) => handleNotesChange(index, notes)}
                                onDelete={() => deleteRow(index)}
                            />
                    
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="items-start justify-between xl:flex">
                <div className="flex items-center gap-4">
                    <button type="button" onClick={addNewRow} className="btn btn-primary items-center gap-2">
                        {
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                                <path d="M1.10986 7.43311H14.1099" stroke="white" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M7.60986 0.933105V13.9331" stroke="white" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        }
                        Add New
                    </button>

                    <button type="button" className="btn btn-outline-primary gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="3" viewBox="0 0 15 3" fill="none">
                            <path d="M0.855957 1.43311H13.856" stroke="currentColor" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                        <h2>Clear all rows</h2>
                    </button>

                    {/* <button type="button" onClick={addNewRow} className="btn btn-outline-primary items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
                            <path d="M1.54736 7.43311H14.5474" stroke="currentColor" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M8.04736 0.933105V13.9331" stroke="currentColor" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Add subtotal
                    </button> */}
                </div>

                {/* Display totals */}
                <div className="  w-full max-w-[515px] bg-white dark:bg-black rounded-b-[6px]  p-5 shadow-sm xl:mt-0">
                    <div className="mt-2 flex items-center justify-between">
                        <p className="text-[12px]">Sub Total </p>

                        <div
                            className={`flex  w-[130px] items-center gap-3 overflow-hidden rounded-md border border-slate-300 bg-[#EFF0F6] text-black dark:border-dark dark:bg-dark dark:text-dark-light`}
                        >
                            <span className="block rounded-l-md py-1 pl-2 text-[14px]">£</span>

                            <input
                                value={subTotal.toFixed(2)}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] text-black outline-none dark:bg-black dark:text-dark-light"
                            />
                        </div>
                    </div>

                    <div className="mt-6 w-full border-t dark:border-t-dark" />

                    <div className="mt-6 flex items-center justify-between">
                        <p className="text-[12px]">VAT Summary</p>

                        <div
                            className={`flex  w-[130px] items-center gap-3 overflow-hidden rounded-md border border-slate-300 bg-[#EFF0F6] text-black dark:border-dark dark:bg-dark dark:text-dark-light`}
                        >
                            <span className="block rounded-l-md py-1 pl-2 text-[14px]">£</span>

                            <input
                                value={totalTax.toFixed(2)}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] text-black outline-none dark:bg-black dark:text-dark-light"
                            />
                        </div>
                    </div>
                    <div className="mt-6 w-full border-t dark:border-t-dark" />

                    <div className="mt-6 flex items-center justify-between">
                        <p className="text-[12px] font-bold">Total Amount </p>

                        {/* <div className="flex w-fit  items-center  gap-3 rounded-[5px]  border border-primary bg-[#4361EE]">
                            <span className="block rounded-l-[6px] px-3 py-2 text-[14px] text-white ">£</span>
                            <p className="rounded-r-[6px] bg-white px-3 py-2 font-helvatica text-[13px]  text-primary dark:bg-dark dark:text-white">
                                {' '}
                                {(subTotal + totalTax).toFixed(2)} {currency}
                            </p>
                        </div> */}


 <div
                            className={`flex  w-[130px] items-center gap-3 overflow-hidden rounded-md border border-slate-300 bg-primary text-black dark:border-dark dark:bg-dark dark:text-dark-light`}
                        >
                            <span className="block rounded-l-md py-1 pl-2 text-white text-[14px]">£</span>

                            <input
                                value={`${(subTotal + totalTax).toFixed(2)} ${currency}`}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] text-primary font-[700] outline-none dark:bg-black dark:text-dark-light"
                            />
                        </div>


                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExpenseList;
