import React from 'react'

export default function DashboardsOverViewBar() {
    const DownArrow = (
        <svg height="24" width="24" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_1157_611)">
                <path d="M6 9.00024L12 15.0002L18 9.00024" opacity="0.5" stroke="#252525" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </g>
            <defs>
                <clipPath id="clip0_1157_611">
                    <rect height="24" width="24" fill="white" transform="translate(0 0.000244141)" />
                </clipPath>
            </defs>
        </svg>
    )
    return (
        <div className='bg-pink rounded-[8px] py-[10px] px-[20px] sm:px-[25px] flex-col xs:flex-row  flex justify-center xs:justify-between items-center gap-[10px]'>
            <h5 className='text-[#000] text-[14px] font-[700]'>Overview</h5>
            <div className="text-blue font-[400] text-[14px] flex items-center gap-[5px] sm:gap-[10px]">
                <div className='flex items-center gap-[10px] p-[10px]'>
                    <span>Actions</span>
                    <span>{DownArrow}</span>
                </div>
                <div className='flex items-center gap-[10px] p-[10px]'>
                    <span>Share</span>
                    <span>{DownArrow}</span>
                </div>
            </div>
        </div>
    )
}
