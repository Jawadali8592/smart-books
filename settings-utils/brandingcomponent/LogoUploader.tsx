'use client';
import React, { useState } from 'react';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

// Move SVG icons into separate components for reusability
const PlusIcon = () => (
    <svg height="31" width="31" fill="none" viewBox="0 0 31 31" xmlns="http://www.w3.org/2000/svg">
        <rect height="29" width="29" rx="2.5" stroke="#E0E6ED" x="0.850586" y="0.522583" />
        <path
            d="M14.3506 22.0226C14.3506 22.2878 14.4559 22.5422 14.6435 22.7297C14.831 22.9172 15.0854 23.0226 15.3506 23.0226C15.6158 23.0226 15.8702 22.9172 16.0577 22.7297C16.2452 22.5422 16.3506 22.2878 16.3506 22.0226V16.0226H22.3506C22.6158 16.0226 22.8702 15.9172 23.0577 15.7297C23.2452 15.5422 23.3506 15.2878 23.3506 15.0226C23.3506 14.7574 23.2452 14.503 23.0577 14.3155C22.8702 14.1279 22.6158 14.0226 22.3506 14.0226H16.3506V8.02258C16.3506 7.75737 16.2452 7.50301 16.0577 7.31548C15.8702 7.12794 15.6158 7.02258 15.3506 7.02258C15.0854 7.02258 14.831 7.12794 14.6435 7.31548C14.4559 7.50301 14.3506 7.75737 14.3506 8.02258V14.0226H8.35059C8.08537 14.0226 7.83102 14.1279 7.64348 14.3155C7.45594 14.503 7.35059 14.7574 7.35059 15.0226C7.35059 15.2878 7.45594 15.5422 7.64348 15.7297C7.83102 15.9172 8.08537 16.0226 8.35059 16.0226H14.3506V22.0226Z"
            fill="#888EA8"
            fillRule="evenodd"
        />
    </svg>
);

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 15 15" fill="none">
        <path
            d="M7.66219 4.60593C7.98437 4.60593 8.24552 4.8671 8.24552 5.18926V8.10593C8.24552 8.4281 7.98437 8.68926 7.66219 8.68926C7.34002 8.68926 7.07886 8.4281 7.07886 8.10593V5.18926C7.07886 4.8671 7.34002 4.60593 7.66219 4.60593Z"
            fill="#888EA8"
        />
        <path
            d="M7.66219 10.4392C7.98437 10.4392 8.24552 10.1781 8.24552 9.85592C8.24552 9.53374 7.98437 9.27258 7.66219 9.27258C7.34002 9.27258 7.07886 9.53374 7.07886 9.85592C7.07886 10.1781 7.34002 10.4392 7.66219 10.4392Z"
            fill="#888EA8"
        />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7.66219 1.68924C4.44053 1.68924 1.82886 4.30091 1.82886 7.52257C1.82886 10.7442 4.44053 13.3559 7.66219 13.3559C10.8838 13.3559 13.4955 10.7442 13.4955 7.52257C13.4955 4.30091 10.8838 1.68924 7.66219 1.68924ZM2.99552 7.52257C2.99552 4.94524 5.08486 2.85591 7.66219 2.85591C10.2395 2.85591 12.3289 4.94524 12.3289 7.52257C12.3289 10.0999 10.2395 12.1892 7.66219 12.1892C5.08486 12.1892 2.99552 10.0999 2.99552 7.52257Z"
            fill="#888EA8"
        />
    </svg>
);

export default function LogoUploader({ setLogo, handleFileChange, logo, uploadedLogo = null, handleRemove }) {
    // const [selectedFile, setSelectedFile] = useState(null);

    return (
        <div>
            <div className={`mt-3 ${logo ? '' : 'flex items-start justify-between gap-3'} `}>
                <div className="flex items-center  gap-1">
                    <span className="text-[14px] font-semibold dark:text-dark-light">Logo</span>
                    <Tippy content="The full-sized version of your logo. It must be at least 128px by 128px with a max size of 512KB.">
                        <button type="button">
                            <InfoIcon />
                        </button>
                    </Tippy>
                </div>

                <div className="relative">
                    {logo || uploadedLogo ? (
                        <div className="relative  mb-4 mt-2 w-full rounded-[6px] border p-1">
                            <div className="h-[45px] max-w-[100px]">
                                <img src={logo?.objectUrl || uploadedLogo} alt="Uploaded Logo" className="h-full w-full rounded object-contain" />
                                <button onClick={handleRemove} className="absolute -right-2 -top-2  ">
                                    <svg height="19" width="18" fill="none" viewBox="0 0 18 19" xmlns="http://www.w3.org/2000/svg">
                                        <rect height="17.2154" width="17.2154" fill="white" rx="8.6077" x="0.379723" y="0.908044" />
                                        <rect height="17.2154" width="17.2154" rx="8.6077" stroke="#E0E6ED" strokeWidth="0.491869" x="0.379723" y="0.908044" />
                                        <path
                                            d="M5.2513 5.20527L8.98741 8.94148L12.7235 5.20527C12.8686 5.0602 13.0969 5.04904 13.2547 5.1718L13.2979 5.21052C13.4551 5.36768 13.4551 5.62249 13.2979 5.77965L9.56169 9.51576L13.2979 13.2519C13.443 13.3969 13.4541 13.6252 13.3314 13.7831L13.2926 13.8262C13.1355 13.9834 12.8807 13.9834 12.7235 13.8262L8.98741 10.09L5.2513 13.8262C5.10623 13.9713 4.87795 13.9825 4.72008 13.8597L4.67692 13.821C4.51976 13.6638 4.51976 13.409 4.67692 13.2519L8.41313 9.51576L4.67692 5.77965C4.53185 5.63458 4.52069 5.40631 4.64344 5.24843L4.68218 5.20527C4.83934 5.04811 5.09414 5.04811 5.2513 5.20527ZM4.96148 5.49509L8.98228 9.51576L4.96148 13.5364L4.96674 13.5417L8.98741 9.5209L13.0081 13.5417L13.0133 13.5364L8.99254 9.51576L13.0133 5.49509L13.0081 5.48984L8.98741 9.51062L4.96674 5.48984L4.96148 5.49509Z"
                                            fill="#EC563C"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ) : (
                        <label htmlFor="file-upload" className="  h-12 w-12 cursor-pointer">
                            <div>{<PlusIcon />}</div>
                            <input
                                id="file-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange} // Use handleChange here
                                className="hidden"
                            />
                        </label>
                    )}
                </div>
            </div>
        </div>
    );
}
