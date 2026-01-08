'use client';

import React, { useEffect, useState } from 'react';
import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';
import { sales_through_main_accounts } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import Fetch_deposit_accounts from '@/books-utilities/components/chart_of_accounts/child_components/advance/deposit_accounts_dropdown/Fetch_deposit_accounts';

const AccountFilters = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState(false);

    useEffect(() => {
        if (!appliedFilters?.account_id) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const onAccountSelect = (obj) => {
        let objtoset = { account_id: obj.id };
        onSelect(objtoset);
        setTitle(obj?.account_name || '');
        setIsOpen(false);
    };

    return (
        <div>
            <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                <div className="relative">
                    <button
                        type="button"
                        autoFocus={true}
                        id="accountbtn"
                        onClick={() => {
                            setIsOpen(!isOpen);
                        }}
                        className="btn gap-2 dark:text-dark-light shadow-none"
                    >
                        {title ? title : 'Account'}    <svg height="17" width="17" fill="none" viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.3906 6.25616L8.39062 10.2562L4.39062 6.25616" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    {isOpen && (
                        <div className="absolute  z-10 mt-1 w-[320px] rounded-md  bg-white p-[10px] py-1 shadow-lg dark:bg-black md:w-[400px]">
                            {isOpen && (
                                <>
                                    <Fetch_deposit_accounts
                                        isOpen={isOpen}
                                        setIsOpen={setIsOpen}
                                        onAccountSelect={onAccountSelect}
                                        toggle_id={'accountbtn'}
                                        filter_accounts={sales_through_main_accounts}
                                    />
                                </>
                            )}
                        </div>
                    )}
                </div>
            </ClickAwayListener>
        </div>
    );
};

export default AccountFilters;
