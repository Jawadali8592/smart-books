'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconSearch from '@/components/icon/icon-search';
import IconX from '@/components/icon/icon-x';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import React, { useCallback, useEffect, useState } from 'react';
import StatusFilterExpense from './StatusFilterExpense';
import { usePathname, useSearchParams } from 'next/navigation';
import queryString from 'query-string';
import custom_router_hook from '@/books-utilities/context/custom_router';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import PaidThroughAccountFilter from './PaidThroughAccountFilter';
import AmountRangeFilterOfExpense from './AmountRangeFilterOfExpense';
import DateFilters from '@/books-utilities/components/invoices/all/list_invoice_one/filters/invoicesFilters/DateFilters';
import TaxFilters from '@/books-utilities/components/invoices/all/list_invoice_one/filters/invoicesFilters/TaxFilters';
import CustomersFilters from '@/books-utilities/components/invoices/all/list_invoice_one/filters/invoicesFilters/CustomersFilters';
import ExpenseAccountFilters from './ExpenseAccountFilters';

const FiltersAndSearchOfExpenses = () => {
    const searchParams = useSearchParams(); // Access search params from the URL
    const pathname = usePathname();
    const { start_routing } = custom_router_hook();
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    const searchCriteria = searchParams.get('search_criteria');
    const existingSearchCriteria = queryString.parse(searchCriteria, { arrayFormat: 'comma' }) || null;
    const [appliedFilters, setappliedFilters] = useState(() => existingSearchCriteria); // Dropdown open state

    // console.log(appliedFilters);

    // useEffect(() => {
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
    // }, [appliedFilters]);

    const onSelect = useCallback((obj) => {
        setappliedFilters((s) => ({ ...s, ...obj }));
    }, []);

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
        <div className="rounded-md bg-white p-2 dark:bg-black">
            <div className="flex flex-wrap items-center justify-start gap-6 md:flex-nowrap  ">
                <div className="flex flex-wrap items-center gap-3 overflow-visible whitespace-nowrap">
                    <StatusFilterExpense onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <ExpenseAccountFilters onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <AmountRangeFilterOfExpense onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <PaidThroughAccountFilter onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <DateFilters onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <TaxFilters onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    <CustomersFilters onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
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

                {/* <div className="form-input flex max-w-[350px] items-center justify-between gap-2"> */}

                {/* <div className="flex items-center gap-1 text-white-dark">
                        <IconSearch className="h-4.5 w-4.5" />
                        <span>|</span>
                        <IconCaretDown className="h-4 w-4" />
                    </div>
                    <input type="text" className="w-full bg-transparent outline-none" placeholder="Search Invoices" />
                    <div className="flex items-center gap-1 text-xs">
                        <button className="rounded-md bg-primary bg-opacity-10 p-1.5">⌘</button>
                        <button className="rounded-md bg-primary bg-opacity-10 p-1.5 px-2">K</button>
                    </div> */}
                {/* </div> */}
            </div>
        </div>
    );
};

export default FiltersAndSearchOfExpenses;
