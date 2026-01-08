import IconCaretDown from '@/components/icon/icon-caret-down';
import IconSearch from '@/components/icon/icon-search';
import React from 'react';

export default function FiltersAndSearch2() {
    const filters = ['New', 'Active', 'Inactive', 'Featured', 'Tested recently', 'OAuth 2', 'API key/ Token'];
    return (
        <div className="mt-6  rounded-md  dark:bg-transparent ">
            <div className="flex flex-wrap items-center justify-center gap-4  md:justify-between ">
                <div className="flex flex-wrap items-center gap-3 overflow-y-auto">
                    {filters.map((item, i) => (
                        <button key={i} type="button" className="btn gap-2 dark:border-dark bg-white dark:bg-black dark:text-dark-light text-[14px] font-[500] shadow-none">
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
                    <input type="text" className="w-full bg-transparent outline-none" placeholder="Search users" />
                    <div className="flex items-center gap-1 text-xs">
                        <button className="rounded-md bg-primary bg-opacity-10 p-1.5">⌘</button>
                        <button className="rounded-md bg-primary bg-opacity-10 p-1.5 px-2">K</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
