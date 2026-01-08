'use client';
import React, { useEffect, useState } from 'react';
import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';
import validateNumber_fn from '@/books-utilities/utils/validations/validate_numbers';

const FilterByRateItems = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const [search, setSearch] = useState('');
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState('');

    useEffect(() => {
        if (!appliedFilters?.rate) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const onSet = (rate) => {
        let objtoset = { rate: rate };
        onSelect(objtoset);
        setTitle(rate);
    };

    return (
        <div>
            <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                <div className="relative ">
                    <button
                        type="button"
                        autoFocus={true}
                        onClick={() => {
                            setIsOpen(!isOpen);
                        }}
                        className="btn gap-2 dark:text-dark-light shadow-none"
                    >
                        {title ? title : 'Rate'} <IconCaretDown className="h-3 w-3" />
                    </button>

                    {isOpen && (
                        <div className="absolute  left-0 top-[100%] z-10 w-[250px] rounded-md border bg-white p-1 shadow-md dark:bg-black">
                            <div className="m-1">
                                <input
                                    type="number"
                                    className="form-input cursor-pointer p-2"
                                    onChange={(e) => {
                                        onSet(validateNumber_fn(e.target.value));
                                    }}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </ClickAwayListener>
        </div>
    );
};

export default FilterByRateItems;
