'use client';
import { delete_red_svg, upload_svg, share_image_file, Attachfile } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

// set_selected_file
// selected_file

export default function File_upload_input({ setFiles, files }) {
    const [files_to_show, setFiles_to_show] = useState([]);

    useEffect(() => {
        const fileMetadata = files?.map((file) => ({
            name: file.name,
            size: file.size,
            type: file.type,
            lastModified: file.lastModified,
            lastModifiedDate: file.lastModifiedDate,
            objecturl: URL.createObjectURL(file),
        }));
        setFiles_to_show(fileMetadata);
    }, [files]);



    const handleFileChange = (event) => {
        const newFiles = Array.from(event.target.files);

        setFiles((prevFiles) => [...prevFiles, ...newFiles]);
        // setFiles(event.target.files);
    };

    const handle_delete = (index) => {
        const copy_files = [...files];
        copy_files.splice(index, 1);
        setFiles(copy_files);
    };

    const handleDrop = (event) => {
        event.preventDefault();
        const newFiles = Array.from(event.dataTransfer.files);

        setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    };

    const handleDragOver = (event) => {
        event.preventDefault();
    };

    const handleDragLeave = (event) => {
        event.preventDefault();
    };

    return (
        <>
            <div className="mb-5 flex items-center gap-2">
                <span>{Attachfile}</span>
                <p className="text-sm text-slate-500">Attach File(s) to Invoice</p>
            </div>
            <div className={`flex w-full  justify-center  rounded-lg border dark:border-dark border-slate-200`} onDrop={handleDrop} onDragOver={handleDragOver} onDragLeave={handleDragLeave}>
                <input type="file" id="file-upload" className="hidden" onChange={handleFileChange} name="fileToUpload" multiple />
                <label htmlFor="file-upload" className="m-0 block w-full">
                    <div className="flex h-fit w-full cursor-pointer items-center gap-4">
                        <div className="flex items-start gap-4  rounded-lg bg-[#4361EE] px-4  py-3 text-white shadow-sm ">
                            <span>{upload_svg}</span>
                            <span>Choose Files</span>
                        </div>
                        <div className="text-md font-semibold text-light_grey">Or drag & drop here</div>
                    </div>
                </label>

                {files_to_show && (
                    <div>
                        {files_to_show?.map((file, index) => (
                            <div key={index} className="relative">
                                <div className="group mt-3 flex w-full min-w-[200px] items-center justify-around gap-4 text-sm text-green-500 transition-all  duration-300 hover:text-slate-500 ">
                                    <span className="block ">
                                        {file.name.toUpperCase().slice(0, 20)}
                                        {file.name.length > 20 && '...'}
                                    </span>
                                    <Link href={file.objecturl} target="_blank" className="cursor-pointer opacity-0 transition-all duration-500 group-hover:opacity-100">
                                        {share_image_file}
                                    </Link>
                                </div>
                                <span onClick={() => handle_delete(index)} className="absolute right-[-30%] top-1 cursor-pointer">
                                    {delete_red_svg}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
