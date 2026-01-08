'use client';
import React, { useState } from 'react';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
export default function IconUploader() {
    const plus = (
        <svg height="31" width="31" fill="none" viewBox="0 0 31 31" xmlns="http://www.w3.org/2000/svg">
            <rect height="29" width="29" rx="2.5" stroke="#E0E6ED" x="0.850586" y="0.522583" />
            <path
                d="M14.3506 22.0226C14.3506 22.2878 14.4559 22.5422 14.6435 22.7297C14.831 22.9172 15.0854 23.0226 15.3506 23.0226C15.6158 23.0226 15.8702 22.9172 16.0577 22.7297C16.2452 22.5422 16.3506 22.2878 16.3506 22.0226V16.0226H22.3506C22.6158 16.0226 22.8702 15.9172 23.0577 15.7297C23.2452 15.5422 23.3506 15.2878 23.3506 15.0226C23.3506 14.7574 23.2452 14.503 23.0577 14.3155C22.8702 14.1279 22.6158 14.0226 22.3506 14.0226H16.3506V8.02258C16.3506 7.75737 16.2452 7.50301 16.0577 7.31548C15.8702 7.12794 15.6158 7.02258 15.3506 7.02258C15.0854 7.02258 14.831 7.12794 14.6435 7.31548C14.4559 7.50301 14.3506 7.75737 14.3506 8.02258V14.0226H8.35059C8.08537 14.0226 7.83102 14.1279 7.64348 14.3155C7.45594 14.503 7.35059 14.7574 7.35059 15.0226C7.35059 15.2878 7.45594 15.5422 7.64348 15.7297C7.83102 15.9172 8.08537 16.0226 8.35059 16.0226H14.3506V22.0226Z"
                fill="#888EA8"
                fillRule="evenodd"
            />
        </svg>
    );

    const info = (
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
                fill-rule="evenodd"
                clipRule="evenodd"
                d="M7.66219 1.68924C4.44053 1.68924 1.82886 4.30091 1.82886 7.52257C1.82886 10.7442 4.44053 13.3559 7.66219 13.3559C10.8838 13.3559 13.4955 10.7442 13.4955 7.52257C13.4955 4.30091 10.8838 1.68924 7.66219 1.68924ZM2.99552 7.52257C2.99552 4.94524 5.08486 2.85591 7.66219 2.85591C10.2395 2.85591 12.3289 4.94524 12.3289 7.52257C12.3289 10.0999 10.2395 12.1892 7.66219 12.1892C5.08486 12.1892 2.99552 10.0999 2.99552 7.52257Z"
                fill="#888EA8"
            />
        </svg>
    );

    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(URL.createObjectURL(file)); // Create a URL for the uploaded file
        }
    };

    const handleRemove = () => {
        setSelectedFile(null); // Reset to default state
    };

    return (
        <div className="mt-3 flex items-center justify-between gap-3 ">
            <div className="flex items-center gap-1">
                <span className="text-[14px] font-semibold dark:text-dark-light">Icon</span>

                <Tippy content="A smaller representation of your logo (like a favicon). It must be square and at least 128px by 128px with a max size of 512KB. The supported MIME types are JPG and PNG.">
                    <button type="button" className="">
                        {info}
                    </button>
                </Tippy>
            </div>
            <div className="relative h-12 w-12">
                {selectedFile ? (
                    <div className="relative h-12 w-12 rounded-[6px] border p-1">
                        <img src={selectedFile} alt="Uploaded Icon" className="h-full w-full rounded object-cover" />
                        <button onClick={handleRemove} className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                            ×
                        </button>
                    </div>
                ) : (
                    <label htmlFor="file-upload" className="mt-3 cursor-pointer">
                        <div className="">{plus}</div>
                        <input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                    </label>
                )}
            </div>
        </div>
    );
}
