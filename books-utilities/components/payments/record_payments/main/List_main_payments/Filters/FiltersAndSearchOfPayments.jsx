'use client';
import custom_router_hook from '@/books-utilities/context/custom_router';
import IconX from '@/components/icon/icon-x';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { usePathname, useSearchParams } from 'next/navigation';
import queryString from 'query-string';
import React, { useCallback, useState } from 'react';
import FilterByPaymentNumber from './FilterByPaymentNumber';
import CustomersFilters from '@/books-utilities/components/invoices/all/list_invoice_one/filters/invoicesFilters/CustomersFilters';
import DateFilters from '@/books-utilities/components/invoices/all/list_invoice_one/filters/invoicesFilters/DateFilters';
import AmountRangeFilterOfPayments from './AmountRangeFilterOfPayments';
import PaymentMethodFilters from './PaymentMethodFilters';

const FiltersAndSearchOfPayments = () => {
    const searchParams = useSearchParams(); // Access search params from the URL
    const pathname = usePathname();
    const { start_routing } = custom_router_hook();
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    const searchCriteria = searchParams.get('search_criteria');
    const existingSearchCriteria = queryString.parse(searchCriteria, { arrayFormat: 'comma' }) || null;
    const [appliedFilters, setappliedFilters] = useState(() => existingSearchCriteria); // Dropdown open state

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

    const onSelect = useCallback((obj) => {
        setappliedFilters((s) => ({ ...s, ...obj }));
    }, []);

    // console.log(appliedFilters)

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
        <>
            <div className="rounded-md bg-white pb-3 dark:bg-transparent">
                <div className="flex flex-wrap items-center justify-start gap-6 md:flex-nowrap  ">
                    <div className="flex flex-wrap items-center gap-3 overflow-visible whitespace-nowrap ">
                        <FilterByPaymentNumber appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} onSelect={onSelect} />
                        <CustomersFilters appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} onSelect={onSelect} />
                        <DateFilters appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} onSelect={onSelect} />
                        <AmountRangeFilterOfPayments appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} onSelect={onSelect} />
                        <PaymentMethodFilters appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} onSelect={onSelect} />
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
                            className="btn btn-primary "
                            disabled={ApplyFiltersBtnFlag ? false : true}
                            onClick={() => {
                                ApplyFilters();
                            }}
                        >
                            Apply Filters
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default FiltersAndSearchOfPayments;
