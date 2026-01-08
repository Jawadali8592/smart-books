'use client';
import React, { useState } from 'react';
import { colorphoto, photo } from '@/books-utilities/components/global/SVGS/AllSvgs';

export default function Section5() {
    const [uploadedPhotos, setUploadedPhotos] = useState(Array(15).fill(null));

    const handleImageUpload = (index, file) => {
        const updatedPhotos = [...uploadedPhotos];
        updatedPhotos[index] = {
            file,
            preview: URL.createObjectURL(file),
        };
        setUploadedPhotos(updatedPhotos);
    };

    const handleImageRemove = (index) => {
        const updatedPhotos = [...uploadedPhotos];
        updatedPhotos[index] = null; // Reset the specific box
        setUploadedPhotos(updatedPhotos);
    };

    return (
        <div>
            <div className="mb-4 w-full rounded-[6px] border p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {photo}
                        <h2>Upload multiple photos</h2>
                    </div>
                    <div>
                        Accepted files: <span className="font-bold">JPG, PNG, GIF</span>. Maximum size: <span className="font-bold">2MB</span>.
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
                {uploadedPhotos.map((photoData, index) => (
                    <div key={index} className="relative flex h-[180px] items-center justify-center rounded-lg border">
                        <div className="absolute left-2 top-2 rounded-full border bg-white px-2 py-1 text-xs text-gray-500">{index + 1}</div>

                        {photoData ? (
                            <>
                                <img src={photoData.preview} alt={`Uploaded ${index + 1}`} className="h-full w-full rounded-lg object-contain" />
                                <button onClick={() => handleImageRemove(index)} className="absolute right-2 top-2 rounded-full bg-red-500 px-2 py-1 text-xs text-white">
                                    &times;
                                </button>
                            </>
                        ) : (
                            <>
                                <div className="text-blue-500 flex h-full w-full flex-col items-center  justify-end border">
                                    <div className="">{colorphoto}</div>
                                    <label
                                        htmlFor={`upload-${index}`}
                                        className="bg-blue-100 text-blue-500  mt-7 flex w-full cursor-pointer items-center justify-center rounded-md border bg-[#4361EE12] px-4 py-2 text-center text-sm text-primary"
                                    >
                                        {
                                            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                                                <path
                                                    d="M15.1401 10.7036H10.1401M10.1401 10.7036H5.14014M10.1401 10.7036V5.70361M10.1401 10.7036V15.7036"
                                                    stroke="#4361EE"
                                                    stroke-width="1.25"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        }
                                        <h2>Add</h2>
                                    </label>
                                </div>
                                <input
                                    id={`upload-${index}`}
                                    type="file"
                                    accept="image/jpeg,image/png,image/gif"
                                    className="hidden"
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                            handleImageUpload(index, e.target.files[0]);
                                        }
                                    }}
                                />
                            </>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-[50px] flex-wrap items-center md:flex md:flex-nowrap md:justify-between">
                <div className="flex flex-wrap gap-4 md:flex-nowrap">
                    <button className="btn btn-outline-danger gap-2 items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                            <path
                                d="M16.75 5.28691L16.2333 13.6411C16.1017 15.7752 16.0358 16.8427 15.5 17.6102C15.2355 17.9895 14.8949 18.3097 14.5 18.5502C13.7025 19.0369 12.6333 19.0369 10.495 19.0369C8.35333 19.0369 7.2825 19.0369 6.48333 18.5494C6.08824 18.3083 5.74768 17.9876 5.48333 17.6077C4.94833 16.8394 4.88333 15.7702 4.755 13.6327L4.25 5.28691M3 5.28691H18M13.88 5.28691L13.3108 4.11357C12.9333 3.33357 12.7442 2.94441 12.4183 2.70107C12.346 2.64717 12.2693 2.59923 12.1892 2.55774C11.8283 2.37024 11.395 2.37024 10.5292 2.37024C9.64083 2.37024 9.19667 2.37024 8.82917 2.56524C8.74793 2.60875 8.67044 2.65892 8.5975 2.71524C8.26833 2.96774 8.08417 3.37191 7.71583 4.17941L7.21083 5.28691"
                                stroke="currentColor"
                                stroke-width="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <h2>Delete Draft</h2>
                    </button>
                    <button className="btn bg-gray-100 px-6 shadow-none">Save Drafts</button>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 md:mt-0 md:flex-nowrap">
                    <button className="btn px-6 shadow-none ">Cancel</button>

                    <button className="btn btn-primary ">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                            <path d="M15 10.7036H10M10 10.7036H5M10 10.7036V5.70361M10 10.7036V15.7036" stroke="white" stroke-width="1.25" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Create Product
                    </button>
                </div>
            </div>
        </div>
    );
}
