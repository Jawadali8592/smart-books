'use client';

import AccountsDropdown from '@/books-utilities/components/chart_of_accounts/child_components/AccountsDropdown';
import Customer_dropdown from '@/books-utilities/components/customers/advance_dropdowns/Customer_dropdown';
import { delete_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Tax_dropdown1 from '@/books-utilities/components/tax/dropdowns/Tax_dropdown1';
import { journal_main_accounts } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import validateNumber_fn from '@/books-utilities/utils/validations/validate_numbers';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import React, { useEffect, useState } from 'react';

const Journal_row = ({ default_row, taxes, onAccountSelect, onTaxSelect, onAmountChange, ontypeChange, onDelete, index, onNotesChange, on_CustomerSelect }) => {
    const [selectedTax, setSelectedTax] = useState(null);
    const [notes, setNotes] = useState('');
    const [amount, setAmount] = useState('');
    const [debit, setDebit] = useState('');
    const [credit, setCredit] = useState('');
    // const [debit_or_credit, setDebit_or_credit] = useState('');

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

    const handleDebitChange = (e) => {
        let value = validateNumber_fn(e.target.value);
        let vaildatenum = value;
        setDebit(value);
        setCredit(''); // Clear credit if debit is updated
        ontypeChange('debit');
        onAmountChange(parseFloat(value) || 0);
    };

    const handleCreditChange = (e) => {
        let value = validateNumber_fn(e.target.value);
        setCredit(value);
        setDebit(''); // Clear debit if credit is updated
        ontypeChange('credit');
        onAmountChange(parseFloat(value) || 0);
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
            ontypeChange(`${default_row?.debit_or_credit || ''}`);
            if (default_row?.debit_or_credit == 'credit') {
                setCredit(default_row?.amount || '');
            }
            if (default_row?.debit_or_credit == 'debit') {
                setDebit(default_row?.amount || '');
            }
        }
    }, [default_row]);

    return (
        <div className="relative grid grid-cols-1 items-center gap-4 xl:border-b xl:dark:border-b-dark xl:grid-cols-11">
            
            <div className="sr-only col-span-1 border-r py-6 pr-3 text-center dark:border-r-dark xl:not-sr-only">
                <div className='xl:py-6'>

                0{index + 1}
                </div>
                
                </div>

            {/* Account Dropdown */}
            <div className="col-span-1 xl:border-r py-4 pr-3 xl:dark:border-r-dark xl:col-span-2">
                <AccountsDropdown
                    onAccountSelect={(account) => {
                        onAccountSelect(account);
                    }}
                    default_account={{ id: default_row?.account_id, account_name: default_row?.account_name }}
                    filter_accounts={journal_main_accounts}
                />
            </div>
            <div className="col-span-1 xl:border-r py-4 pr-3 xl:dark:border-r-dark xl:col-span-2">
                {/* Notes */}
                <input type="text" value={notes} placeholder="Max. 500 characters" maxLength="500" onChange={handleNotesChange} className="form-input bg-transparent dark:border-dark" />
            </div>

            {/* customer Dropdown */}
            <div className="col-span-1 xl:border-r py-4 pr-3 xl:dark:border-r-dark xl:col-span-2">
                <Customer_dropdown
                    onCustomerSelect={(obj) => {
                        on_CustomerSelect(obj);
                    }}
                    default_customer={{ id: default_row?.customer_id, name: default_row?.customer_name }}
                />
            </div>
            {/* Tax Dropdown */}

            <div className="relative col-span-1  xl:col-span-2 xl:border-r xl:dark:border-r-dark py-4 pr-3">
                <div className="dark:  flex  items-center justify-between rounded-md border dark:border-dark p-1 px-2">
                    <div className="flex w-full items-start  justify-start ">
                        <Tax_dropdown1
                            func={(a, b, c) => {
                                onTaxSelect({ id: c?.sales_tax || '', value: Number(c?.value) || null });
                            }}
                            disabled={false}
                            defaultValue={default_row?.tax_id}
                            index={index}
                            currency_symbol={null}
                        />
                    </div>
                    <div className="flex  justify-end">
                        <IconCaretDown />
                    </div>
                </div>
            </div>
            {/* Amount Input */}

            <div className="col-span-1 grid xl:grid-cols-2 xl:pr-0 pr-4 xl:pb-0 pb-8 xl:col-span-2">
                <div className="h-full xl:border-r py-2 xl:dark:border-r-dark">
                   
                   <div className='xl:py-4 py-2 xl:border-none xl:rounded-none rounded-[6px] border'>

                    <input
                        className="h-full w-full rounded-sm px-1 outline-none dark:bg-transparent  dark:text-dark-light "
                        type="number"
                        value={debit}
                        onChange={handleDebitChange}
                        placeholder="debit.."
                        />
                        </div>
                </div>
                <div className="h-full xl:py-2 py-0 xl:mt-0 mt-6  xl:border-none xl:rounded-none rounded-[6px] border">
                    <input
                        className="h-full w-full rounded-sm px-1 outline-none dark:bg-transparent dark:text-dark-light "
                        type="number"
                        value={credit}
                        onChange={handleCreditChange}
                        placeholder="credit.."
                    />
                </div>
            </div>

            {/* Conditionally render delete button if it's not the first row */}
            {index > 0 && (
                <button type="button" className="absolute right-[-50px] top-5 px-4 py-2 font-semibold text-red-600" onClick={onDelete}>
                    <IconTrashLines />
                </button>
            )}
        </div>
    );
};

export default Journal_row;
