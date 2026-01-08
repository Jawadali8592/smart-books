'use client';
import React, { useEffect, useState } from 'react';
import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';
import { pay_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';

const PaymentMethodFilters = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const [search, setSearch] = useState('');
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState(false);

    useEffect(() => {
        if (!appliedFilters?.payment_mode) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const select = (mode) => {
        let objtoset = { payment_mode: mode?.toLowerCase() };
        onSelect(objtoset);
        setTitle(mode || '');
        setIsOpen(false);
    };
    return (
        <>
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
                            {title ? title : 'Payment Method'} <IconCaretDown className="h-3 w-3" />
                        </button>

                        {isOpen && (
                            <div className="absolute  left-0 top-[100%] z-10 w-[250px] rounded-md border bg-white p-1 shadow-md dark:bg-black">
                                <div className="m-1">
                                    <input type="search" className="form-input cursor-pointer p-2" />
                                </div>
                                {pay_methods?.map((mode, index) => {
                                    return (
                                        <>
                                            <div
                                                key={index}
                                                onClick={() => {
                                                    select(mode);
                                                }}
                                            >
                                                <div className="m-1 w-[90%] cursor-pointer rounded-md p-2 capitalize hover:bg-primary hover:text-white">{mode || ''}</div>
                                            </div>
                                        </>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </ClickAwayListener>
            </div>
        </>
    );
};

export default PaymentMethodFilters;
