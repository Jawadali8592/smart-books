'use client';
import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';
import React, { useState } from 'react';
import ClickAwayListener from 'react-click-away-listener';

const FetchTaxes = ({ isOpen, setIsOpen, onSelect, toggle_id }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const company_taxes = company_taxes_hook();

    // console.log(accounts);

    // const filteredAccounts = accounts.filter((account) => account.account_name.toLowerCase().includes(searchTerm.toLowerCase()));

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleSelect = (account) => {
        setSearchTerm('');
        setIsOpen(false);
        onSelect(account); // Pass selected account to parent
    };

    const dropdown_click_away_listener = (e) => {
        if (e.target.id == toggle_id) {
            return;
        }
        if (isOpen) {
            setIsOpen(false);
        }
    };

    return (
        <>
            <div className="absolute z-10 mt-1 w-full rounded-lg shadow-md border-gray-300 bg-white p-1 dark:bg-black">
                <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                    <input  type="text" value={searchTerm} autoFocus onChange={handleSearchChange} placeholder="Select an account" className="form-input" />
                </ClickAwayListener>
                {company_taxes?.map((obj) => {
                    return (
                        <>
                            <p
                                id="option"
                                onClick={() => {
                                    handleSelect(obj);
                                }}
                                className="my-1 cursor-pointer rounded-md dark:text-dark-light p-2 text-[12px] hover:bg-primary hover:text-white"
                            >
                                {obj?.name}
                            </p>
                        </>
                    );
                })}
            </div>
        </>
    );
};

export default FetchTaxes;
