'use client';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { send_files } from '@/books-utilities/utils/paths/Backend_paths';
import { UploadSvg } from '@/components/GlobalSvg';
import PopUp from '@/components/PopUp';
import useContactModule from '@/store/module-hooks/ContactAccess';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react';
import { ChromePicker } from 'react-color';
import { toast } from 'sonner';

export default function UploadFile({ setBackgroundImage, customer_id }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [files, setFiles] = useState([]);
    var isEdit = useContactModule('edit_customer');

    const [showColorPicker, setShowColorPicker] = useState(false);
    const [backgroundColor, setBackgroundColor] = useState('#3B82F6');

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => {
        setIsModalOpen(false);
    };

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
        if (updatedFiles[0]?.type.startsWith('image/')) {
            const imageUrl = URL.createObjectURL(updatedFiles[0]);
            setBackgroundImage(imageUrl);
        }
    };

    const handleDragOver = (event) => {
        event.preventDefault();
    };

    const removeFile = (fileToRemove) => {
        setFiles(files.filter((file) => file !== fileToRemove));
    };

    const handleColorChange = (color) => {
        setBackgroundColor(color.hex);
    };

    const uploadFiles = async (formData) => {
        try {
            const fullUrl = `${process.env.BACKEND_URL}${send_files}${customer_id}`;
            const response = await axios.post(fullUrl, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (response?.data?.success && response?.data?.message) {
                toast.success(response?.data?.message);
                setIsModalOpen(false);
                setFiles([]);
                await revalidate();
            }
        } catch (error) {
            if (error?.response?.data?.msg) {
                toast.error(error?.response?.data?.msg);
            }
        }
    };

    const mutation = useMutation({
        mutationFn: uploadFiles,
        onSuccess: async (data) => {
            console.log('Files successfully uploaded:', data);
        },
        onError: (error) => {
            console.error('Error uploading files:', error);
        },
    });

    const onSubmit = () => {
        if (!files || files.length === 0) {
            return toast.error('Please add files in the bucket!');
        }

        const formData = new FormData();
        files.forEach((file) => {
            formData.append('attachments', file);
        });

        mutation.mutate(formData);
    };

    return (
        <div className="mx-auto w-fit rounded-l-[6px]" onDrop={handleDrop} onDragOver={handleDragOver}>
            <div className="flex w-fit items-center">
                {isEdit && (
                    <button type="button" onClick={openModal} className="btn btn-primary flex items-center gap-2 ">
                        {
                            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                                <path
                                    d="M4.22021 14.0535V14.8835C4.22021 15.5465 4.48361 16.1824 4.95245 16.6512C5.42129 17.1201 6.05717 17.3835 6.72021 17.3835H15.0535C15.7166 17.3835 16.3525 17.1201 16.8213 16.6512C17.2902 16.1824 17.5535 15.5465 17.5535 14.8835V14.0501M10.8869 13.6335V4.4668M10.8869 4.4668L13.8035 7.38346M10.8869 4.4668L7.97021 7.38346"
                                    stroke="white"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        }
                        Upload
                    </button>
                )}
            </div>

            <PopUp modal={isModalOpen} setModal={setIsModalOpen} maxWidth="max-w-[600px]">
                <div className="  flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
                    <div className="relative z-40  w-full max-w-[600px]  bg-white dark:bg-black px-6 py-3  shadow-lg ">
                        <div className="mt-3  flex items-center gap-[10px]">
                            <div>x</div>
                            <div>
                                <h3 className="text-[14px] text-[#0E1726]">Attach File(s)</h3>
                            </div>
                        </div>
                        <div onDrop={handleDrop} onDragOver={handleDragOver}>
                            <input id="fileUpload" type="file" className="hidden" multiple onChange={handleFileChange} />
                            <div className="mt-[15px] flex items-center justify-between gap-[30px] rounded-[6px] border border-gray-400 border-opacity-[0.5]">
                                <label htmlFor="fileUpload" className="mx-[6px] mt-[6px] block w-fit cursor-pointer rounded-l-[6px]  text-[14]">
                                    <div className="p-3 text-[14px] text-white">{UploadSvg}</div>
                                </label>

                                {files?.length < 1 && <p className="text-gray-500">Or drag & drop here</p>}

                                <div className="flex space-x-2 px-4">
                                    {files.map((file, index) => (
                                        <div key={index} className="relative h-[45px] w-[45px] overflow-hidden rounded border">
                                            {file.type.startsWith('image/') ? (
                                                <img src={URL.createObjectURL(file)} alt={file.name} className="h-full w-full object-cover" />
                                            ) : (
                                                <div className="flex h-full items-center justify-center bg-gray-200">
                                                    <span className="text-sm">{file.type.split('/')[1].toUpperCase()}</span>
                                                </div>
                                            )}
                                            <button type="button" className="absolute right-0 top-0" onClick={() => removeFile(file)}>
                                                x
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <p className="mt-1 text-[13px] text-[#837E86]">Maximum size: 20MB</p>

                        <div className="mt-4">
                            <button type="button" onClick={() => setShowColorPicker(!showColorPicker)} className="bg-blue-500 rounded px-4 py-2 text-white">
                                {showColorPicker ? 'Hide Color Picker' : 'Show Color Picker'}
                            </button>
                            {showColorPicker && (
                                <div className="mt-4">
                                    <ChromePicker color={backgroundColor} onChangeComplete={handleColorChange} />
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-end gap-4 ">
                            <button
                                className="btn btn-outline-danger flex items-center"
                                onClick={() => {
                                    setIsModalOpen(false);
                                    setFiles([]);
                                }}
                            >
                                Cancel
                            </button>
                            <button className="btn btn-primary flex items-center" onClick={onSubmit}>
                                {mutation.isPending && (
                                    <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-l-transparent align-middle ltr:mr-4 rtl:ml-4"></span>
                                )}
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </PopUp>
        </div>
    );
}
