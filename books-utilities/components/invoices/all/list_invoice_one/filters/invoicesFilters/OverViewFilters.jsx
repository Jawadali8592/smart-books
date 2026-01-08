'use client';
import React, { useEffect, useState } from 'react';
import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';

const OverViewFilters = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const FiltersArray = [
        { title: 'All', key: 'all' },
        { title: 'Draft', key: 'draft' },
        { title: 'Partially-paid', key: 'partiallypaid' },
        { title: 'Unpaid', key: 'unpaid' },
        { title: 'Overdue', key: 'overdue' },
        { title: 'Paid', key: 'paid' },
        { title: 'Void', key: 'void' },
        { title: 'Write-off', key: 'writeoff' },
    ];
    const [search, setSearch] = useState('');
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState(false);

    useEffect(() => {
        if (!appliedFilters?.status) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const select = (obj) => {
        setIsOpen(false);
        if (obj.key == 'all') {
            let obj = { ...appliedFilters };
            delete obj.status;
            setappliedFilters({ ...obj });
            setTitle(obj?.title || '');
            return;
        }
        let objtoset = { status: obj.key };
        onSelect(objtoset);
        setTitle(obj?.title || '');
    };

    return (
        <>
            <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                <div className="relative">
                    <button
                        type="button"
                        autoFocus={true}
                        onClick={() => {
                            setIsOpen(!isOpen);
                        }}
                        className="btn gap-2 dark:text-dark-light shadow-none"
                    >
                        {title ? title : 'Overview'}{' '}
                        <svg height="17" width="17" fill="none" viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.3906 6.25616L8.39062 10.2562L4.39062 6.25616" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    {isOpen && (
                        <div className="absolute left-0 top-[100%] z-10 w-[250px] rounded-md shadow-md bg-white p-1 dark:bg-black">
                            <div className="m-1">
                                <input type="search" placeholder='Search' className="form-input cursor-pointer p-2" />
                            </div>
                            {FiltersArray?.map((obj, index) => {
                                return (
                                    <>
                                        <div
                                            key={index}
                                            onClick={() => {
                                                select(obj);
                                            }}
                                        >
                                            <div className="m-1 w-[90%] cursor-pointer rounded-md p-2 capitalize hover:bg-primary hover:text-white">{obj?.title || ''}</div>
                                        </div>
                                    </>
                                );
                            })}
                        </div>
                    )}
                </div>
            </ClickAwayListener>
        </>
    );
};

export default OverViewFilters;
