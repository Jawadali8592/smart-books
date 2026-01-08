import React, { useEffect, useState } from 'react';

import Fetch_accounts from './advance/Fetch_accounts';
import { DropDownDownArrow } from '../../global/SVGS/AllSvgs';
import Fetch_deposit_accounts from './advance/deposit_accounts_dropdown/Fetch_deposit_accounts';

const AccountsDropdown = ({ onAccountSelect, default_account , filter_accounts=[]}) => {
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
            <div className="flex justify-between items-center bg-white  dark:!bg-transparent  rounded-lg border dark:border-dark border-gray-300 ">
                <input
                    id="accounts_row"
                    type="text"
                    value={default_account?.account_name || selected_account}
                    readOnly
                    onClick={() => {
                        setIsOpen(!isOpen);
                    }} // Show dropdown on focus
                    placeholder="Select account"
                    className="w-full cursor-pointer rounded-lg dark:bg-transparent px-3 py-2 text-gray-700 outline-none  dark:text-white"
                />
                <span className='pr-2'>{DropDownDownArrow}</span>
            </div>
            {isOpen && (
                <>
                    {/* <Fetch_accounts isOpen={isOpen} setIsOpen={setIsOpen} onAccountSelect={handleAccountSelect} toggle_id={'accounts_row'} /> */}
                    <Fetch_deposit_accounts isOpen={isOpen} setIsOpen={setIsOpen} onAccountSelect={handleAccountSelect} toggle_id={'accounts_row'} filter_accounts={filter_accounts} />
                </>
            )}
            {/* {isOpen && <div onClick={() => setIsOpen(false)} className="fixed inset-0" />} */}
        </div>
    );
};

export default AccountsDropdown;
