import Image from 'next/image'
import React from 'react'

export default function AnnouncementBanner() {
    return (
        <div className='bg-yellow/90 px-[15px] flex items-center gap-[20px] md:gap-[40px]'>
            <Image
                src={"https://res.cloudinary.com/dkwkl2k35/image/upload/v1719392576/Rocket_kalrvh.png"}
                alt='Rocket'
                width={150}
                height={72}
                className='lg:block hidden mt-auto w-auto h-auto ml-[50px]'
            />
            <div className='py-[18px]'>
                <h1 className='text-[#252525] text-[16px] font-[700]'>
                    We are here to help your company grow
                </h1>
                <p className='max-w-[700px] mt-[10px] text-[#252525] text-[16px] font-[400]'>
                    Our aim is to make it easy to run a company, saving you time and allowing you to focus on growing your business. Let us show you how!
                </p>
                <button className='mt-[17px] text-[#252525] font-[400] text-[16px] border-low rounded-[8px] px-[16px] py-[7px]'>
                    Product tour
                </button>
            </div>
        </div>
    )
}
