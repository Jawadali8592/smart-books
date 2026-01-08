import React from 'react'
import {  navbarNotification } from '../../../books-utilities/components/global/SVGS/AllSvgs'

export default function UserAnotherdetail() {
    return (
        <div className='relative group'>
            <div className='cursor-pointer relative'>
                <span>{navbarNotification}</span>
                <span className='absolute top-0 -right-1 bg-blue w-[13px] text-[#FFF] flex justify-center items-center text-[8px] font-[400] h-[13px] rounded-full'>3</span>
            </div>
            {/* <div className="-translate-x-1/2 rounded-[7px] p-[20px] group-hover:block hidden shadow-dropdown bg-[#FFF] w-[718px] z-[50] absolute top-[40px] -left-[20%]">
                notifications
            </div> */}
        </div>
    )
}