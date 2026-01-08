import React from 'react';

const PdfSvg = ({ className }) => {
    return (
        <>
            <svg height="19" width="18" fill="none" className={className} viewBox="0 0 18 19" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M3 3.12549C3 2.71128 3.33579 2.37549 3.75 2.37549H10.5H10.9393C11.1382 2.37549 11.329 2.45451 11.4697 2.59516L14.7803 5.90582C14.9209 6.04647 15 6.23724 15 6.43615V15.1255C15 15.5397 14.6642 15.8755 14.25 15.8755H3.75C3.33579 15.8755 3 15.5397 3 15.1255V3.12549Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                />
                <path d="M15 6.12549H11.25V2.37549" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path
                    d="M8.625 9.87549H8.25V12.8755H8.625C9.45345 12.8755 10.125 12.2039 10.125 11.3755C10.125 10.547 9.45345 9.87549 8.625 9.87549Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M11.625 12.8755V9.87549H13.125" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 11.3755H12.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path
                    d="M5.25 12.8755V11.7505M5.25 11.7505V9.87549H5.8125C6.33027 9.87549 6.75 10.2952 6.75 10.813C6.75 11.3308 6.33027 11.7505 5.8125 11.7505H5.25Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default PdfSvg;
