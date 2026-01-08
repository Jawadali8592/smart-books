import IconCaretDown from '@/components/icon/icon-caret-down';
import IconSearch from '@/components/icon/icon-search';
import React from 'react';

export default function FilterAndSearch() {
    const filters = ['Overview', 'Date Range', 'Amount', 'Currency', 'Status', 'Payment Method', 'More Filters'];
    return (
        <div className="rounded-md bg-white  dark:bg-dark ">
            <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-between ">
                <div className="flex items-center gap-3 overflow-y-auto whitespace-nowrap md:w-[70%]">
                    {filters.map((item, i) => (
                        <button key={i} type="button" className="btn gap-2 shadow-none">
                            {item} <IconCaretDown className="h-3 w-3" />
                        </button>
                    ))}
                </div>
                <div className="form-input flex max-w-[350px] items-center justify-between gap-2">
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
                </div>
            </div>
        </div>
    );
}
