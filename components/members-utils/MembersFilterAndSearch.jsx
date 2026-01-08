import IconCaretDown from '@/components/icon/icon-caret-down';
import IconSearch from '@/components/icon/icon-search';
import React from 'react';

export default function MembersFilterAndSearch() {
    return (
        <div className="rounded-md bg-white  dark:bg-dark  ">
            <div className="form-input flex max-w-[350px] items-center ml-auto justify-between gap-2">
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
    );
}
