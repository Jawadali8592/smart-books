'use client';

import current_company_hook from '@/books-utilities/context/current_company_states';
import React, { useState } from 'react';

export default function GlobalHearder() {
    const { current_company } = current_company_hook();
    console.log(current_company);
    // State to control the display of the copied message
    const [copiedMessage, setCopiedMessage] = useState('');

    const handleCopy = () => {
        if (current_company?.reg_no) {
            navigator.clipboard
                .writeText(current_company.reg_no)
                .then(() => {
                    // Show message when copied successfully
                    setCopiedMessage('Copied!');
                    // Hide the message after 2 seconds
                    setTimeout(() => {
                        setCopiedMessage('');
                    }, 2000);
                })
                .catch((error) => {
                    console.error('Failed to copy: ', error);
                });
        } else {
            console.log('No company number available to copy');
        }
    };

    return (
        <div className='h-[90px] w-full bg-white rounded-[6px] dark:bg-black p-5 pt-5 shadow-cardbox'>
            <h4 className="mb-2 text-[18px] dark:text-dark-light font-[600]">{current_company?.name || ''}</h4>
            <div className="flex items-center gap-1">
                <h2 className="text-[14px] font-[500] dark:text-dark-light">Organization ID</h2>

                <span className="bg-gray-100 dark:bg-dark p-1 text-[14px] font-semibold text-[#888EA8] dark:text-dark-light">{current_company?.reg_no}</span>

                {/* Copy SVG */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 19 19"
                    fill="none"
                    onClick={handleCopy} // Added onClick event handler for copying
                    style={{ cursor: 'pointer' }} // Optionally, add a pointer cursor to indicate it's clickable
                >
                    <path
                        d="M5.15527 9.03516C5.15527 6.91383 5.15527 5.85318 5.81428 5.19417C6.47329 4.53516 7.53395 4.53516 9.65527 4.53516H11.9053C14.0266 4.53516 15.0872 4.53516 15.7462 5.19417C16.4053 5.85318 16.4053 6.91383 16.4053 9.03516V12.7852C16.4053 14.9065 16.4053 15.9671 15.7462 16.6261C15.0872 17.2852 14.0266 17.2852 11.9053 17.2852H9.65527C7.53395 17.2852 6.47329 17.2852 5.81428 16.6261C5.15527 15.9671 5.15527 14.9065 5.15527 12.7852V9.03516Z"
                        stroke="#4361EE"
                    />
                    <path
                        opacity="0.5"
                        d="M5.15527 15.0352C3.91264 15.0352 2.90527 14.0278 2.90527 12.7852V8.28516C2.90527 5.45673 2.90527 4.04252 3.78395 3.16383C4.66264 2.28516 6.07684 2.28516 8.90527 2.28516H11.9053C13.1479 2.28516 14.1553 3.29252 14.1553 4.53516"
                        stroke="#4361EE"
                    />
                </svg>

                {/* Display "Copied!" message if applicable */}
                {copiedMessage && <span className="ml-2 text-sm text-green-500">{copiedMessage}</span>}
            </div>
        </div>
    );
}
