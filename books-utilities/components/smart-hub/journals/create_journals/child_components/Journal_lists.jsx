'use client';
import React, { useState } from 'react';

import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';

import current_company_hook from '@/books-utilities/context/current_company_states';
import Journal_row from './Journal_row';
import { addplus, attachfile } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import { useForm } from 'react-hook-form';
import GlobalFileUploadComponent from '@/components/GlobalFileUploadComponent';

const Journal_lists = ({ rows, setRows, subTotal, setSubTotal, totalTax, setTotalTax, createEmptyRow, totalDebit, totalCredit, difference }) => {
    // console.log(rows);
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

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

    const handleCustomerSelect = (index, obj) => {
        const newRows = [...rows];
        newRows[index].customer_id = obj.id;
        newRows[index].customer_name = obj.name;
        setRows(newRows);
    };

    const handleTaxSelect = (index, tax) => {
        const newRows = [...rows];

        // Safety check for tax
        if (tax) {
            newRows[index].tax_id = tax.id;
            newRows[index].tax_value = Number(tax.value || 0);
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
    const handle_type_Change = (index, data) => {
        const newRows = [...rows];
        newRows[index].debit_or_credit = data;
        if (data == 'credit') {
            newRows[index].is_credit = true;
        } else if (data == 'debit') {
            newRows[index].is_credit = false;
        }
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

    const [files, setFiles] = useState({
        newFile: [],
        deletedFile: [],
    });

    return (
        <div className=" ">
            <div className=" relative">
                <div className=" mt-4 w-full xl:border xl:dark:border-dark rounded-sm">
                    <div className=" sr-only xl:not-sr-only grid grid-cols-11 items-center gap-4   bg-[#F1F2F3] dark:bg-dark dark:text-white">
                        <div className="col-span-1 text-center">#</div>

                        <div className="col-span-2">
                            <p className=" p-2 text-[14px] text-light_black dark:text-white md:text-[16px]">Account</p>
                        </div>
                        <div className="col-span-2">
                            <p className=" p-2 text-[14px] text-light_black dark:text-white md:text-[16px]">Description</p>
                        </div>

                        <div className="col-span-2">
                            <p className=" p-2 text-[14px] text-light_black dark:text-white md:text-[16px]">Contact (GBP)</p>
                        </div>
                        <div className="col-span-2">
                            <p className=" p-2 text-[14px] text-light_black dark:text-white md:text-[16px]">VAT</p>
                        </div>
                        <div className='col-span-2 grid grid-cols-2'>

                        <div className="col-span-1">
                            <p className=" p-2 text-[14px] text-light_black dark:text-white md:text-[16px]">Debits</p>
                        </div>
                        <div className="col-span-1">
                            <p className=" p-2 text-[14px] text-light_black dark:text-white md:text-[16px] ">Credits</p>
                        </div>

                        </div>
                    </div>
                    {rows.map((row, index) => (
                        <Journal_row
                            default_row={row}
                            key={index}
                            index={index}
                            taxes={taxes || []}
                            onAccountSelect={(account) => handleAccountSelect(index, account)}
                            onTaxSelect={(tax) => handleTaxSelect(index, tax)}
                            on_CustomerSelect={(obj) => handleCustomerSelect(index, obj)}
                            onAmountChange={(amount) => handleAmountChange(index, amount)}
                            ontypeChange={(data) => handle_type_Change(index, data)}
                            onNotesChange={(index, notes) => handleNotesChange(index, notes)}
                            onDelete={() => deleteRow(index)}
                        />
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap items-start justify-between w-full  xl:flex-nowrap">
                <div className="mb-4 xl:mb-0  max-w-[700px] w-full ">
                    <div className="mt-6 flex flex-wrap gap-5">
                        <button type="button" onClick={addNewRow} className="btn btn-primary gap-2">
                            {addplus}
                            Add New Row
                        </button>
                        <button type="button" className="btn btn-outline-primary gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="2" viewBox="0 0 16 2" fill="none">
                                <path d="M1.57251 0.84375H14.5725" stroke="currentColor" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Clear all rows
                        </button>
                    </div>


 <div className="mt-16 h-fit max-w-[690px]">
                <div className="">
                    <h2 className="mb-2 flex items-center gap-1 dark:text-dark-light">{attachfile}Attach File(s) to Invoice</h2>
                    <GlobalFileUploadComponent files={files} setFiles={setFiles} />
                    <h3 className="mt-1 text-[13px] text-[#837E86] dark:text-dark-light">Maximum size: 20MB</h3>
                </div>
            </div>


                </div>
                {/* Display totals */}
                <div className="mb-4 flex w-full max-w-[470px] flex-col flex-wrap items-start  space-y-4 rounded-md dark:border dark:border-dark  bg-white dark:bg-black p-6 pb-20 shadow-md xl:mb-0 xl:flex-nowrap">
                    {/* Total Section */}

                    <div className="flex w-full items-center gap-3 flex-wrap justify-between">
                        <label className="mx-4   text-[14px] font-[400] dark:text-dark-light"> Sub Total ({currency})</label>
                        <div className="flex space-x-4 ">
                            <div className="flex md:w-[130px] w-[100px] items-center gap-3  overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                                <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">£</span>

                                <input
                                    value={totalDebit}
                                    readOnly={true}
                                    className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                />
                            </div>

                            <div className="flex md:w-[130px] w-[100px] items-center gap-3  overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                                <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">£</span>

                                <input
                                    value={totalCredit}
                                    readOnly={true}
                                    className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex w-full items-center pt-2 justify-between flex-wrap gap-3">
                        <label className="mx-4  text-[14px] font-bold dark:text-dark-light">Total ({currency})</label>
                        <div className="flex space-x-4 ">
                            {/* <div className="flex w-fit items-center  gap-3 rounded-[5px]  border  bg-[#EFF0F6]">
                                <span className="block rounded-l-[6px] px-2  py-2 text-center text-[14px]">£</span>
                                <p className="rounded-r-[6px] bg-white px-8 py-2 font-helvatica text-[13px]  dark:bg-dark dark:text-white ">{totalDebit}</p>
                            </div> */}

                            <div className="flex md:w-[130px] w-[100px] items-center gap-3  overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                                <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">£</span>

                                <input
                                    value={totalDebit}
                                    readOnly={true}
                                    className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                />
                            </div>

                            {/* <div className="flex w-fit items-center  gap-3 rounded-[5px]  border  bg-[#EFF0F6]">
                                <span className="block rounded-l-[6px] px-2  py-2 text-center text-[14px]">£</span>
                                <p className="rounded-r-[6px] bg-white px-8 py-2 font-helvatica text-[13px]  dark:bg-dark dark:text-white ">{totalCredit}</p>
                            </div> */}

                            <div className="flex md:w-[130px] w-[100px] items-center gap-3  overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                                <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">£</span>

                                <input
                                    value={totalCredit}
                                    readOnly={true}
                                    className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                />
                            </div>
                        </div>
                    </div>

                    {/* Difference Section */}
                    <div className="flex w-full items-center justify-between flex-wrap pt-2">
                        <label className="mx-4  font-medium text-red-500">Difference ({currency})</label>

                        {/* <div className="flex w-fit items-center  gap-3 rounded-[5px]  border  bg-[#EFF0F6]">
                            <span className="block rounded-l-[6px] px-2  py-2 text-center text-[14px]">£</span>
                            <p className="rounded-r-[6px] bg-white px-8 py-2 font-helvatica text-[13px]  dark:bg-dark dark:text-white ">{difference}</p>
                        </div> */}

                        <div className="flex md:w-[130px] w-[100px] items-center gap-3  overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                            <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">£</span>

                            <input
                                value={difference}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>
                </div>
            </div>

           
        </div>
    );
};

export default Journal_lists;
