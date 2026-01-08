'use client';

import React, { useEffect, useState } from 'react';
import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';
import { paid_through_main_accounts, sales_through_main_accounts } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import Fetch_deposit_accounts from '@/books-utilities/components/chart_of_accounts/child_components/advance/deposit_accounts_dropdown/Fetch_deposit_accounts';

const PaidThroughAccountFilter = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState(false);

    useEffect(() => {
        if (!appliedFilters?.paid_through_account_id) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const onAccountSelect = (obj) => {
        let objtoset = { paid_through_account_id: obj.id };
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
                        className="btn dark:text-dark-light gap-2 shadow-none"
                    >
                        {title ? title : 'Paid Through'} <IconCaretDown className="h-3 w-3" />
                    </button>

                    {isOpen && (
                        <div className="absolute  z-10 mt-1 w-[320px] rounded-md border dark:border-black border-slate-50 bg-white p-[10px] py-1 shadow-lg dark:bg-black md:w-[400px]">
                            {isOpen && (
                                <>
                                    <Fetch_deposit_accounts
                                        isOpen={isOpen}
                                        setIsOpen={setIsOpen}
                                        onAccountSelect={onAccountSelect}
                                        toggle_id={'accountbtn'}
                                        filter_accounts={paid_through_main_accounts}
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

export default PaidThroughAccountFilter;
