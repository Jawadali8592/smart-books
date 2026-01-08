'use client';
import { motion } from 'framer-motion';
import { redclose, addplus, del } from './SVG';
import React, { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';

export default function CUSTOMIZE({ isOpen, onClose }) {
    const { register, handleSubmit, control } = useForm({
        defaultValues: {
            criteria: [{ field: '', comparator: '', value: '' }], // Initialize criteria as an array
        },
    });

    const [dateRange, setDateRange] = useState('This Month');
    const [reportBasis, setReportBasis] = useState('Accrual');
    const [filterAccounts, setFilterAccounts] = useState('Accounts with Transactions');
    const [compareBasedOn, setCompareBasedOn] = useState('Period/Year');
    const [compareWith, setCompareWith] = useState('None');
    const { fields, append, remove } = useFieldArray({ control, name: 'criteria' });
    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    const onSubmit = (data) => {
        console.log('Submitted Form Data:', data);
    };

    const dateRangeOptions = ['Today', 'This Week', 'This Month', 'This Quarter', 'This Year'];
    const reportBasisOptions = ['Accrual', 'Cash'];
    const filterAccountsOptions = ['Accounts with Transactions', 'Accounts Without Zero Balance'];
    const compareBasedOnOptions = ['Period/Year', 'Custom Range'];
    const compareWithOptions = ['None', 'Previous Period', 'Previous Year'];
    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
    };
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-8">
           
           <motion.div
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={modalVariants}
        transition={{ duration: 0.4 }}
        className=" h-full w-full max-w-[1100px] overflow-y-auto rounded-lg bg-white shadow-lg"
    >

   
           
           
                <div className="flex justify-between p-4">
                    <h2 className="text-[24px] font-medium">Customize Report</h2>
                    <button onClick={onClose}>{redclose}</button>
                </div>
                <div className="mt-2 h-[1px] w-full bg-[#E0E6ED]"></div>

                <div className="flex p-4">
                    <div className="w-full max-w-[250px] shadow-md hidden md:block">
                        <div className="p-4 text-[14px] font-medium">
                            <div className="border p-3">General</div>
                            <div className="mt-3 border p-3">Show / Hide Columns</div>
                        </div>
                    </div>

                    <div className="w-full  p-6">
                        {/* Date Range */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">Date Range</label>
                            <div className="flex w-full max-w-[290px] items-center rounded border border-gray-300 px-3 py-2">
                                <select className="w-full bg-transparent focus:outline-none" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                                    {dateRangeOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Report Basis and Filter Accounts */}
                        <div className="mt-[34px] flex lg:flex-nowrap flex-wrap w-full gap-6">
                            <div className="w-full max-w-[290px]">
                                <label className="mb-1 block text-sm font-medium">Report Basis</label>
                                <select
                                    className="w-full rounded border border-gray-300 bg-transparent px-3 py-2 focus:outline-none"
                                    value={reportBasis}
                                    onChange={(e) => setReportBasis(e.target.value)}
                                >
                                    {reportBasisOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="w-full max-w-[290px]">
                                <label className="mb-1 block text-sm font-medium">Filter Accounts</label>
                                <select
                                    className="w-full rounded border border-gray-300 bg-transparent px-3 py-2 focus:outline-none"
                                    value={filterAccounts}
                                    onChange={(e) => setFilterAccounts(e.target.value)}
                                >
                                    {filterAccountsOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="mt-8 h-[1px] w-full bg-[#E0E6ED]"></div>

                        {/* Compare Section */}
                        <div className="mt-[24px]">
                            <h3 className="mb-2 text-sm font-medium text-gray-500">Compare</h3>
                            <div className="mb-4">
                                <label className="mb-1 block text-sm font-medium">Compare Based on Period/Year</label>
                                <select
                                    className="w-full max-w-[290px] rounded border border-gray-300 bg-transparent px-3 py-2 focus:outline-none"
                                    value={compareBasedOn}
                                    onChange={(e) => setCompareBasedOn(e.target.value)}
                                >
                                    {compareBasedOnOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-4">
                                <label className="mb-1 block text-sm font-medium">Compare With</label>
                                <select
                                    className="w-full max-w-[290px] rounded border border-gray-300 bg-transparent px-3 py-2 focus:outline-none"
                                    value={compareWith}
                                    onChange={(e) => setCompareWith(e.target.value)}
                                >
                                    {compareWithOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mt-8 h-[1px] w-full bg-[#E0E6ED]"></div>

                            <h2 className="mt-[30px] text-[14px] font-medium">Advanced Filters</h2>

                            <p className="text-[14px] font-medium text-[#888EA8]">Use advanced filters to filter the report based on the fields of Projects.</p>

                            <button onClick={toggleModal} className="mt-5 flex items-center gap-2 whitespace-nowrap rounded-[6px]  ">
                                {addplus}
                                <h3>More filters</h3>
                            </button>

                            {isModalOpen && (
                                <div className="mt-4 w-full max-w-[1200px] p-6">
                                    {/* <h3 className="mb-4 text-[14px] font-medium text-[#EC563C]">Date Range*</h3> */}
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {fields.map((field, index) => (
                                            <div key={field.id} className="mb-2 flex items-center gap-[14px]">
                                                <span className="bg-[#F7F7F7] p-2">{index + 1}</span>
                                                <select {...register(`criteria.${index}.field`)} className="w-full max-w-[280px] rounded-[6px] border p-2">
                                                    <option value="">Select a field</option>
                                                    <option value="date">Date</option>
                                                    <option value="amount">Amount</option>
                                                </select>
                                                <select {...register(`criteria.${index}.comparator`)} className="w-full max-w-[280px] rounded-[6px] border p-2">
                                                    <option value="">Select a comparator</option>
                                                    <option value="equals">Equals</option>
                                                    <option value="greater_than">Greater Than</option>
                                                    <option value="less_than">Less Than</option>
                                                </select>
                                                <input {...register(`criteria.${index}.value`)} placeholder="Enter value" className="w-full max-w-[280px] rounded-[6px] border p-2" />
                                                <button type="button" onClick={() => remove(index)} className="text-red-500">
                                                    {del}
                                                </button>
                                            </div>
                                        ))}
                                        <button type="button" onClick={() => append({ field: '', comparator: '', value: '' })} className="text-blue-500 mt-2 flex items-center p-3">
                                            {addplus} Add More
                                        </button>
                                        {/* <div className="mt-3 h-[1px] w-full bg-[#E0E6ED]"></div> */}
                                    </form>
                                </div>
                            )}
                        </div>

                        <div className="mt-[14px] flex gap-4 p-4">
                            <button type="submit" className="bg-blue-500 rounded-[6px] bg-primary px-3 py-2 text-white">
                                Run Report
                            </button>
                            <button type="button" onClick={toggleModal} className="rounded-[6px] bg-[#D25747] px-4 py-2 text-white">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
                </motion.div>
        </div>
    );
}
