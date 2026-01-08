'use client';

import React, { useState } from 'react';

export default function GlobalFileUploadComponent({ setBackgroundImage, files, setFiles }) {
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!event.target.files) return;

        const newFiles = Array.from(event.target.files);

        setFiles((prevState) => ({
            ...prevState,
            newFile: [...prevState.newFile, ...newFiles],
        }));

        const firstImageFile = newFiles.find((f) => f.type.startsWith('image/'));
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        const droppedFiles = event.dataTransfer.files;
        const newFiles = Array.from(droppedFiles);

        setFiles((prevState) => ({
            ...prevState,
            newFile: [...prevState.newFile, ...newFiles],
        }));

        const firstImageFile = newFiles.find((f) => f.type.startsWith('image/'));
    };

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
    };

    const removeFile = (fileToRemove: File, key: number) => {
        setFiles((prevState) => {
            const updatedNewFiles = prevState.newFile.filter((file, index) => index !== key);
            const updatedDeletedFiles = [...prevState.deletedFile, fileToRemove];

            return {
                newFile: updatedNewFiles,
                deletedFile: [],
            };
        });

        if (fileToRemove.type.startsWith('image/')) {
            const nextImageFile = files.newFile.find((f) => f.type.startsWith('image/'));
        }
    };

    return (
        <div className="w-full" onDrop={handleDrop} onDragOver={handleDragOver}>
            <input id="fileUpload" type="file" className="hidden" multiple onChange={handleFileChange} />

            <div className="flex w-full items-center justify-between rounded-[6px] dark:border-dark border">
                <div className="flex items-center gap-2">
                    <button type="button" className="btn btn-primary gap-2 whitespace-nowrap shadow-none" onClick={() => document.getElementById('fileUpload')?.click()}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path
                                fill-rule="evenodd"
                                clipRule="evenodd"
                                d="M17.8517 11.9653C17.8517 11.5936 17.5504 11.2923 17.1788 11.2923C16.8071 11.2923 16.5059 11.5936 16.5059 11.9653L16.5059 12.9153C16.5059 13.5914 16.5053 14.0581 16.4757 14.4204C16.4468 14.7748 16.3934 14.9696 16.3203 15.113C16.1572 15.4333 15.8968 15.6936 15.5765 15.8568C15.4332 15.9299 15.2383 15.9833 14.8839 16.0122C14.5216 16.0418 14.0549 16.0423 13.3788 16.0423L6.72878 16.0423C6.05261 16.0423 5.58596 16.0418 5.22368 16.0122C4.86926 15.9833 4.67439 15.9299 4.53105 15.8568C4.21078 15.6936 3.95039 15.4333 3.78721 15.113C3.71417 14.9696 3.66077 14.7748 3.63182 14.4204C3.60222 14.0581 3.60169 13.5914 3.60169 12.9153L3.60169 11.9653C3.60169 11.5936 3.30042 11.2923 2.92878 11.2923C2.55713 11.2923 2.25586 11.5936 2.25586 11.9653L2.25586 12.9153L2.25586 12.9437C2.25585 13.5846 2.25585 14.1064 2.29045 14.53C2.32621 14.9676 2.40224 15.3593 2.58806 15.724C2.88028 16.2975 3.34655 16.7638 3.92005 17.056C4.28474 17.2418 4.67643 17.3178 5.11408 17.3536C5.53764 17.3882 6.05943 17.3882 6.70039 17.3882L6.72878 17.3882L13.3788 17.3882L13.4072 17.3882C14.0481 17.3882 14.5699 17.3882 14.9935 17.3536C15.4311 17.3178 15.8228 17.2418 16.1875 17.056C16.761 16.7638 17.2273 16.2975 17.5195 15.724C17.7053 15.3593 17.7813 14.9676 17.8171 14.53C17.8517 14.1064 17.8517 13.5846 17.8517 12.9436L17.8517 12.9153L17.8517 11.9653ZM10.5296 3.57276C10.2668 3.30997 9.84076 3.30997 9.57797 3.57276L6.4113 6.73942C6.14851 7.00222 6.14851 7.42828 6.4113 7.69107C6.67409 7.95386 7.10016 7.95386 7.36295 7.69107L9.38087 5.67315L9.38087 11.9652C9.38087 12.3369 9.68215 12.6382 10.0538 12.6382C10.4254 12.6382 10.7267 12.3369 10.7267 11.9652L10.7267 5.67315L12.7446 7.69107C13.0074 7.95386 13.4335 7.95386 13.6963 7.69107C13.9591 7.42828 13.9591 7.00221 13.6963 6.73942L10.5296 3.57276Z"
                                fill="white"
                            />
                        </svg>
                        Choose Files
                    </button>
                    <p className="text-[12px] text-gray-500">Or drag & drop here</p>
                </div>

                {files?.newFile?.length > 0 && (
                    <div className="flex items-center space-x-2 overflow-x-auto">
                        {files.newFile.map((file, index) => {
                            if (!file.type.startsWith('image/')) return null;

                            return (
                                <div
                                    key={file.name + file.size} // or a unique ID
                                    className="relative h-[35px] w-[35px] flex-shrink-0 overflow-hidden rounded border"
                                >
                                    <img src={URL.createObjectURL(file)} alt="Preview" className="h-full w-full object-cover" />
                                    <button type="button" className="absolute -right-1 -top-1 rounded-full bg-white px-1 text-xs" onClick={() => removeFile(file, index)}>
                                        x
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
