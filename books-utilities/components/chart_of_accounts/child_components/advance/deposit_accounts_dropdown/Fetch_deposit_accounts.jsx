'use client';
import { rq_get_accounts } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import selected_chart_of_account_hook from '@/books-utilities/context/chart_of_accounts_states';
import ClickAwayListener from 'react-click-away-listener';
import { get_chart_of_accounts_api_path, get_org_chart_of_accounts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import PerfectScrollbar from 'react-perfect-scrollbar';
import get_org_chart_of_accounts_hook from '@/books-utilities/context/Get_org_chart_of_accounts_states';
import current_company_hook from '@/books-utilities/context/current_company_states';

const Fetch_deposit_accounts = ({ isOpen, setIsOpen, onAccountSelect, toggle_id, filter_accounts }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const { current_company } = current_company_hook();
    let org_id = current_company?.id;

    const { isLoading, isError, data } = useQuery({
        queryKey: [rq_get_accounts, isOpen], // Use your query key
        queryFn: async () => {
            let apidata = await get_api_template(`${process.env.BACKEND_URL}${get_org_chart_of_accounts_api_path}/${org_id}`);
            return apidata;
        },
        staleTime: 10 * 1000, // 10 seconds, adjust as needed
        cacheTime: 5 * 1000,
        retry: 2,
        refetchOnMount: true,
    });
    const accounts = data?.payload?.AllMainAccounts ?? []; // Get accounts

    const accounts_show = accounts.filter((obj) => {
        if (!filter_accounts || filter_accounts.length == 0) {
            return obj;
        }
        if (filter_accounts.includes(obj?.name)) {
            return obj;
        }
    });

    // console.log(accounts_show)

    // const filteredAccounts = accounts_show.filter((account) => account.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const filteredAccounts =
        searchTerm.trim() === ''
            ? accounts_show // Return all if searchTerm is empty
            : accounts_show
                  .map((parent) => {
                      const parentMatch = parent.name.toLowerCase().includes(searchTerm.toLowerCase());
                      const matchedAccounts = parent.chart_of_accounts.filter((account) => account.account_name.toLowerCase().includes(searchTerm.toLowerCase()));

                      if (parentMatch) {
                          // Return full parent with all accounts
                          return { ...parent };
                      } else if (matchedAccounts.length > 0) {
                          // Return only matching accounts under this parent
                          return {
                              ...parent,
                              chart_of_accounts: matchedAccounts,
                          };
                      } else {
                          return null; // no match at all
                      }
                  })
                  .filter(Boolean); // remove nulls

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleAccountSelect = (account) => {
        // console.log(account);
        setSearchTerm('');
        setIsOpen(false);
        onAccountSelect(account); // Pass selected account to parent
    };

    const dropdown_click_away_listener = (e) => {
        console.log(e.target);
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
            <div className="absolute z-10 mt-1 w-[250px]  rounded-lg  bg-white p-1 shadow-md dark:bg-black">
                <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                    <input
                        type="text"
                        value={searchTerm}
                        autoFocus
                        onChange={handleSearchChange}
                        placeholder="Search an account"
                        className="form-input m-1 w-[95%] rounded-lg border border-gray-300 px-3 py-2 text-gray-700"
                    />
                </ClickAwayListener>

                {isLoading ? (
                    <div className="px-3 py-2">Loading...</div>
                ) : isError ? (
                    <div className="px-3 py-2 text-red-500">Failed to load accounts. Please try again.</div>
                ) : filteredAccounts?.length > 0 ? (
                    <>
                        <div id={toggle_id} className="rounded-md ">
                            <div id={toggle_id} className="custom-scrollbar max-h-[250px] overflow-y-scroll ">
                                {filteredAccounts?.map((account) => {
                                    return (
                                        <>
                                            <div id={toggle_id} className="p-2">
                                                <p className="font-semibold">{account?.name || ''}</p>
                                                {account?.chart_of_accounts?.map((chart_of_account) => {
                                                    return (
                                                        <>
                                                            <div
                                                                id={toggle_id}
                                                                key={chart_of_account?.id}
                                                                onClick={() => handleAccountSelect(chart_of_account)}
                                                                className="cursor-pointer rounded-md px-3 py-2 hover:bg-primary hover:text-white dark:text-dark-light"
                                                            >
                                                                {chart_of_account?.account_name || ''}
                                                            </div>
                                                        </>
                                                    );
                                                })}
                                            </div>
                                        </>
                                    );
                                })}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="px-3 py-2 text-gray-500">No accounts found</div>
                )}
            </div>
        </>
    );
};

export default Fetch_deposit_accounts;
