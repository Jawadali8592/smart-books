'use client';
import React, { useEffect, useState } from 'react';
import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';

const FilterByTaxTreatment = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const tax_treatmentArray = [
        { title: 'UK', key: 'uk' },
        { title: 'Overseas', key: 'overseas' },
        { title: 'EU VAT Registered', key: 'eu_vat_registered' },
    ];
    const [search, setSearch] = useState('');
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState(false);

    useEffect(() => {
        if (!appliedFilters?.tax_treatment) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const select = (obj) => {
        let objtoset = { tax_treatment: obj.key };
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
                            {title ? title : 'Tax Treatment'} <IconCaretDown className="h-3 w-3" />
                        </button>

                        {isOpen && (
                            <div className="absolute  left-0 top-[100%] z-10 w-[250px] rounded-md border bg-white p-1 shadow-md dark:bg-black">
                                <div className="m-1">
                                    <input type="search" className="form-input cursor-pointer p-2" />
                                </div>
                                {tax_treatmentArray?.map((obj, index) => {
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

export default FilterByTaxTreatment;
