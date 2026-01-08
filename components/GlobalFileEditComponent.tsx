'use client';

import React, { useEffect, useState } from 'react';

export default function GlobalFileEditComponent({ setBackgroundImage, fetchedFiles, setFetchedFiles, files, setFiles }) {
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!event.target.files) return;

        const newFiles = Array.from(event.target.files);
        setFiles((prevState) => ({
            ...prevState,
            newFile: [...prevState.newFile, ...newFiles],
        }));
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        const droppedFiles = event.dataTransfer.files;
        const newFiles = Array.from(droppedFiles);
        setFiles((prevState) => ({
            ...prevState,
            newFile: [...prevState.newFile, ...newFiles],
        }));
    };

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
    };

    const removeFileFromNewFiles = (fileToRemove: File, key: number) => {
        console.log(fileToRemove);
        setFiles((prevState) => {
            const updatedNewFiles = prevState.newFile.filter((file, index) => index !== key);

            return {
                newFile: updatedNewFiles,
                deletedFile: [...prevState.deletedFile],
            };
        });
    };

    const removeFileFromFetchedFiles = (fileToRemove: File, key: number) => {
        const updatedFetchedFiles = fetchedFiles.filter((file, index) => index !== key);
        const updatedDeletedFiles = [...files.deletedFile, fileToRemove];

        setFiles((prevState) => ({
            newFile: [...prevState.newFile],
            deletedFile: updatedDeletedFiles,
        }));

        setFetchedFiles(updatedFetchedFiles);
    };

    return (
        <div className="w-full" onDrop={handleDrop} onDragOver={handleDragOver}>
            <input id="fileUpload" type="file" className="hidden" multiple onChange={handleFileChange} />

            <div className="flex w-full items-center justify-between rounded-[6px]  border dark:border-dark">
                <div className="flex items-center gap-2 rounded-r-none">
                    <button type="button" className="btn btn-primary gap-2 whitespace-nowrap rounded-r-none text-[14px] shadow-none" onClick={() => document.getElementById('fileUpload')?.click()}>
                        <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M18.1193 11.8212C18.1193 11.4496 17.818 11.1483 17.4464 11.1483C17.0747 11.1483 16.7734 11.4496 16.7734 11.8212L16.7734 12.7712C16.7734 13.4474 16.7729 13.914 16.7433 14.2763C16.7144 14.6307 16.661 14.8256 16.5879 14.969C16.4247 15.2892 16.1644 15.5496 15.8441 15.7128C15.7007 15.7858 15.5059 15.8392 15.1515 15.8682C14.7892 15.8978 14.3225 15.8983 13.6464 15.8983L6.99635 15.8983C6.32019 15.8983 5.85353 15.8978 5.49126 15.8682C5.13683 15.8392 4.94197 15.7858 4.79862 15.7128C4.47836 15.5496 4.21797 15.2892 4.05479 14.969C3.98175 14.8256 3.92835 14.6307 3.89939 14.2763C3.86979 13.914 3.86927 13.4474 3.86927 12.7712L3.86927 11.8212C3.86927 11.4496 3.568 11.1483 3.19635 11.1483C2.82471 11.1483 2.52344 11.4496 2.52344 11.8212L2.52344 12.7712L2.52344 12.7996C2.52343 13.4406 2.52342 13.9624 2.55803 14.3859C2.59379 14.8236 2.66982 15.2153 2.85564 15.5799C3.14785 16.1535 3.61413 16.6197 4.18763 16.9119C4.55232 17.0978 4.94401 17.1738 5.38166 17.2095C5.80522 17.2442 6.32701 17.2441 6.96797 17.2441L6.99635 17.2441L13.6464 17.2441L13.6747 17.2441C14.3157 17.2441 14.8375 17.2442 15.261 17.2095C15.6987 17.1738 16.0904 17.0978 16.4551 16.9119C17.0286 16.6197 17.4949 16.1535 17.7871 15.5799C17.9729 15.2153 18.0489 14.8236 18.0847 14.3859C18.1193 13.9623 18.1193 13.4405 18.1193 12.7996L18.1193 12.7712L18.1193 11.8212ZM10.7972 3.42872C10.5344 3.16593 10.1083 3.16592 9.84554 3.42872L6.67888 6.59538C6.41609 6.85817 6.41609 7.28424 6.67888 7.54703C6.94167 7.80982 7.36774 7.80982 7.63053 7.54703L9.64845 5.5291L9.64845 11.8212C9.64845 12.1928 9.94973 12.4941 10.3214 12.4941C10.693 12.4941 10.9943 12.1928 10.9943 11.8212L10.9943 5.5291L13.0122 7.54703C13.275 7.80982 13.7011 7.80982 13.9639 7.54703C14.2266 7.28424 14.2266 6.85817 13.9639 6.59538L10.7972 3.42872Z"
                                fill="white"
                                fillRule="evenodd"
                            />
                        </svg>
                        Choose Files
                    </button>
                    <p className="text-[12px] text-gray-500">Or drag & drop here</p>
                </div>

                {(fetchedFiles.length || files?.newFile?.length) > 0 && (
                    <div className="flex items-center space-x-2 overflow-x-auto">
                        {fetchedFiles.map((file, index) => {
                            return (
                                <div key={file?.id} className="relative h-[35px] w-[35px] flex-shrink-0 overflow-hidden rounded border">
                                    <img src={file?.url || ''} alt="Preview" className="h-full w-full object-cover" />
                                    <button type="button" className="absolute -right-1 -top-1 rounded-full bg-white px-1 text-xs" onClick={() => removeFileFromFetchedFiles(file, index)}>
                                        x
                                    </button>
                                </div>
                            );
                        })}

                        {files?.newFile?.length > 0 &&
                            files?.newFile?.map((Addedfile, keyIndex) => {
                                return (
                                    <div key={Addedfile.name + Addedfile.size} className="relative h-[35px] w-[35px] flex-shrink-0 overflow-hidden rounded border">
                                        <img src={URL.createObjectURL(Addedfile)} alt="Preview" className="h-full w-full object-cover" />
                                        <button type="button" className="absolute -right-1 -top-1 rounded-full bg-white px-1 text-xs" onClick={() => removeFileFromNewFiles(Addedfile, keyIndex)}>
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
