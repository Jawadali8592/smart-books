'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconSearch from '@/components/icon/icon-search';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import OverViewFilters from './invoicesFilters/OverViewFilters';
import queryString from 'query-string';
import { usePathname, useSearchParams } from 'next/navigation';
import custom_router_hook from '@/books-utilities/context/custom_router';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import DateFilters from './invoicesFilters/DateFilters';
import CustomersFilters from './invoicesFilters/CustomersFilters';
import TaxFilters from './invoicesFilters/TaxFilters';
import IconX from '@/components/icon/icon-x';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import AccountFilters from './invoicesFilters/AccountFilters';

export default function FilterAndSearchComponent() {
    const searchParams = useSearchParams(); // Access search params from the URL
    const pathname = usePathname();
    const { start_routing } = custom_router_hook();
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    const searchCriteria = searchParams.get('search_criteria');
    const existingSearchCriteria = queryString.parse(searchCriteria, { arrayFormat: 'comma' }) || null;
    const [appliedFilters, setappliedFilters] = useState(() => existingSearchCriteria); // Dropdown open state

    // const filterChange = useMemo(() => {
    //     if (Object.keys(appliedFilters).length > 0) {
    //         const q = queryString.stringify(appliedFilters, { arrayFormat: 'comma' });
    //         let existingParams = current.toString();
    //         let applyexistingParams = existingParams ? `?${existingParams}&${q}` : `${q ? `?${q}` : ''}`;
    //         const newUrl = `${pathname}${applyexistingParams}`;
    //         start_routing(newUrl, 'push');
    //     }
    // }, [appliedFilters]);

    const ApplyFilters = () => {
        if (appliedFilters) {
            let newSearchCriteria = queryString.stringify(appliedFilters, { arrayFormat: 'comma' });
            current.set('search_criteria', newSearchCriteria);
            const search = current.toString();
            const query = search ? `?${search}` : '';
            let newUrl = `${pathname}${query}`;
            start_routing(newUrl, 'push');
        }
        // await revalidate();
    };

    const onSelect = async (obj) => {
        setappliedFilters((s) => ({ ...s, ...obj }));
        await revalidate();
    };

    // const clearAllFilters = () => {
    //     let Filters = appliedFilters;
    //     // Get the current query string
    //     const currentParams = queryString.parse(location.search);

    //     // Remove all query parameters except 'page' and 'perPage'
    //     const allowedParams = ['page', 'perPage'];
    //     const filteredParams = Object.keys(currentParams).reduce((acc, key) => {
    //         if (allowedParams.includes(key)) {
    //             acc[key] = currentParams[key];
    //         }
    //         return acc;
    //     }, {});
    //     // Rebuild the query string with only 'page' and 'perPage' (if they exist)
    //     const newQueryString = queryString.stringify(filteredParams, { arrayFormat: 'comma' });

    //     // Construct the new URL
    //     const newUrl = `${pathname}${newQueryString ? '?' + newQueryString : ''}`;
    //     // Call your routing function
    //     start_routing(newUrl, 'push');

    //     // Clear the applied filters state
    //     setappliedFilters({});
    // };

    // const filterKeys = ['status', 'daterange', 'customer_id', 'taxid', 'account_id'];
    // const showRemoveFiltersButton = filterKeys.some((key) => searchParams.has(key));

    const clearAllFilters = () => {
        setappliedFilters(null);
        current.set('search_criteria', '');
        const search = current.toString();
        const query = search ? `?${search}` : '';
        let newUrl = `${pathname}${query}`;
        start_routing(newUrl, 'push');
    };

    const filterKeys = ['search_criteria'];
    const showRemoveFiltersButton = current.get('search_criteria') || null;

    const ApplyFiltersBtnFlag = appliedFilters && Object.keys(appliedFilters).length > 0;

    return (
        <div className="rounded-md  ">
            <div className="flex flex-wrap items-center justify-start gap-6 md:flex-nowrap  ">
                <div className="flex flex-wrap items-center gap-3 overflow-visible whitespace-nowrap">
                    <OverViewFilters onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <DateFilters onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <CustomersFilters onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <TaxFilters onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <AccountFilters onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                </div>
                <div className="flex items-center gap-10">
                    {showRemoveFiltersButton ? (
                        <>
                            <Tippy content="Remove Applied Filters" theme="danger">
                                <button
                                    onClick={() => {
                                        clearAllFilters();
                                    }}
                                    type="button"
                                >
                                    <IconX className="text-danger" />
                                </button>
                            </Tippy>
                        </>
                    ) : null}

                    <button
                        type="button"
                        disabled={ApplyFiltersBtnFlag ? false : true}
                        className="btn btn-primary text-nowrap "
                        onClick={() => {
                            ApplyFilters();
                        }}
                    >
                        Apply Filters
                    </button>
                </div>

                {/* <div className="form-input flex max-w-[350px] items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-white-dark">
                        <IconSearch className="h-4.5 w-4.5" />
                        <span>|</span>
                        <IconCaretDown className="h-4 w-4" />
                    </div>
                    <input type="text" className="w-full bg-transparent outline-none" placeholder="Search Invoices" />
                    <div className="flex items-center gap-1 text-xs">
                        <button className="rounded-md bg-primary bg-opacity-10 p-1.5">⌘</button>
                        <button className="rounded-md bg-primary bg-opacity-10 p-1.5 px-2">K</button>
                    </div>
                </div> */}
            </div>
        </div>
    );
}
