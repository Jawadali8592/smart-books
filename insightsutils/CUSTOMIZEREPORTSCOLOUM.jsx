import React, { useState } from 'react';
import { arrow, info, minus, pluss, redclose, sett, yourSvgIcon } from './SVG'; // Replace 'yourSvgIcon' with the actual icon for "Total" and "Year to date"
import { motion } from 'framer-motion';
export default function CUSTOMIZEREPORTSCOLOUM({ isModalOpen, toggleModal }) {
    if (!isModalOpen) return null;

    const [availableColumns, setAvailableColumns] = useState([
        { id: 1, name: 'Account Description', category: 'Reports' },
        { id: 2, name: 'Year to date', category: 'Reports' },
    ]);

    const [selectedColumns, setSelectedColumns] = useState([
        { id: 3, name: 'Account', category: 'Reports' },
        { id: 4, name: 'Total', category: 'Reports' },
    ]);

    // Move item to selected columns
    const addToSelected = (item) => {
        setAvailableColumns(availableColumns.filter((col) => col.id !== item.id));
        setSelectedColumns([...selectedColumns, item]);
    };

    // Move item back to available columns
    const removeFromSelected = (item) => {
        setSelectedColumns(selectedColumns.filter((col) => col.id !== item.id));
        setAvailableColumns([...availableColumns, item]);
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center dark:text-dark-light justify-center bg-black bg-opacity-50 p-4">
            <motion.div
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={modalVariants}
                transition={{ duration: 0.4 }}
                className="h-fit w-full max-w-[1000px]    overflow-y-auto rounded-lg bg-white shadow-lg dark:bg-black "
            >
                <div className="flex items-center justify-between p-6 pr-10">
                    <h3 className="text-[24px] font-medium">Customize Report Columns</h3>

                    <div onClick={toggleModal} className="cursor-pointer">
                        {redclose}
                    </div>
                </div>

                <div className="h-[1px] w-full bg-[#E0E6ED]"></div>

                <div className="mx-auto max-w-[900px]">
                    <div className="mt-[50px] flex max-w-[810px] items-center justify-between">
                        <h3 className="mb-4 text-[24px] font-semibold">Available Columns</h3>

                        <h3 className="mb-4 text-[24px] font-semibold">Selected Columns</h3>
                    </div>

                    <div className="mt-4 flex justify-between space-x-8">
                        {/* Available Columns */}
                        <div className="h-[400px] w-full max-w-[500px] rounded-[6px] border p-4">
                            <input type="text" placeholder="Search" className="form-input" />
                            <ul className="space-y-2 p-4">
                                {availableColumns.map((column) => (
                                    <li key={column.id} className="flex max-w-[300px]  items-center justify-between  gap-4">
                                        <div className="mt-4 flex items-center gap-2">
                                            {' '}
                                            <span className="text-[18px] font-medium ">{column.name}</span>
                                            {column.name === 'Year to date' && <span>{info}</span>}
                                            <h1 className="text-[#888EA8]">(Reports)</h1>
                                        </div>
                                        <button onClick={() => addToSelected(column)} className=" mt-2">
                                            {pluss}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Arrow Button */}
                        <div className="flex items-center justify-center">
                            <button className="bg-blue-500 hover:bg-blue-600 rounded-full bg-primary p-3">{arrow}</button>
                        </div>

                        {/* Selected Columns */}
                        <div className="w-full max-w-[500px] rounded-[6px] border p-4 ">
                            <ul className="space-y-2">
                                {selectedColumns.map((column) => (
                                    <li key={column.id} className="flex max-w-[250px] items-center justify-between  gap-4">
                                        <div className="mt-4 flex  gap-2">
                                            {column.name === 'Total' && <span>{sett}</span>}
                                            <span className="text-[18px] font-medium ">{column.name}</span>
                                        </div>

                                        <button onClick={() => removeFromSelected(column)} className="mt-4">
                                            {minus}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-[30px] h-[1px] w-full bg-[#E0E6ED]"></div>

                <div className="mx-auto mt-[14px] flex w-full max-w-[1100px] gap-4  p-4">
                    <button type="submit" className="bg-blue-500 rounded-[6px] bg-primary px-3 py-2 text-white">
                        Run Report
                    </button>
                    <button type="button" onClick={toggleModal} className="rounded-[6px] bg-[#D25747] px-4 py-2 text-white">
                        Cancel
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
