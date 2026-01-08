'use client';

import AccountsDropdown from '@/books-utilities/components/chart_of_accounts/child_components/AccountsDropdown';
import Customer_dropdown from '@/books-utilities/components/customers/advance_dropdowns/Customer_dropdown';
import { delete_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Tax_dropdown1 from '@/books-utilities/components/tax/dropdowns/Tax_dropdown1';
import validateNumber_fn from '@/books-utilities/utils/validations/validate_numbers';
import IconCaretDown from '@/components/icon/icon-caret-down';
import React, { useState } from 'react';

const Bulk_expenses_row = ({
    taxes,
    onAccountSelect,
    on_paid_through_AccountSelect,
    on_CustomerSelect,
    on_SupplierSelect,
    onTaxSelect,
    onAmountChange,
    onDateChange,
    onIsBillableChange,
    onDelete,
    index,
}) => {
    const [selectedTax, setSelectedTax] = useState(null);
    const [notes, setNotes] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(''); // Local state for date
    const [isBillable, setIsBillable] = useState(false);

    // const handleAccountChange = (e) => {
    //     const account_id = e.target.value;
    //     const accountName = accounts.find((account) => account.id == account_id)?.account_name;
    //     setSelectedAccount(account_id);
    //     onAccountSelect({ id: account_id, name: accountName });
    // };

    const handleTaxChange = (e) => {
        const tax_id = e.target.value;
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

    const handleDateChange = (e) => {
        const selectedDate = e.target.value;
        setDate(selectedDate);
        onDateChange(selectedDate); // Update the date in the respective row
    };

    const handleIsBillableToggle = (e) => {
        const isBillable = e.target.checked;
        setIsBillable(isBillable);
        onIsBillableChange(isBillable); // Update the is_billable value in the respective row
    };

    return (
        // <div className="mb-4 flex items-center w-full justify-between">
        <div className="mb-4 grid w-[130%] grid-cols-8  items-center gap-4 ">
            {/* Date Input */}
            <input type="date" value={date} onChange={handleDateChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 dark:border-dark dark:bg-transparent" />

            {/* Account Dropdown */}
            <AccountsDropdown
                onAccountSelect={(account) => {
                    onAccountSelect(account);
                }}
            />

            {/* Amount Input */}
            <input
                type="number"
                step="0.01"
                value={amount}
                placeholder="Amount"
                onChange={handleAmountChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 dark:border-dark dark:bg-transparent"
            />

            {/* Account Dropdown */}
            <AccountsDropdown
                onAccountSelect={(account) => {
                    on_paid_through_AccountSelect(account);
                }}
            />

            {/* vendor */}

            <Customer_dropdown
                onCustomerSelect={(obj) => {
                    on_SupplierSelect(obj);
                }}
                contact_type={'supplier'}
            />

            {/* Tax Dropdown */}
            <div className="dark:  flex h-full items-center justify-between rounded-md border p-1 px-2">
                <div className="flex w-full items-start  justify-start ">
                    <Tax_dropdown1
                        func={(a, b, c) => {
                            onTaxSelect({ id: c?.sales_tax || '', value: Number(c?.value) || null });
                        }}
                        disabled={false}
                        defaultValue={null}
                        index={index}
                        currency_symbol={null}
                    />
                </div>
                <div className="flex  justify-end">
                    <IconCaretDown />
                </div>
            </div>

            {/* customer Dropdown */}
            <Customer_dropdown
                onCustomerSelect={(obj) => {
                    on_CustomerSelect(obj);
                }}
                contact_type={'customer'}
            />

            {/* <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700" value={selectedTax || ''} onChange={handleTaxChange}>
                <option value="" disabled>
                    Select a Tax
                </option>
                {taxes?.map((tax) => (
                    <option key={tax.id} value={tax.id}>
                        {tax.name}
                    </option>
                ))}
            </select> */}

            {/* Is Billable Toggle */}
            <div className="flex items-center gap-10 pl-6">
                <label className="">
                    <input type="checkbox" className="form-checkbox h-[20px] w-[20px]" checked={isBillable} onChange={handleIsBillableToggle} />
                </label>

                {/* Conditionally render delete button if it's not the first row */}
                {index > 0 && (
                    <button type="button" className="px-4 py-2 font-semibold text-red-600 " onClick={onDelete}>
                        <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M5.64502 5.33333L6.32169 16.7067C6.33188 16.8762 6.40636 17.0354 6.52994 17.1518C6.65352 17.2683 6.81688 17.3332 6.98669 17.3333H13.0134C13.1832 17.3332 13.3465 17.2683 13.4701 17.1518C13.5937 17.0354 13.6682 16.8762 13.6784 16.7067L14.355 5.33333H5.64502ZM15.3575 5.33333L14.6767 16.7658C14.6514 17.1899 14.4652 17.5883 14.156 17.8796C13.8469 18.1709 13.4381 18.3332 13.0134 18.3333H6.98669C6.56189 18.3332 6.15317 18.1709 5.84402 17.8796C5.53487 17.5883 5.34863 17.1899 5.32335 16.7658L4.64252 5.33333H2.91669V4.75C2.91669 4.63949 2.96059 4.53351 3.03873 4.45537C3.11687 4.37723 3.22285 4.33333 3.33335 4.33333H16.6667C16.7772 4.33333 16.8832 4.37723 16.9613 4.45537C17.0395 4.53351 17.0834 4.63949 17.0834 4.75V5.33333H15.3575ZM11.6667 2.5C11.7772 2.5 11.8832 2.5439 11.9613 2.62204C12.0395 2.70018 12.0834 2.80616 12.0834 2.91667V3.5H7.91669V2.91667C7.91669 2.80616 7.96059 2.70018 8.03873 2.62204C8.11687 2.5439 8.22285 2.5 8.33335 2.5H11.6667ZM7.91669 7.5H8.91669L9.33335 15H8.33335L7.91669 7.5ZM11.0834 7.5H12.0834L11.6667 15H10.6667L11.0834 7.5Z"
                                fill="#EC563C"
                                fillRule="evenodd"
                            />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
};

export default Bulk_expenses_row;
