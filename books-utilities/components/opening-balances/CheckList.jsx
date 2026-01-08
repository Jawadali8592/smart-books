'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import React, { useState } from 'react';
import CheckTickSvg from './svg/CheckTickSvg';

export default function CheckList() {
    const [isOpen, setIsOpne] = useState(true);
    const list = [
        'Generate the Trial Balance report in your previous accounting software on the date you’re migrating to Bryxo one',
        'Add all your bank and credit card accounts in the Banking module of Zoho Books. Once added, you can enter their balances.',
        'Import all your items along with their opening stocks.',
        'Import all your contacts along with their opening balances.',
    ];
    return (
        <div>
            <div className="rounded-md bg-white p-3 shadow-cardbox dark:bg-black dark:text-dark-light md:gap-4 md:p-5 lg:p-8 xl:p-10">
                <button
                    type="button"
                    onClick={() => {
                        setIsOpne(!isOpen);
                    }}
                    className="flex w-full max-w-[600px] items-center justify-between gap-3  border-b p-2 md:px-4"
                >
                    <p className="text-[14px] font-[600]">Checklist before you enter your opening balances in Bryxo one</p>
                    <IconCaretDown className={`${isOpen ? 'rotate-180' : ''} transition-all delay-200`} />
                </button>

                <div className={`mt-4 overflow-hidden transition-all delay-200 ${isOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
                    <ul className="grid gap-3">
                        {list.map((item, i) => (
                            <li key={i} className="flex items-center gap-3">
                                <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <rect height="18" width="18" fill="#4361EE" rx="3" stroke="#4361EE" strokeWidth="2" x="1" y="1" />
                                    <g clipPath="url(#clip0_8112_25423)">
                                        <path d="M5.9165 9.99943L8.83317 12.9161L14.6665 7.08276" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_8112_25423">
                                            <rect height="14" width="14" fill="white" transform="translate(3 3)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                                <p className="text-[14px]">{item}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
