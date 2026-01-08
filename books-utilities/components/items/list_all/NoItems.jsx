import React from 'react';
import { noUserSvg } from '../../global/SVGS/AllSvgs';

const NoItems = () => {
    return (
        <>
            <div className="mt-10 flex flex-col items-center justify-center">
                <div className="mx-auto w-fit">{noUserSvg}</div>

                <h2 className="mt-12 text-center text-[18px] md:text-[20px] ">No items to show</h2>
                <h3 className="mb-5 mt-4 text-center text-[14px] text-[#667085]"> You haven’t added any items yet. Add or import to use them in invoices and quotes.</h3>
            </div>
        </>
    );
};

export default NoItems;
