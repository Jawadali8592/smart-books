'use client';
import PopUp from '@/components/PopUp';
import React, { useState } from 'react';
import { ReactSortable } from 'react-sortablejs';

export default function Locationsection5() {
    const [sitePositions, setSitePositions] = useState([]);
    const [isReordering, setIsReordering] = useState(false); // State to toggle reorder mode

    const addSitePosition = () => {
        setSitePositions([...sitePositions, { id: Date.now(), name: '', refNumber1: '', refNumber2: '' }]);
    };

    const handleChange = (index, field, value) => {
        const updatedPositions = sitePositions.map((position, i) => (i === index ? { ...position, [field]: value } : position));
        setSitePositions(updatedPositions);
    };

    const deleteSitePosition = (index) => {
        setSitePositions(sitePositions.filter((_, i) => i !== index));
    };

    const toggleReorderMode = () => {
        setIsReordering(!isReordering);
    };

    const [modal, setModal] = useState(false);

    return (
        <div className="overflow-x-auto">
            <div className="min-w-[800px]">
                <div className="flex gap-4 ">
                    {!isReordering && (
                        <button onClick={() => setModal(true)} className="btn btn-primary w-fit">
                            Add from site position list
                        </button>
                    )}
                    <button className="btn btn-primary w-fit" onClick={toggleReorderMode}>
                        {isReordering ? 'Update Order' : 'Reorder'}
                    </button>
                </div>
                {!isReordering && (
                    <div className="mt-3 grid grid-cols-7 bg-[#E0E6ED] p-2 font-semibold dark:bg-dark dark:text-white">
                        <div className="col-span-2">Name</div>
                        <div className="col-span-2">Reference Number 1</div>
                        <div className="col-span-3">Reference Number 2</div>
                    </div>
                )}

                {isReordering && (
                    <div>
                        <div className="mt-5 border-t"></div>
                        <h2 className="mt-4">Drag and drop the tiles to specify how the site position will be displayed.</h2>
                    </div>
                )}

                {sitePositions.length === 0 ? (
                    <div className="p-4 text-center text-gray-500">No site positions found.</div>
                ) : isReordering ? (
                    <ReactSortable list={sitePositions} setList={setSitePositions} animation={200} ghostClass="bg-gray-200">
                        {sitePositions.map((position, index) => (
                            <div key={position.id} className="mt-2 grid cursor-grab grid-cols-7 gap-2  rounded border p-2">
                                <input
                                    type="text"
                                    value={position.name}
                                    placeholder="Name"
                                    className="form-input col-span-2 max-w-[300px] cursor-not-allowed rounded border bg-gray-100 p-1 dark:bg-dark"
                                    disabled
                                />
                                <input
                                    type="text"
                                    value={position.refNumber1}
                                    className="form-input col-span-2 max-w-[200px] cursor-not-allowed rounded border bg-gray-100 p-1 dark:bg-dark"
                                    disabled
                                />
                                <input
                                    type="text"
                                    value={position.refNumber2}
                                    className="form-input col-span-2 max-w-[200px] cursor-not-allowed rounded border bg-gray-100 p-1 dark:bg-dark"
                                    disabled
                                />
                                {!isReordering && (
                                    <button onClick={() => deleteSitePosition(index)} className="btn btn-outline-danger col-span-1 w-fit">
                                        Delete
                                    </button>
                                )}
                            </div>
                        ))}
                    </ReactSortable>
                ) : (
                    sitePositions.map((position, index) => (
                        <div key={position.id} className="mt-2 grid grid-cols-7 gap-2 rounded  bg-white p-2 shadow-sm dark:bg-dark">
                            <input type="text" value={position.name} onChange={(e) => handleChange(index, 'name', e.target.value)} className="form-input col-span-2 max-w-[300px] rounded border p-2" />
                            <input
                                type="text"
                                value={position.refNumber1}
                                onChange={(e) => handleChange(index, 'refNumber1', e.target.value)}
                                className="form-input col-span-2 max-w-[200px] rounded border p-2"
                            />
                            <input
                                type="text"
                                value={position.refNumber2}
                                onChange={(e) => handleChange(index, 'refNumber2', e.target.value)}
                                className="form-input col-span-2 max-w-[200px] rounded border p-2"
                            />

                            <button onClick={() => deleteSitePosition(index)} className="btn btn-outline-danger col-span-1 w-fit">
                                Delete
                            </button>
                        </div>
                    ))
                )}

                {!isReordering && (
                    <button onClick={addSitePosition} type="button" className="bg-blue-500 mt-4 flex gap-1 rounded border px-4 py-2 hover:border-primary hover:text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="true">
                            <path
                                d="M14.9998 10.8317H10.8332V14.9984C10.8332 15.2194 10.7454 15.4313 10.5891 15.5876C10.4328 15.7439 10.2209 15.8317 9.99984 15.8317C9.77882 15.8317 9.56686 15.7439 9.41058 15.5876C9.2543 15.4313 9.1665 15.2194 9.1665 14.9984V10.8317H4.99984C4.77882 10.8317 4.56686 10.7439 4.41058 10.5876C4.2543 10.4313 4.1665 10.2194 4.1665 9.99837C4.1665 9.77736 4.2543 9.5654 4.41058 9.40912C4.56686 9.25284 4.77882 9.16504 4.99984 9.16504H9.1665V4.99837C9.1665 4.77736 9.2543 4.5654 9.41058 4.40912C9.56686 4.25284 9.77882 4.16504 9.99984 4.16504C10.2209 4.16504 10.4328 4.25284 10.5891 4.40912C10.7454 4.5654 10.8332 4.77736 10.8332 4.99837V9.16504H14.9998C15.2209 9.16504 15.4328 9.25284 15.5891 9.40912C15.7454 9.5654 15.8332 9.77736 15.8332 9.99837C15.8332 10.2194 15.7454 10.4313 15.5891 10.5876C15.4328 10.7439 15.2209 10.8317 14.9998 10.8317Z"
                                fill="currentColor"
                            />
                        </svg>{' '}
                        New site position
                    </button>
                )}
            </div>

            <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[600px]">
                <div className="p-4">
                    <div className="flex gap-4">
                        <div className="btn btn-primary w-fit">Add selected site positions</div>

                        <div className="btn btn-outline-primary w-fit">Sort by Usage</div>
                        <div className="btn btn-outline-primary w-fit">Cancel</div>
                    </div>

                    <div className=" mt-8 max-w-[500px]">
                        <div className="flex items-center gap-4">
                            <div disabled className="w-full cursor-not-allowed rounded-[6px] border p-2">
                                CCTV
                            </div>

                            <div>
                                <label className="inline-flex">
                                    <input type="checkbox" className="form-checkbox" />
                                </label>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-4">
                            <div disabled className="w-full cursor-not-allowed rounded-[6px] border p-2">
                                Cleaner
                            </div>

                            <div>
                                <label className="inline-flex">
                                    <input type="checkbox" className="form-checkbox" />
                                </label>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-4">
                            <div disabled className="w-full cursor-not-allowed rounded-[6px] border p-2">
                                DS
                            </div>

                            <div>
                                <label className="inline-flex">
                                    <input type="checkbox" className="form-checkbox" />
                                </label>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-4">
                            <div disabled className="w-full cursor-not-allowed rounded-[6px] border p-2">
                                K9 Dog Holder
                            </div>

                            <div>
                                <label className="inline-flex">
                                    <input type="checkbox" className="form-checkbox" />
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </PopUp>
        </div>
    );
}
