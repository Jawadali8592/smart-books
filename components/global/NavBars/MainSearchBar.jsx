"use client";
import React, { useState, useEffect, useRef } from 'react';
import { MainArrow, searchIcon } from '../../../books-utilities/components/global/SVGS/AllSvgs';

const MainSearchBar = () => {
    const [isSearchVisible, setIsSearchVisible] = useState(false);
    const searchInputRef = useRef(null);
    const searchBarRef = useRef(null);

    const handleKeyPress = (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
            event.preventDefault();
            setIsSearchVisible((prevState) => {
                if (!prevState) {
                    searchInputRef.current.focus();
                }
                return !prevState;
            });
        }
    };

    useEffect(() => {
        window.addEventListener('keydown', handleKeyPress);
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
        };
    }, []);

    const handleClickOutside = (event) => {
        if (searchBarRef.current && !searchBarRef.current.contains(event.target)) {
            setIsSearchVisible(false);
        }
    };

    useEffect(() => {
        window.addEventListener("click", handleClickOutside);
        return () => {
            window.removeEventListener("click", handleClickOutside);
        };
    }, []);

    const Searchtext = [
        "Customers",
        "Items",
        "Banking",
        "Invoices",
        "Credit Notes",
        "Vendors",
        "Expenses",
        "Chart of Accounts"
    ];

    return (
        <div id='MainNavSearchBar' className='relative' ref={searchBarRef}>
            <div className='w-[400px] flex rounded-[8px] items-center justify-between border-[1px] border-[#DCDDDD] px-[12px] py-[6px]'>
                <div className='flex gap-[15px] w-full items-center'>
                    <span>{searchIcon}</span>
                    <input
                        type="search"
                        className='peer w-full py-[6px] text-[16px] outline-none text-[#908B93] font-[400]'
                        placeholder='Search'
                        onFocus={() => setIsSearchVisible(true)}
                        ref={searchInputRef}
                    />
                </div>
                <div className='select-none flex items-center gap-[4px]'>
                    <span className='p-[6px] bg-[#F9F9F9] rounded-[8px]'>
                        ⌘
                    </span>
                    <span className='p-[6px] px-[10px] bg-[#F9F9F9] rounded-[8px]'>
                        K
                    </span>
                </div>
            </div>
            {isSearchVisible && (
                <div className='z-[999] absolute shadow-dropdown py-[11px] rounded-[7px] top-[60px] left-0 bg-[#FFF] w-[400px]'>
                    <div className='flex flex-col text-[12px] font-[400] gap-[5px] p-[10px] text-[#252525]'>
                        {Searchtext.map((key, index) => (
                            <div key={index} className='h-[40px] group cursor-pointer p-[10px] hover:bg-[#F8F8FF] rounded-[7px] flex items-center justify-between'>
                                <span>{key}</span>
                                <span className='group-hover:block hidden'>{MainArrow}</span>
                            </div>
                        ))}
                        <div className='cursor-pointer p-[10px] bg-[#F8F8FF] rounded-[7px] flex items-center justify-between'>
                            <div className='flex items-center gap-[10px]'>
                                <span>{searchIcon}</span>
                                <span>Advanced Search</span>
                            </div>
                            <span className='rounded-[3px] text-[12px] font-[400] text-[#FFF] p-[5px] bg-blue '>
                                Alt + /
                            </span>
                        </div>
                        <div className='cursor-pointer p-[10px] bg-[#F8F8FF] rounded-[7px] flex items-center justify-between'>
                            <div className='flex items-center gap-[10px]'>
                                <span>{searchIcon}</span>
                                <span>Search across smartbooks</span>
                            </div>
                            <span className='rounded-[3px] text-[12px] font-[400] text-[#FFF] p-[5px] bg-blue '>
                                Ctrl + /
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MainSearchBar;
