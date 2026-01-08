import Fetch_customers_dropdowns from '@/books-utilities/components/customers/advance_dropdowns/Fetch_customers_dropdowns';
import IconCaretDown from '@/components/icon/icon-caret-down';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import ClickAwayListener from 'react-click-away-listener';

const CustomersFilters = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState(false);

    useEffect(() => {
        if (!appliedFilters?.customer_id) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const select_customer = (obj) => {
        let objtoset = { customer_id: obj.id };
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
                        onClick={() => {
                            setIsOpen(!isOpen);
                        }}
                        className="btn gap-2 dark:text-dark-light shadow-none"
                    >
                        {title ? title : 'Customer'}   <svg height="17" width="17" fill="none" viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.3906 6.25616L8.39062 10.2562L4.39062 6.25616" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    {isOpen && (
                        <div className="absolute  z-10 mt-1 w-[320px] rounded-md dark:border-black border border-slate-50 bg-white p-[10px] py-1 shadow-lg dark:bg-black md:w-[400px]">
                            <Fetch_customers_dropdowns isOpen={isOpen} setIsOpen={setIsOpen} on_select={select_customer} contact_type={'customer'} />
                        </div>
                    )}
                </div>
            </ClickAwayListener>
        </>
    );
};

export default CustomersFilters;
