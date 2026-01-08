'use client';
import React, { useEffect, useState } from 'react';


import { deposit_main_accounts } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import { DropDownDownArrow } from '@/books-utilities/components/global/SVGS/AllSvgs';
import dynamic from 'next/dynamic';

const Fetch_deposit_accounts = dynamic(() => import('./Fetch_deposit_accounts'), {
    ssr: false,
  });

const DepositAccounts_dropdown = ({ onAccountSelect, default_account, className }) => {
    const [selected_account, setSelected_account] = useState('');
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state

    const handleAccountSelect = (account) => {
        setIsOpen(false);
        onAccountSelect(account); // Pass selected account to parent
        setSelected_account(account?.account_name); // Pass selected account to parent
    };
    useEffect(() => {
        if (default_account?.id && !selected_account) {
            handleAccountSelect(default_account);
        }
    }, [default_account]);

    return (
        <div className="relative">
            <div className="flex  items-center justify-between rounded-lg border dark:border-dark border-gray-300 bg-white px-1 dark:bg-black">
                <input
                    id="deposit_accounts_row"
                    type="text"
                    value={default_account?.account_name || selected_account}
                    readOnly
                    onClick={() => {
                        setIsOpen(!isOpen);
                    }} // Show dropdown on focus
                    placeholder="Deposit account"
                    className="w-full cursor-pointer  p-2 text-gray-700 outline-none dark:bg-transparent dark:text-white"
                />

                <span>{DropDownDownArrow}</span>
            </div>

            {isOpen && (
                <>
                    <Fetch_deposit_accounts isOpen={isOpen} setIsOpen={setIsOpen} onAccountSelect={handleAccountSelect} toggle_id={'deposit_accounts_row'} filter_accounts={deposit_main_accounts} />
                </>
            )}
            {/* {isOpen && <div onClick={() => setIsOpen(false)} className="fixed inset-0" />} */}
        </div>
    );
};

export default DepositAccounts_dropdown;
