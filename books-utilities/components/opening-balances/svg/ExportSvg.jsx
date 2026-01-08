import React from 'react';

const ExportSvg = ({ className }) => {
    return (
        <>
            <svg height="21" width="20" className={className} fill="none" viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M3.33337 13.6999V14.5299C3.33337 15.193 3.59677 15.8289 4.06561 16.2977C4.53445 16.7666 5.17033 17.0299 5.83337 17.0299H14.1667C14.8297 17.0299 15.4656 16.7666 15.9345 16.2977C16.4033 15.8289 16.6667 15.193 16.6667 14.5299V13.6966M10 4.11328V13.2799M10 13.2799L12.9167 10.3633M10 13.2799L7.08337 10.3633"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
            </svg>
        </>
    );
};

export default ExportSvg;
