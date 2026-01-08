'use client';

import IconSearch from '@/components/icon/icon-search';
import IconXCircle from '@/components/icon/icon-x-circle';
import { useState, useRef, useEffect } from 'react';

export default function Searchbarbooks() {
    const [search, setSearch] = useState(false);
    const [query, setQuery] = useState('');
    const dropdownRef = useRef(null); // Reference for the dropdown

    const menuItems = ['Customers', 'Items', 'Banking', 'Invoices', 'Credit Notes', 'Vendors', 'Expenses', 'Chart of Accounts'];

    const filteredItems = menuItems.filter((item) => item.toLowerCase().includes(query.toLowerCase()));

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setSearch(false); // Close the dropdown
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Search Input */}
            <form
                className={`absolute inset-x-0 ${search ? 'block' : 'hidden'} top-1/2 z-10 mx-4 -translate-y-1/2 sm:relative sm:top-0 sm:mx-0 sm:block sm:translate-y-0`}
                onSubmit={(e) => {
                    e.preventDefault();
                    console.log('Search submitted:', query);
                    setSearch(false);
                }}
            >
                <div className="relative">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setSearch(true)}
                        className="peer form-input bg-gray-100 placeholder:tracking-widest sm:bg-transparent ltr:pl-9 ltr:pr-9 ltr:sm:pr-4 rtl:pl-9 rtl:pr-9 rtl:sm:pl-4"
                        placeholder="Search expedius..."
                    />
                    <button type="button" className="absolute inset-0 h-9 w-9 appearance-none peer-focus:text-primary ltr:right-auto rtl:left-auto">
                        <IconSearch className="mx-auto" />
                    </button>
                    <button type="button" className="absolute top-1/2 block -translate-y-1/2 hover:opacity-80 sm:hidden ltr:right-2 rtl:left-2" onClick={() => setSearch(false)}>
                        <IconXCircle />
                    </button>
                </div>
            </form>

            {/* Search Button */}
            <button type="button" onClick={() => setSearch(!search)} className="search_btn rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 dark:bg-dark/40 dark:hover:bg-dark/60 sm:hidden">
                <IconSearch className="mx-auto h-4.5 w-4.5 dark:text-[#d0d2d6]" />
            </button>

            {/* Dropdown Component */}
            {search && (
                <div className="absolute top-full z-20 mt-2  w-80 rounded-md border border-gray-300 bg-white p-4 shadow-lg">
                    {filteredItems.length > 0 ? (
                        <ul className="space-y-2">
                            {filteredItems.map((item, index) => (
                                <li
                                    key={index}
                                    className="hover:text-blue-500 cursor-pointer rounded-md p-2 text-gray-700 hover:bg-gray-100"
                                    onClick={() => {
                                        console.log('Selected item:', item);
                                        setSearch(false); // Close the dropdown when an item is clicked
                                    }}
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="p-2 text-sm text-gray-500">No results found</div>
                    )}
                    <div className="  pt-4">
                        <div className="flex cursor-pointer items-center justify-between rounded-[7px] bg-gray-100 p-3 hover:bg-gray-200">
                            <div className="flex items-center space-x-2">
                                <span className="text-gray-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                                        <path
                                            d="M16.6928 17.825C17.0761 18.2084 17.6678 17.6167 17.2844 17.2417L14.1594 14.1084C15.2559 12.8956 15.8619 11.3183 15.8594 9.68338C15.8594 6.02505 12.8844 3.05005 9.22611 3.05005C5.56777 3.05005 2.59277 6.02505 2.59277 9.68338C2.59277 13.3417 5.56777 16.3167 9.22611 16.3167C10.8761 16.3167 12.4011 15.7084 13.5678 14.7L16.6928 17.825ZM3.42527 9.68338C3.42527 6.48338 6.03361 3.88338 9.22527 3.88338C12.4253 3.88338 15.0253 6.48338 15.0253 9.68338C15.0253 12.8834 12.4253 15.4834 9.22527 15.4834C6.03361 15.4834 3.42527 12.8834 3.42527 9.68338Z"
                                            fill="black"
                                        />
                                    </svg>
                                </span>
                                <span className="text-[12px] text-gray-700">Advanced Search</span>
                            </div>
                            <span className="text-[12px] text-white bg-[#2D2D63] p-1 px-3  rounded-[3px]" >Alt + /</span>
                        </div>
                        <div className="mt-2 flex cursor-pointer items-center justify-between rounded-[7px] bg-gray-100 p-3 hover:bg-gray-200">
                            <div className="flex items-center space-x-2">
                                <span className="text-gray-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                                        <path
                                            d="M16.6928 17.825C17.0761 18.2084 17.6678 17.6167 17.2844 17.2417L14.1594 14.1084C15.2559 12.8956 15.8619 11.3183 15.8594 9.68338C15.8594 6.02505 12.8844 3.05005 9.22611 3.05005C5.56777 3.05005 2.59277 6.02505 2.59277 9.68338C2.59277 13.3417 5.56777 16.3167 9.22611 16.3167C10.8761 16.3167 12.4011 15.7084 13.5678 14.7L16.6928 17.825ZM3.42527 9.68338C3.42527 6.48338 6.03361 3.88338 9.22527 3.88338C12.4253 3.88338 15.0253 6.48338 15.0253 9.68338C15.0253 12.8834 12.4253 15.4834 9.22527 15.4834C6.03361 15.4834 3.42527 12.8834 3.42527 9.68338Z"
                                            fill="black"
                                        />
                                    </svg>
                                </span>
                                <span className="text-[12px]  text-gray-700">
                                    Search across smartbooks
                                </span>
                            </div>
                            <span className="text-[12px]  bg-[#2D2D63] p-1 px-3 text-white rounded-[3px]">Ctrl + /</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
