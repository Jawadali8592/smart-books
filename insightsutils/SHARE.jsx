import React, { useState } from 'react';
import { redclose } from './SVG';
import { motion } from 'framer-motion';
export default function SHARE({ isOpen, closeModal4 }) {
    if (!isOpen) return null;

    const [dateRange, setDateRange] = useState('Weekly');
    const [selectedUser, setSelectedUser] = useState('');
    const [permission, setPermission] = useState('');

    const dateRangeOptions = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
    const usersOptions = ['User 1', 'User 2', 'User 3'];
    const permissionOptions = ['View Only', 'Edit', 'Full Access'];

    const handleAddUser = () => {
        // Logic to add the user with selected permissions (You can modify this as needed)
        console.log(`Added ${selectedUser} with ${permission} permissions.`);
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <motion.div
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={modalVariants}
                transition={{ duration: 0.4 }}
                className="h-fit w-full max-w-[1300px] overflow-y-auto rounded-lg bg-white p-10 shadow-lg"
            >
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-[24px] font-semibold">Share Report</h2>
                    <button onClick={closeModal4} className="text-lg font-semibold text-red-500">
                        {redclose}
                    </button>{' '}
                    {/* Close button */}
                </div>
                <div className="h-[1px] w-full bg-[#E0E6ED]"></div>
                {/* Date Range Field */}
                <div className="mb-6 mt-[50px]">
                    <label className="mb-1 block text-sm font-semibold text-[#EC563C]">Date Range*</label>
                    <select className="w-full max-w-[290px] rounded-[6px] border border-gray-300 px-3 py-2 focus:outline-none" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                        {dateRangeOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                    <p className="mt-2 text-xs text-gray-500">Select the users and the level of permission you want them to have in accessing the report.</p>
                </div>

                {/* Users and Permissions Fields */}
                <div className="mb-6 flex flex-wrap items-center gap-6 lg:flex-nowrap">
                    {/* Users Dropdown */}
                    <div className="w-full max-w-[290px]">
                        <label className="mb-1 block text-sm font-semibold text-[#EC563C]">Users*</label>
                        <input
                            type="text"
                            className="w-full rounded-[6px] border border-gray-300 px-3 py-2 focus:outline-none"
                            placeholder="Click to select users"
                            value={selectedUser}
                            onChange={(e) => setSelectedUser(e.target.value)}
                        />
                        {/* In a real application, you may want to replace this with an actual user selection component */}
                    </div>

                    {/* Permissions Dropdown */}
                    <div className="w-full max-w-[290px]">
                        <label className="mb-1 block text-sm font-semibold text-[#EC563C]">Permissions*</label>
                        <select className="w-full rounded-[6px] border border-gray-300 px-3 py-2 focus:outline-none " value={permission} onChange={(e) => setPermission(e.target.value)}>
                            {permissionOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Add Users Button */}
                    <button className="bg-blue-500 mt-5 rounded bg-primary px-4 py-2 font-semibold text-white" onClick={handleAddUser}>
                        Add Users
                    </button>
                </div>

                <div className="mt-10 h-[1px] w-full bg-[#E0E6ED]"></div>

                {/* Cancel Button */}
                <div className="mt-6 ">
                    <button onClick={closeModal4} className="rounded bg-[#D25747] px-4 py-2 text-[14px] font-semibold text-white">
                        Cancel
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
