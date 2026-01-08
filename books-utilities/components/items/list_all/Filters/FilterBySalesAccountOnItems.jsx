'use client';

import React, { useEffect, useState } from 'react';
import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';

import Fetch_deposit_accounts from '@/books-utilities/components/chart_of_accounts/child_components/advance/deposit_accounts_dropdown/Fetch_deposit_accounts';
import { expense_main_accounts, sales_through_main_accounts } from '@/books-utilities/utils/drop_down_options/dropdown_options';

const FilterBySalesAccountOnItems = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState(false);

    useEffect(() => {
        if (!appliedFilters?.sales_account) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const onAccountSelect = (obj) => {
        let objtoset = { sales_account: obj.id };
        onSelect(objtoset);
        setTitle(obj?.account_name || '');
        setIsOpen(false);
    };

    return (
        <>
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
                            {title ? title : 'Sales Account'} <IconCaretDown className="h-3 w-3" />
                        </button>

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
                </ClickAwayListener>
            </div>
        </>
    );
};

export default FilterBySalesAccountOnItems;
