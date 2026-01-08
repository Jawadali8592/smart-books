'use client';
import React from 'react';

const Global_listing_page_heading = ({ heading }) => {
    return (
        <>
            <>
                <div className="my-2 flex items-center gap-[10px] font-helvatica text-sm font-bold text-black dark:text-white md:text-[18px] ">
                    {/* heading */}
                    

                    <h1>{heading}</h1>
                </div>
            </>
        </>
    );
};

export default Global_listing_page_heading;
