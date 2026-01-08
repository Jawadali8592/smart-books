import React from 'react'
import { navbarUpgrade } from '../../../books-utilities/components/global/SVGS/AllSvgs'

export default function UpgradeToPro() {
    const StraightLine = (
        <svg xmlns="http://www.w3.org/2000/svg" width="2" height="32" viewBox="0 0 2 32" fill="none">
            <path d="M1 0.489014L0.999999 31.511" stroke="#252525" strokeWidth="0.3" />
        </svg>
    )
    return (
        <div className='relative'>
            <div className='group'>
                <div className='cursor-pointer bg-pink rounded-[5px] px-[15px] py-[12px] flex items-center gap-[15px] text-[#252525] text-[12px] font-[400]'>
                    <span className='border-r-[1px] py-[4px] whitespace-nowrap pr-[15px] border-[#252525]'>{"Trial Plan"}</span>
                    <span>{navbarUpgrade}</span>
                </div>
                <div className="z-[50] bg-pink p-[10px] group-hover:block hidden text-[#252525] font-[400] rounded-[3px] whitespace-nowrap text-[14px] absolute top-[60px] -right-4">
                    Trial expires in 14 days.
                </div>
            </div>
        </div>
    )
}
