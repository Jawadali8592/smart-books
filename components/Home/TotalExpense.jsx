"use client";
import React, { useEffect, useState } from 'react';
import { Calender, ExpensePageIcon } from '../../books-utilities/components/global/SVGS/AllSvgs';
import CalenderIconDropDown from '../global/CalenderIconDropDown';
import ThreeDotDropDown from '../global/ThreeDotDropDown';

export default function TotalExpense({ lockLayout }) {
    const IncExp = [
        {
            text: "Total Income",
            money: "£0.00"
        },
        {
            text: "Total Expenses",
            money: "£0.00"
        },
    ];
    const Arrow = (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
            <path d="M9.00024 18.8059L15.0002 12.8059L9.00024 6.80591" stroke="#F8F7F9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
    const [components, setComponents] = useState(IncExp);

    useEffect(() => {
        const storedComponents = localStorage.getItem("element1");
        if (storedComponents) {
            setComponents(JSON.parse(storedComponents));
        }
    }, []);

    const handleDragStart = (e, index) => {
        e.dataTransfer.setData("text/plain", index);
        e.dataTransfer.effectAllowed = "move";
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
    };

    const handleDrop = (e, index) => {
        e.preventDefault();
        const draggedIndex = parseInt(e.dataTransfer.getData("text/plain"), 10);
        if (draggedIndex !== index) {
            const updatedComponents = [...components];
            const [removed] = updatedComponents.splice(draggedIndex, 1);
            updatedComponents.splice(index, 0, removed);
            setComponents(updatedComponents);
            localStorage.setItem("element1", JSON.stringify(updatedComponents));
        }
    };

    return (
        <div className='grid md:grid-cols-2 grid-cols-1 gap-[24px]'>
            {components.map((val, index) => (
                <div
                    draggable={!lockLayout}
                    onDragStart={lockLayout ? null : (e) => handleDragStart(e, index)}
                    onDragOver={lockLayout ? null : handleDragOver}
                    onDrop={lockLayout ? null : (e) => handleDrop(e, index)}
                    key={index}
                    className={`${lockLayout ? "cursor-auto" : "cursor-move"} group border-low rounded-[8px] w-full`}
                >
                    <div className='bg-blue group-hover:pb-1 group-hover:pr-1 w-full rounded-[8px]'>
                        <div className='bg-white gap-[66px] h-[170px] rounded-[8px] p-[16px] flex flex-col justify-between'>
                            <div className='flex justify-between items-center gap-[20px]'>
                                <h4 className='text-[#403A44] text-[18px] font-[700]'>
                                    {val?.text}
                                </h4>
                                <div className='flex items-center'>
                                    <CalenderIconDropDown
                                        chidlren={
                                            <div className='border-low rounded-[5px] text-[#252525] text-[12px] font-[400] flex items-center p-[5px] gap-[10px]'>
                                                <span>This month</span>
                                                {Calender}
                                            </div>
                                        }
                                    />
                                    <ThreeDotDropDown>
                                        <span>
                                            {ExpensePageIcon}
                                        </span>
                                    </ThreeDotDropDown>
                                </div>
                            </div>
                            <div className='text-[20px] w-full flex justify-between items-center md:text-[24px] text-[#131213] font-[400]'>
                                <span>{val?.money}</span>
                                <span className='rounded-[8px] p-[8px] bg-blue'>
                                    {Arrow}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
