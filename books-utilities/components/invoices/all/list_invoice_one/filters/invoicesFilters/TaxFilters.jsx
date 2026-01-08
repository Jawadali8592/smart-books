import IconCaretDown from '@/components/icon/icon-caret-down';
import ClickAwayListener from 'react-click-away-listener';
import React, { useEffect, useState } from 'react';
import FetchTaxes from '@/books-utilities/components/tax/dropdowns/FetchTaxes';

const TaxFilters = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState(false);

    useEffect(() => {
        if (!appliedFilters?.taxid) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const OnOptionSelect = (obj) => {
        let objtoset = { taxid: obj.id };
        onSelect(objtoset);
        setTitle(obj?.name || '');
        setIsOpen(false);
    };

    return (
        <>
            <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                <div className="relative">
                    <button
                        type="button"
                        autoFocus={true}
                        id="taxbtn"
                        onClick={() => {
                            setIsOpen(!isOpen);
                        }}
                        className="btn gap-2  dark:text-dark-light shadow-none"
                    >
                        {title ? title : 'Tax'}    <svg height="17" width="17" fill="none" viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.3906 6.25616L8.39062 10.2562L4.39062 6.25616" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    {isOpen && (
                        <div className="absolute  z-10 mt-1 w-[320px] rounded-md  bg-white p-[10px] py-1  dark:bg-black md:w-[400px] ">
                            <FetchTaxes isOpen={isOpen} setIsOpen={setIsOpen} onSelect={OnOptionSelect} toggle_id={'taxbtn'} />
                        </div>
                    )}
                </div>
            </ClickAwayListener>
        </>
    );
};

export default TaxFilters;
