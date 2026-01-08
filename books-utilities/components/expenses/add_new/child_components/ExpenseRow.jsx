'use client';

import AccountsDropdown from '@/books-utilities/components/chart_of_accounts/child_components/AccountsDropdown';
import { delete_svg, sixdots } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Tax_dropdown1 from '@/books-utilities/components/tax/dropdowns/Tax_dropdown1';
import { expense_main_accounts, journal_main_accounts } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import validateNumber_fn from '@/books-utilities/utils/validations/validate_numbers';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import React, { useEffect, useState } from 'react';

const ExpenseRow = ({ default_row, taxes, onAccountSelect, onTaxSelect, onAmountChange, onDelete, index, onNotesChange }) => {
    const [selectedTax, setSelectedTax] = useState(null);
    const [notes, setNotes] = useState('');
    const [amount, setAmount] = useState('');
    let table_data_style = 'text-[13px] font-inter outline-none font-medium dark:bg-black bg-transparent  dark:text-white text-black text-left text-left    ';
    let table_heading_style = ' text-[13px] font-bold border-r font-inter dark:text-white text-black dark:bg-dark bg-slate-200  text-left px-4 py-3';
    // const handleAccountChange = (e) => {
    //     const account_id = e.target.value;
    //     const accountName = accounts.find((account) => account.id == account_id)?.account_name;
    //     setSelectedAccount(account_id);
    //     onAccountSelect({ id: account_id, name: accountName });
    // };

    const handleTaxChange = (e, default_tax_id) => {
        const tax_id = default_tax_id || e.target.value;
        const taxData = taxes.find((tax) => tax.id == tax_id);

        // Ensure taxData is found before using it
        if (taxData) {
            setSelectedTax(tax_id);
            onTaxSelect(taxData); // Pass the full tax object
        } else {
            console.error('Tax not found for ID:', tax_id);
        }
    };

    const handleAmountChange = (e) => {
        const value = validateNumber_fn(e.target.value);
        // const regex = /^\d+(\.\d{0,2})?$/;
        // if (regex.test(value) || value === '') {
        setAmount(value);
        onAmountChange(parseFloat(value) || 0);
        // }
    };

    const handleNotesChange = (e) => {
        const value = e.target.value;
        setNotes(value);
        onNotesChange(index, value); // Pass the index and value to the parent
    };

    useEffect(() => {
        if (default_row) {
            if (default_row?.notes) {
                setNotes(default_row?.notes);
                onNotesChange(index, default_row?.notes);
            }
            if (default_row?.amount) {
                setAmount(default_row?.amount);
                onAmountChange(parseFloat(default_row?.amount) || 0);
            }
            // if (default_row?.tax_id) {
            //     handleTaxChange(undefined, default_row?.tax_id);
            // }
        }
    }, [default_row]);

    return (
        <tr className="table-row-grid relative">
            <td className="sr-only border border-slate-200 text-center dark:border-black  xl:not-sr-only">0{index + 1}</td>
            <td className="w-full border border-slate-200 dark:border-black  xl:w-[30%]">
                <label htmlFor="" className="text-[12px] xl:sr-only">
                    Expense Account
                </label>
                <div className="mx-1 ">
                    <AccountsDropdown
                        onAccountSelect={(account) => {
                            onAccountSelect(account);
                        }}
                        default_account={{ id: default_row?.account_id, account_name: default_row?.account_name }}
                        filter_accounts={expense_main_accounts}
                    />
                </div>
            </td>

            <td className="w-full border border-r bg-none dark:border-black  dark:border-r-black xl:w-[27%] ">
                <input maxLength="500" onChange={handleNotesChange} placeholder="description" className={table_data_style + 'mx-4 w-full border-none focus:outline-none dark:bg-transparent'} />
            </td>
            <td className="sr-only border text-center dark:border-black xl:not-sr-only">00</td>
            <td className="sr-only border text-center dark:border-black xl:not-sr-only">0</td>
            <td className=" relative w-full border border-r dark:border-black dark:border-r-black xl:w-[15%]">
                <label htmlFor="" className="text-[12px] xl:sr-only">
                    VAT
                </label>
                <div className="left-0 top-0 flex  w-full items-center justify-between xl:absolute xl:h-full ">
                    <div className="flex w-[50%] items-center justify-center">
                        <div>
                            <Tax_dropdown1
                                func={(a, b, c) => {
                                    onTaxSelect({ id: c?.sales_tax || '', value: Number(c?.value) || null });
                                }}
                                disabled={false}
                                defaultValue={default_row?.tax_id}
                                index={index}
                                currency_symbol={null}
                                partOfList={true}
                            />
                        </div>
                    </div>
                    <div className="flex h-full w-[50%] items-center border-l dark:border-l-dark ">
                        <p className="mx-auto text-center">{(default_row?.amount / 100) * default_row?.tax_value || 0}</p>
                    </div>
                </div>
            </td>

            <td className="border dark:border-black">
                <div className="xl:mx-4">
                    <input
                        type="number"
                        step="0.01"
                        value={amount}
                        placeholder="Amount"
                        onChange={handleAmountChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 outline-none dark:border-black dark:bg-black dark:text-white"
                    />
                </div>
            </td>

            <td className="absolute right-[-55px] top-0">
                {index > 0 && (
                    <button type="button" className="px-4 py-2 font-semibold text-red-600 " onClick={onDelete}>
                        <IconTrashLines />
                    </button>
                )}
            </td>
        </tr>
    );
};

export default ExpenseRow;
