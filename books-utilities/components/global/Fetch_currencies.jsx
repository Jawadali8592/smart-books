import get_currency from '@/books-utilities/utils/actions/get_currencies';
import { rq_get_accounts, rq_get_currencies } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useQuery } from '@tanstack/react-query';
import React, { useState, useEffect } from 'react';
import ClickAwayListener from 'react-click-away-listener';
import PerfectScrollbar from 'react-perfect-scrollbar';

const Fetch_currencies = ({ isOpen, setIsOpen, onSelect, toggle_id }) => {
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch accounts using React Query
    const call = async () => {
        let c = await get_currency();
        return c;
    };

    const { isLoading, isError, data } = useQuery({
        queryKey: [rq_get_currencies], // Use your query key
        queryFn: call,
        staleTime: Infinity,
        cacheTime: 1000,
    });
    // console.log(data);

    const currencies = data ?? []; // Get accounts

    const filteredOptions = currencies?.filter((option) => option?.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleoptionSelect = (option) => {
        onSelect(option); // Pass selected account to parent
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
            {/* <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}> */}
            <div className="absolute z-10 mt-1 w-[200px]  rounded-lg border border-gray-300 bg-white p-1 dark:bg-black">
                <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                    <input
                        type="text"
                        value={searchTerm}
                        autoFocus
                        onChange={handleSearchChange}
                        placeholder="Select currency"
                        className="form-input m-1 w-[95%] rounded-lg  px-3 py-2 text-gray-700"
                    />
                </ClickAwayListener>

                {isLoading ? (
                    <div className="px-3 py-2">Loading...</div>
                ) : isError ? (
                    <div className="px-3 py-2 text-red-500">Failed to load . Please try again.</div>
                ) : filteredOptions.length > 0 ? (
                    <>
                        <div className=" rounded-md" id={toggle_id}>
                            <div className="max-h-[250px] overflow-y-scroll" id={toggle_id}>
                                {filteredOptions.map((option) => (
                                    <div
                                        id={toggle_id}
                                        key={option.name}
                                        onClick={() => handleoptionSelect(option)}
                                        className="block cursor-pointer  rounded-md p-[10px]
                                       text-[12px] text-[#2D2D63] hover:bg-primary hover:text-white dark:text-white"
                                    >
                                        {option.name}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="px-3 py-2 text-gray-500">No currencies found</div>
                )}
            </div>
            {/* </ClickAwayListener> */}
        </>
    );
};

export default Fetch_currencies;
