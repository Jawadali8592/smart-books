'use client';
import React from 'react';

const Expense_page_header = ({ heading, buttons, svg }) => {
    return (
        <>
            <div>
                <div className="flex flex-wrap items-center justify-center gap-4    md:justify-between">
                    <div className="flex w-full flex-wrap items-center justify-between gap-4">
                        {/* heading */}
                        <div className="flex items-center gap-2">
                            {svg && svg}
                            {heading}
                        </div>

                        {/* buttons */}
                        <div className="flex gap-3">
                            {buttons}

{/*                
                            <button type="button">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
                                    />
                                </svg>
                            </button> */}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Expense_page_header;
