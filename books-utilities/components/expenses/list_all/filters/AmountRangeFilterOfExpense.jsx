'use client';

import React, { useEffect, useState } from 'react';
import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';
import validateNumber_fn from '@/books-utilities/utils/validations/validate_numbers';

const AmountRangeFilterOfExpense = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState([]);

    useEffect(() => {
        if (!appliedFilters?.total_amount) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const handleChange = (index, newValue) => {
        const updated = [...title];
        updated[index] = newValue;
        setTitle(updated);
        let objtoset = { total_amount: updated };
        onSelect(objtoset);
    };

    // console.log(title);

    return (
        <>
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
                        {title[0] && title[1] ? (
                            <>
                                {title[0]} - {title[1]}
                            </>
                        ) : (
                            'Total Range'
                        )}{' '}
                        <IconCaretDown className="h-3 w-3" />
                    </button>

                    {isOpen && (
                        <div className="absolute  z-10 mt-1 w-[320px] rounded-md border border-slate-50 dark:border-black bg-white p-[10px] py-1 shadow-lg dark:bg-black md:w-[400px]">
                            <div className="flex items-center justify-between p-2">
                                <input type="number" className="form-input" onChange={(e) => handleChange(0, validateNumber_fn(e.target.value))} />
                                <span> - </span>
                                <input type="number" className="form-input" onChange={(e) => handleChange(1, validateNumber_fn(e.target.value))} />
                            </div>
                        </div>
                    )}
                </div>
            </ClickAwayListener>
        </>
    );
};

export default AmountRangeFilterOfExpense;
