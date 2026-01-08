import React, { useEffect, useState } from 'react';
import Fetch_customers_dropdowns from './Fetch_customers_dropdowns';
import { DropDownDownArrow } from '../../global/SVGS/AllSvgs';
import ClickAwayListener from 'react-click-away-listener';

const Customer_dropdown = ({ onCustomerSelect, default_customer, contact_type = 'customer' }) => {
    const [selected_customer, setSelected_customer] = useState('');
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state

    const handleCustomerSelect = (customer) => {
        setIsOpen(false);
        onCustomerSelect(customer); // Pass selected account to parent
        setSelected_customer(customer?.name); // Pass selected account to parent
    };
    useEffect(() => {
        if (default_customer?.id && !selected_customer) {
            handleCustomerSelect(default_customer);
        }
    }, [default_customer]);

    const dropdown_click_away_listener = (e) => {
        if (isOpen) {
            setIsOpen(false);
        }
    };

    // console.log(default_customer);

    return (
        <div className="relative">
            <div className="flex items-center justify-between rounded-lg border border-gray-300 bg-white dark:border-dark dark:bg-transparent">
                <input
                    type="text"
                    value={default_customer?.name || selected_customer}
                    readOnly
                    onClick={() => {
                        setIsOpen(!isOpen);
                    }} // Show dropdown on focus
                    placeholder={`Select an ${contact_type}`}
                    className="w-full cursor-pointer rounded-lg  px-3 py-2 text-gray-700 outline-none  dark:bg-transparent dark:text-white"
                />
                <span className="pr-2">{DropDownDownArrow}</span>
            </div>
            {isOpen && (
                <>
                    <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                        <div className="absolute z-10 mt-1 w-[320px] rounded-lg border border-gray-300 bg-white dark:bg-black">
                            <Fetch_customers_dropdowns setIsOpen={setIsOpen} on_select={handleCustomerSelect} contact_type={contact_type} />
                        </div>
                    </ClickAwayListener>
                </>
            )}
            {/* {isOpen && <div onClick={() => setIsOpen(false)} className="fixed inset-0" />} */}
        </div>
    );
};

export default Customer_dropdown;
