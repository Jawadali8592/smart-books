'use client';
import React from 'react';

const Listings_page_header = ({ heading, buttons, svg }) => {
    return (
        <>
            <div>
                <div className="flex flex-wrap items-center justify-center gap-4 rounded-md bg-white  p-4 px-3 py-6 shadow-cardbox dark:border-[#191e3a] dark:bg-black md:justify-between">
                    <div className="flex w-full flex-wrap items-center justify-between gap-4">
                        {/* heading */}
                        <div className="flex items-center gap-2">
                            {svg && svg}
                            {heading}
                        </div>

                        {/* buttons */}
                        <div className="flex gap-4">{buttons}</div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Listings_page_header;
