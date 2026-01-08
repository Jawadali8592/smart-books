'use client';
import { rq_get_accounts } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import selected_chart_of_account_hook from '@/books-utilities/context/chart_of_accounts_states';
import ClickAwayListener from 'react-click-away-listener';
import { get_chart_of_accounts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import PerfectScrollbar from 'react-perfect-scrollbar';

const Fetch_accounts = ({ isOpen, setIsOpen, onAccountSelect, toggle_id }) => {
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch accounts using React Query
    const call = () => {
        return get_api_template(`${process.env.BACKEND_URL}${get_chart_of_accounts_api_path}`);
    };

    const { isLoading, isError, data } = useQuery({
        queryKey: [rq_get_accounts, isOpen], // Use your query key
        queryFn: call,
        staleTime: 5 * 1000, // 10 seconds, adjust as needed
        cacheTime: 5 * 1000,
        retry: 2,
        refetchOnMount: true,
    });
    // console.log(data);

    const accounts = data?.payload?.chartofaccounts ?? []; // Get accounts

    // console.log(accounts);

    const filteredAccounts = accounts.filter((account) => account.account_name.toLowerCase().includes(searchTerm.toLowerCase()));

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleAccountSelect = (account) => {
        setSearchTerm('');
        setIsOpen(false);
        onAccountSelect(account); // Pass selected account to parent
    };

    const dropdown_click_away_listener = (e) => {
        if (e.target.id == toggle_id) {
            return;
        }
        if (isOpen) {
            setIsOpen(false);
        }
    };
    return (
        <>
            <div className="absolute z-10 mt-1 w-full rounded-lg border border-gray-300 bg-white p-1 dark:bg-black">
                <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                    <input
                        type="text"
                        value={searchTerm}
                        autoFocus
                        onChange={handleSearchChange}
                        placeholder="Select an account"
                        className="form-input m-1 w-[95%] rounded-lg border border-gray-300 dark:border-black px-3 py-2 text-gray-700"
                    />
                </ClickAwayListener>
                {isLoading ? (
                    <div className="px-3 py-2">Loading...</div>
                ) : isError ? (
                    <div className="px-3 py-2 text-red-500">Failed to load accounts. Please try again.</div>
                ) : filteredAccounts.length > 0 ? (
                    <>
                        <div className="rounded-md border dark:border-black">
                            <PerfectScrollbar className="max-h-[250px] overflow-y-scroll">
                                {filteredAccounts.map((account) => (
                                    <div key={account.id} onClick={() => handleAccountSelect(account)} className="cursor-pointer px-3 py-2 hover:bg-primary rounded-[6px] hover:text-white">
                                        {account.account_name}
                                    </div>
                                ))}
                            </PerfectScrollbar>
                        </div>
                    </>
                ) : (
                    <div className="px-3 py-2 text-gray-500">No accounts found</div>
                )}
            </div>
        </>
    );
};

export default Fetch_accounts;
