import React, { useState } from 'react';
import { redclose } from './SVG';
import { motion } from 'framer-motion';
export default function CLOCK({ isOpen, closeModal3 }) {
    const [dateRange, setDateRange] = useState('Weekly');
    const [startDate, setStartDate] = useState('');
    const [startHour, setStartHour] = useState('15');
    const [startMinute, setStartMinute] = useState('30');
    const [emailRecipient, setEmailRecipient] = useState('Rajoka');
    const [additionalRecipients, setAdditionalRecipients] = useState('');
    const [attachmentFormat, setAttachmentFormat] = useState('PDF');

    const dateRangeOptions = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
    const hoursOptions = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
    const minutesOptions = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
    const emailOptions = ['Rajoka', 'Another Email', 'Team Email'];

    if (!isOpen) return null;
    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
    };
    return (




        
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-3">
           
           <motion.div
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={modalVariants}
        transition={{ duration: 0.4 }}
        className="h-full w-full max-w-[1100px] overflow-y-auto rounded-lg bg-white shadow-lg"
    >

           
           
            <div className=" ">
                <div className="flex justify-between p-6">
                    <div className="md:text-[24px] text-[18px] font-medium">Schedule Report</div>
                    <button onClick={closeModal3}>{redclose}</button>
                </div>

                <div className="px-6 md:text-[24px] text-[18px] font-medium text-[#888EA8]">Report Name: Profit and Loss</div>
                <div className="mt-[25px] h-[1px] w-full bg-[#E0E6ED]"></div>

                <div className="space-y-6 p-6 px-20">
                    {/* Date Range Field */}
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#EC563C]">Date Range*</label>
                        <select className="w-full max-w-[290px] rounded-[6px] border border-gray-300 px-3 py-2 focus:outline-none" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                            {dateRangeOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        <p className="mt-3 text-xs text-gray-500">Report will be generated and sent on a {dateRange} basis.</p>
                    </div>

                    {/* Start Date & Time Fields */}
                    <div className="pt-[20px]">
                        <label className="mb-1 block text-sm font-semibold text-[#EC563C]">Start Date & Time*</label>
                        <div className="flex lg:flex-nowrap flex-wrap items-center gap-4">
                            {/* Start Date */}
                            <input
                                type="date"
                                className="w-full max-w-[290px] rounded-[6px] border border-gray-300 px-3 py-2 focus:outline-none"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                            />

                            {/* Start Hour */}
                            <select className="w-full max-w-[290px] rounded-[6px] border border-gray-300 px-3 py-2 focus:outline-none" value={startHour} onChange={(e) => setStartHour(e.target.value)}>
                                {hoursOptions.map((hour) => (
                                    <option key={hour} value={hour}>
                                        {hour}
                                    </option>
                                ))}
                            </select>
                            <label className="text-sm text-gray-500">Hours</label>

                            {/* Start Minute */}
                            <select
                                className="w-full max-w-[290px] rounded-[6px] border border-gray-300 px-3 py-2 focus:outline-none"
                                value={startMinute}
                                onChange={(e) => setStartMinute(e.target.value)}
                            >
                                {minutesOptions.map((minute) => (
                                    <option key={minute} value={minute}>
                                        {minute}
                                    </option>
                                ))}
                            </select>
                            <label className="text-sm text-gray-500">Minutes</label>
                        </div>
                    </div>

                    {/* Recipient Details Section */}
                    <div className="pt-[20px]">
                        <h3 className="text-lg font-medium">Recipient Details</h3>
                        <div className="mt-4">
                            <label className="block text-sm font-semibold text-[#EC563C]">Email Recipients*</label>
                            <select
                                className="w-full max-w-[290px] rounded-[6px] border border-gray-300 px-3 py-2 focus:outline-none"
                                value={emailRecipient}
                                onChange={(e) => setEmailRecipient(e.target.value)}
                            >
                                {emailOptions.map((email) => (
                                    <option key={email} value={email}>
                                        {email}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="mt-4">
                            <label className="block text-sm font-semibold">Additional Recipients</label>
                            <textarea
                                className="w-full max-w-[600px] rounded-[6px] border border-gray-300 px-3 py-2 focus:outline-none"
                                value={additionalRecipients}
                                onChange={(e) => setAdditionalRecipients(e.target.value)}
                                placeholder="Use comma (,) to separate more than one email address."
                            />
                            <p className="mt-2 text-[14px] font-medium text-gray-500">Use comma (,) to separate more than one email address.</p>
                        </div>

                        <div className="mt-6">
                            <label className="block text-sm font-semibold">Attach Report As</label>
                            <div className=" mt-[25px]">
                                <label className="flex items-center gap-4">
                                    <input type="radio" name="attachmentFormat" value="PDF" checked={attachmentFormat === 'PDF'} onChange={() => setAttachmentFormat('PDF')} />
                                    PDF
                                </label>
                                <label className="mt-4 flex items-center gap-4">
                                    <input type="radio" name="attachmentFormat" value="XLS" checked={attachmentFormat === 'XLS'} onChange={() => setAttachmentFormat('XLS')} />
                                    XLS (Microsoft Excel 1997-2004 Compatible)
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-[1px] w-full bg-[#E0E6ED]"></div>

                <div className="mt-[14px] flex gap-4 p-4 px-20">
                    <button type="submit" className="bg-blue-500 rounded-[6px] bg-primary px-3 py-2 text-white">
                        Run Report
                    </button>
                    <button type="button" onClick={closeModal3} className="rounded-[6px] bg-[#D25747] px-4 py-2 text-white">
                        Cancel
                    </button>
                </div>
            </div>
    </motion.div>

        </div>
    );
}
