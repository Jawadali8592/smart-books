'use client';

import { uploadd } from '@/books-utilities/components/global/SVGS/AllSvgs';
import React, { useEffect, useState } from 'react';
import IconX from '../icon/icon-x';
import IconXCircle from '../icon/icon-x-circle';

export default function GlobalFileUploaderlg({ setBackgroundImage, fetchedFiles, setFetchedFiles, files, setFiles }) {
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
        // console.log(fileToRemove)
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
        <div className="flex w-full justify-center" onDrop={handleDrop} onDragOver={handleDragOver}>
            <input id="fileUpload" type="file" className="hidden" multiple onChange={handleFileChange} />

            <div className="flex w-fit items-center justify-between rounded-[6px] ">
                <div className="flex items-center gap-2">
                    <div onClick={() => document.getElementById('fileUpload')?.click()} className="flex cursor-pointer flex-col items-center justify-center">
                        <div className="bg-blue-500 rounded-lg p-4 "> <div className='mb-4'>{uploadd}</div> <p className='text-center'>  Upload Receipt(s)</p></div>
                    </div>
                </div>

                {(fetchedFiles.length || files?.newFile?.length) > 0 && (
                    <div className="flex items-center space-x-2 overflow-x-auto">
                        {fetchedFiles.map((file, index) => {
                            return (
                                <div key={file?.id} className="relative h-[50%] w-[50%] flex-shrink-0 overflow-hidden rounded border">
                                    <img src={file?.url || ''} alt="Preview" className="h-full w-full object-cover" />
                                    <button type="button" className="absolute -right-1 -top-1 rounded-full bg-white px-1  z-10" onClick={() => removeFileFromFetchedFiles(file, index)}>
                                        <IconXCircle className='w-10 h-10 text-danger'/>
                                    </button>
                                </div>
                            );
                        })}

                        {files?.newFile?.length > 0 &&
                            files?.newFile?.map((Addedfile, keyIndex) => {
                                return (
                                    <div key={Addedfile.name + Addedfile.size} className="relative h-[50%] w-[50%] flex-shrink-0 overflow-hidden rounded border">
                                        <img src={URL.createObjectURL(Addedfile)} alt="Preview" className="h-full w-full object-cover" />
                                        <button type="button" className="absolute -right-1 -top-1 rounded-full bg-white px-1  z-10" onClick={() => removeFileFromNewFiles(Addedfile, keyIndex)}>
                                        <IconXCircle className='w-10 h-10 text-danger'/>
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
