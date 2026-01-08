"use client";
import React from 'react'

export default function StartUpLinks({ lockLayout, toggleLockLayout, ResetLockLayout }) {
    const DownArrow = (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
            <g clipPath="url(#clip0_1079_876)">
                <path opacity="0.5" d="M6 9.80615L12 15.8062L18 9.80615" stroke="#252525" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <defs>
                <clipPath id="clip0_1079_876">
                    <rect width="24" height="24" fill="white" transform="translate(0 0.806152)" />
                </clipPath>
            </defs>
        </svg>
    )
    const Lock = (
        <svg height="25" width="24" fill="none" viewBox="0 0 24 25" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 10.9797V7.97974C8 6.91887 8.42143 5.90145 9.17157 5.15131C9.92172 4.40116 10.9391 3.97974 12 3.97974C13.0609 3.97974 14.0783 4.40116 14.8284 5.15131C15.5786 5.90145 16 6.91887 16 7.97974V10.9797" stroke="black" strokeLinecap="round" />
            <path d="M5 10.9797H19V19.9797C19 20.5102 18.7893 21.0189 18.4142 21.3939C18.0391 21.769 17.5304 21.9797 17 21.9797H7C6.46957 21.9797 5.96086 21.769 5.58579 21.3939C5.21071 21.0189 5 20.5102 5 19.9797V10.9797Z" stroke="black" strokeLinejoin="round" />
            <path d="M14.5 16.4797H14.51V16.4897H14.5V16.4797Z" stroke="black" strokeLinejoin="round" strokeWidth="1.5" />
        </svg>
    )
    const UnLock = (
        <svg height="25" width="25" fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
            <rect height="24" width="24" fill="white" transform="translate(0.5 0.173828)" />
            <path d="M8.5 7.17383C8.5 6.11296 8.92143 5.09555 9.67157 4.3454C10.4217 3.59526 11.4391 3.17383 12.5 3.17383C13.5609 3.17383 14.5783 3.59526 15.3284 4.3454C16.0786 5.09555 16.5 6.11296 16.5 7.17383V10.1738" stroke="black" strokeLinecap="round" />
            <path d="M5.5 10.1738H19.5V19.1738C19.5 19.7043 19.2893 20.213 18.9142 20.588C18.5391 20.9631 18.0304 21.1738 17.5 21.1738H7.5C6.96957 21.1738 6.46086 20.9631 6.08579 20.588C5.71071 20.213 5.5 19.7043 5.5 19.1738V10.1738Z" stroke="black" strokeLinejoin="round" />
            <path d="M15 15.6738H15.01V15.6838H15V15.6738Z" stroke="black" strokeLinejoin="round" strokeWidth="1.5" />
        </svg>
    )
    const Rotate = (
        <svg height="25" width="25" fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
            <path d="M19.6806 12.5796C19.5744 12.5796 19.4726 12.6217 19.3975 12.6968C19.3225 12.7719 19.2803 12.8737 19.2803 12.9798C19.2772 14.7119 18.6517 16.3851 17.5177 17.6943C16.3838 19.0036 14.817 19.8616 13.1031 20.1119C11.3893 20.3622 9.64254 19.9881 8.18151 19.0579C6.72048 18.1276 5.64251 16.7032 5.14421 15.0444C4.6459 13.3856 4.76046 11.6029 5.46699 10.0215C6.17353 8.44016 7.42496 7.16543 8.99304 6.42985C10.5611 5.69426 12.3414 5.54684 14.0091 6.01446C15.6768 6.48208 17.1209 7.5336 18.0779 8.97722H15.6779C15.5718 8.97722 15.47 9.01939 15.3949 9.09445C15.3199 9.16951 15.2777 9.27132 15.2777 9.37748C15.2777 9.48363 15.3199 9.58544 15.3949 9.6605C15.47 9.73557 15.5718 9.77774 15.6779 9.77774H18.88C18.9862 9.77774 19.088 9.73557 19.1631 9.6605C19.2381 9.58544 19.2803 9.48363 19.2803 9.37748V6.1754C19.2803 6.06924 19.2381 5.96743 19.1631 5.89237C19.088 5.81731 18.9862 5.77514 18.88 5.77514C18.7739 5.77514 18.6721 5.81731 18.597 5.89237C18.5219 5.96743 18.4798 6.06924 18.4798 6.1754V8.17429C17.7361 7.18295 16.7724 6.3779 15.6645 5.82264C14.5566 5.26737 13.3349 4.97707 12.0956 4.97462C7.67435 4.96901 4.08642 8.54894 4.08082 12.9694C4.07521 17.3907 7.65434 20.9794 12.0756 20.985C16.4945 20.9802 20.076 17.3987 20.0808 12.9798C20.0808 12.8737 20.0386 12.7719 19.9636 12.6968C19.8885 12.6217 19.7867 12.5796 19.6806 12.5796Z" fill="black" />
        </svg>
    )
    const DownTriangle = (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="14" viewBox="0 0 28 14" fill="none">
            <path d="M27.8948 0.276855H0.105164L14.2758 13.8038L27.8948 0.276855Z" fill="#EAEAFF" />
        </svg>
    )
    return (
        <div className='flex border-b-[1px] border-[#EAEAFF] justify-between items-center'>
            <div className='flex items-center gap-[15px]'>
                <div className='cursor-pointer flex items-center gap-[5px]'>
                    <div className='flex -z-[10] relative cursor-pointer rounded-t-[5px] text-[#252525] hover:text-[#2D2D63] text-[14px] font-[400] bg-pink p-[10px]'>
                        <span>Dashboards</span>
                        <span className='absolute -translate-x-1/2 left-1/2 -bottom-[14px]'>{DownTriangle}</span>
                    </div>
                    <span>{DownArrow}</span>
                </div>
                <div className='sm:flex hidden cursor-pointer rounded-t-[5px] text-[#252525] hover:text-[#2D2D63] text-[14px] font-[400] hover:bg-pink p-[10px]'>
                    Getting Started
                </div>
                <div className=' relative md:flex hidden items-center justify-start gap-[10px]'>
                    <div className='cursor-pointer rounded-t-[5px] text-[#252525] hover:text-[#2D2D63] text-[14px] font-[400] hover:bg-pink p-[10px]'>
                        Announcements
                    </div>
                    <span className='absolute top-[10px] -right-[10px] px-[6px] py-[2.97px] bg-blue font-[700] text-[6px] text-white rounded-[3px] flex justify-center items-center'>
                        1
                    </span>
                </div>
                <div className='lg:flex hidden cursor-pointer rounded-t-[5px] text-[#252525] hover:text-[#2D2D63] text-[14px] font-[400] hover:bg-pink p-[10px]'>
                    Recent Updates
                </div>
                <div className='xl:flex hidden cursor-pointer rounded-t-[5px] text-[#252525] hover:text-[#2D2D63] text-[14px] font-[400] hover:bg-pink p-[10px]'>
                    Bookmarks
                </div>
            </div>
            <div className='flex items-center gap-[15px]'>
                <div className='relative group'>
                    <span
                        className='cursor-pointer'
                    >{Rotate}
                    </span>
                    <div className={`group-hover:flex flex-col gap-[16px] hidden absolute -left-[150px] bg-white p-[10px] rounded-[8px] shadow-dropdown `}>
                        <button
                            onClick={ResetLockLayout}
                            className='whitespace-nowrap border-low rounded-[5px] text-[#908B93] text-[14px] font-[400] hover:bg-pink hover:shadow-[0_0_0.3px_0.5px_#FFF] p-[10px]'>
                            Reset Layout
                        </button>
                        <button
                            className='whitespace-nowrap border-low rounded-[5px] text-[#908B93] text-[14px] font-[400] hover:bg-pink hover:shadow-[0_0_0.3px_0.5px_#FFF] p-[10px]'>
                            Reset Layout & Settings
                        </button>
                    </div>
                </div>
                <div className='relative group'>
                    <span
                        onClick={toggleLockLayout}
                        className='cursor-pointer'>
                        {lockLayout ? Lock : UnLock}
                    </span>
                    <div className={`shadow-dropdown group-hover:block hidden absolute -left-[60px]`}>
                        <button
                            className='whitespace-nowrap rounded-[5px] text-[#252525] text-[12px] font-[400] bg-pink p-[10px]'>
                            {lockLayout ? "Lock layout" : "Unlock layout"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
