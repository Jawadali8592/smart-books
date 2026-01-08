"use client"
import React, { useState } from 'react';

export default function Locationsection4() {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [files, setFiles] = useState([]);

    const handleFileChange = (event) => {
        const selectedFiles = event.target.files;
        if (selectedFiles) {
            const updatedFiles = [...files, ...Array.from(selectedFiles)];
            setFiles(updatedFiles);
        }
    };

    const handleDrop = (event) => {
        event.preventDefault();
        const droppedFiles = event.dataTransfer.files;
        const updatedFiles = [...files, ...Array.from(droppedFiles)];
        setFiles(updatedFiles);
    };

    const handleDragOver = (event) => {
        event.preventDefault();
    };

    
    const removeFile = (fileToRemove) => {
        setFiles(files.filter((file) => file !== fileToRemove));
    };

  
    return (
        <div className="max-w-[650px] text-[14px]">
            <h2 className="">Enable Signature on TimeClock</h2>

            <textarea className="form-input mt-2 h-[250px]"></textarea>
            <h2 className="text-end text-[#888EA8]">zero of 1500 Characters</h2>

            <h2 className="">Notes</h2>

            <textarea className="form-input mt-2 h-[250px]"></textarea>

            <div className=" " onDrop={handleDrop} onDragOver={handleDragOver}>
                <input id="fileUpload" type="file" className="hidden" multiple onChange={handleFileChange} />
                <div className="mt-[15px] flex items-center justify-between pr-3 gap-[30px] rounded-[6px] border border-gray-400 border-opacity-[0.5]">
            <div className='flex gap-4 items-center'>
            <label htmlFor="fileUpload" className="mx-[6px] mt-[6px] cursor-pointer rounded-l-[6px] bg-[#4361EE] text-[14]">
                        <div className="p-3 text-[14px] text-white">Choose Files</div>
                    </label>

                    <p className="text-gray-500">Or drag & drop here</p>
            </div>

                    <div className="flex space-x-2">
                        {files.map((file, index) => (
                            <div key={index} className="relative  h-[45px] w-[45px] overflow-hidden rounded ">
                                {file.type.startsWith('image/') ? (
                                    <img src={URL.createObjectURL(file)} alt={file.name} className="h-full w-full object-cover" />
                                ) : (
                                    <div className="flex h-full items-center justify-center bg-gray-200">
                                        <span className="text-sm">{file.type.split('/')[1].toUpperCase()}</span>
                                    </div>
                                )}
                                <button type='button' className="absolute right-0 top-0" onClick={() => removeFile(file)}>
                                    ❌ {/* Replace closesvg with an appropriate icon or symbol */}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>





            </div>
        </div>
    );
}
