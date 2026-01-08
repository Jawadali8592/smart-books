"use client";
import React, { useEffect, useState } from 'react'
import { CompanyBuildIcon, StartUpGuideIcon } from '../../books-utilities/components/global/SVGS/AllSvgs'
import { SetCookieForHideStartupGuide } from '@/books-utilities/utils/SetCookies';

export default function WelcomeUser({ hidestartupguide }) {
    const [timePeriod, settimePeriod] = useState('');
    useEffect(() => {
        const currentHour = new Date().getHours();
        if (currentHour < 12) {
            settimePeriod('Good morning');
        } else {
            settimePeriod('Good afternoon');
        }
    }, []);
    return (
        <div className='flex md:flex-row flex-col justify-between sm:pr-[35px] gap-[15px] w-full items-center'>
            <h1 className='flex text-[#403A44] font-[700] text-[18px] sm:flex-row flex-col lg:text-[28px] items-start sm:items-center gap-[20px]'>
                <span>{timePeriod} Test User,</span>
                <span className='xl:flex hidden bg-pink px-[5px] py-[8px] rounded-[5px] items-center gap-[5px] text-blue text-[14px] font-[400]'>
                    {CompanyBuildIcon}
                    <span>Rajoka Ltd</span>
                </span>
            </h1>
            <div className='flex items-center justify-between gap-[20px] xl:gap-[36px]'>
                <div className='text-[12px] w-full font-[400] text-[#252525] p-[10px] rounded-[5px] bg-[#E4B843] flex flex-col gap-[5px]'>
                    <div>
                        <span>Smart Books Helpline:</span>
                        <span className='font-[700]'> +44 3300 435143</span>
                    </div>
                    <div>
                        <span>Mon - Fri  |  9:00 AM - 6:00 PM BST</span>
                    </div>
                </div>
                {!hidestartupguide &&
                    <div className='group relative'>
                        <span
                            className='cursor-pointer -z-[10]'>
                            {StartUpGuideIcon}
                        </span>
                        <form action={SetCookieForHideStartupGuide}
                            className='absolute w-[130px] cursor-pointer shadow-2xl bg-[#FFF] rounded-[7px] justify-center items-center p-[10px] text-[12px] font-[400] text-[#252525] top-5 -left-[100px] group-hover:flex hidden'>
                            <button type="submit">
                                Hide Startup Guide
                            </button>
                        </form>
                    </div>
                }
            </div>
        </div>
    )
}
