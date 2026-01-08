'use client';
import React, { useEffect, useState } from 'react';
import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';

const OverviewFilterforItems = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const FiltersArray = [
        { title: 'All', key: 'all' },
        { title: 'Sales', key: 'sales' },
        { title: 'Purchases', key: 'purchases' },
        { title: 'Services', key: 'service' },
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
                            {title ? title : 'All'} <IconCaretDown className="h-3 w-3" />
                        </button>

                        {isOpen && (
                            <div className="absolute  shadow-md left-0 top-[100%] z-10 w-[250px] rounded-md border bg-white p-1 dark:bg-black">
                                <div className="m-1">
                                    <input type="search" className="form-input cursor-pointer p-2" />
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
            </div>
        </>
    );
};

export default OverviewFilterforItems;
