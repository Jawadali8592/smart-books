'use client';
import { rq_get_accounts } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import ClickAwayListener from 'react-click-away-listener';
import { get_chart_of_accounts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import PerfectScrollbar from 'react-perfect-scrollbar';
import payment_terms_hook from '@/books-utilities/utils/hooks/companyPaymentTermsHook';
import current_company_hook from '@/books-utilities/context/current_company_states';

const FetchTerms = ({ isOpen, setIsOpen, onSelect, toggle_id, hideCustom }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const payment_terms = payment_terms_hook();

    const terms = payment_terms?.filter((term) => term.name.toLowerCase().includes(searchTerm.toLowerCase()) && (hideCustom !== true || term.name.toLowerCase() !== 'custom'));

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handletermSelect = (obj) => {
        onSelect(obj); // Pass selected account to parent
        setSearchTerm('');
        setIsOpen(false);
    };

    const dropdown_click_away_listener = (e) => {
        if (e.target.id == toggle_id) {
            return;
        }
        if (e.target.id.includes('headlessui-tabs-panel') || e.target.className.includes('ps__')) {
            return;
        }
        if (isOpen) {
            setIsOpen(false);
        }
    };
    return (
        <>
            <div className="absolute z-10 mt-1 w-full rounded-lg border  border-gray-300 bg-white p-1 dark:bg-black">
                <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                    <input
                        type="text"
                        value={searchTerm}
                        autoFocus
                        onChange={handleSearchChange}
                        placeholder="Search term"
                        className="form-input m-1 w-[95%] rounded-lg border border-gray-300 px-3 py-2 text-gray-700"
                    />
                </ClickAwayListener>

                {terms.length > 0 ? (
                    <>
                        <div className="rounded-md border dark:border-black">
                            <PerfectScrollbar className="max-h-[250px] overflow-y-scroll">
                                {terms.map((term) => (
                                    <div key={term?.id} onClick={() => handletermSelect(term)} className="cursor-pointer rounded-md px-3 py-2 hover:bg-primary hover:text-white">
                                        {term?.name}
                                    </div>
                                ))}
                            </PerfectScrollbar>
                        </div>
                    </>
                ) : (
                    <div className="px-3 py-2 text-gray-500">No terms found</div>
                )}
            </div>
        </>
    );
};

export default FetchTerms;
