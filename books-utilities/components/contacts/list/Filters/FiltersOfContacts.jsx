'use client';
import custom_router_hook from '@/books-utilities/context/custom_router';
import IconX from '@/components/icon/icon-x';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { usePathname, useSearchParams } from 'next/navigation';
import queryString from 'query-string';
import React, { useCallback, useState } from 'react';
import OverviewFilterOfContacts from './OverviewFilterOfContacts';
import FilterByNameContacts from './FilterByNameContacts';
import FilterByTypeContacts from './FilterByTypeContacts';
import FilterByEmailContacts from './FilterByEmailContacts';
import FilterByPhoneContacts from './FilterByPhoneContacts';
import FilterByTaxTreatment from './FilterByTaxTreatment';

const FiltersOfContacts = () => {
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

    const showRemoveFiltersButton = current.get('search_criteria') || null;

    const ApplyFiltersBtnFlag = appliedFilters && Object.keys(appliedFilters).length > 0;

    return (
        <>
            <div className="">
                <div className="flex flex-wrap items-center justify-start gap-6 md:flex-nowrap  ">
                    <div className="flex items-center gap-3 overflow-visible md:flex-nowrap flex-wrap whitespace-nowrap ">
                        <OverviewFilterOfContacts onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                        <FilterByNameContacts onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                        <FilterByEmailContacts onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                        <FilterByPhoneContacts onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                        <FilterByTypeContacts onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                        <FilterByTaxTreatment onSelect={onSelect} appliedFilters={appliedFilters} setappliedFilters={setappliedFilters} />
                    </div>

                   <div className='flex items-center gap-10'>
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

export default FiltersOfContacts;
