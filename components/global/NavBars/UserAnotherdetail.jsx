import React from 'react'
import { AndroidBlue, AppleBlue, MainArrow, SmallQRCode, WhatsNewStar, navbarProfile } from '../../../books-utilities/components/global/SVGS/AllSvgs'
import Image from 'next/image'
import SendMailPopup from '../SendMailPopup'

export default function Notifications({ top, left, right }) {
    const PeopleData = [
        {
            title: "Help Documents",
            image: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1718364672/Layer_1_1_p2igen.svg"
        },
        {
            title: "FAQ’s",
            image: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1718364672/Illustration_ysuxpx.svg"
        },
        {
            title: "Forum",
            image: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1718364672/Illustration_1_reza0t.svg"
        },
        {
            title: "Video Tutorials",
            image: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1718364672/Layer_1_2_mqdzpw.svg"
        },
        {
            title: "Explore Features",
            image: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1718364672/OBJECTS_pvz90a.svg"
        },
        {
            title: "Migration Guide",
            image: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1718364672/Illustration_2_ockkiw.svg"
        },
    ]
    return (
        <>
            <SendMailPopup />
            <div className='relative group'>
                <div className='cursor-pointer relative'>
                    {/* <span>{navbarNotification}</span> */}
                    <span>{navbarProfile}</span>
                </div>
                <div className={`-translate-x-1/2 rounded-[7px] p-[20px] lg:group-hover:block hidden shadow-dropdown bg-[#FFF] w-[300px]  sm:w-[418px] lg:w-[718px] z-[50] absolute ${top ? top : "top-[40px]"} ${left ? left : "-left-[100px]"} ${right ? right : ""}`}>
                    <div className='grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[8px]'>
                        {PeopleData.map((data, index) => (
                            <div
                                key={index}
                                className='px-[15px] rounded-[3px] pt-[13px] group flex justify-center hover:bg-pink items-center bg-white hover:shadow-[0_0_0.3px_0.5px_#FFF] border-low'>
                                <Image
                                    src={data?.image}
                                    alt={data?.title}
                                    width={60}
                                    height={70}
                                    className='mt-auto mr-auto w-[68px] h-[75px]'
                                />
                                <span className="mr-auto -mt-[10px] text-[#252525] group-hover:text-blue text-[14px] font-[400]">
                                    {data?.title}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className='mt-[15px]'>
                        <h4 className="text-[#000] font-[400] text-[16px]">Need Assistance?</h4>
                        <div className='mt-[10px] flex-wrap text-[#000] text-[12px] font-[400] flex items-center gap-[10px]'>
                            <div className='hover:bg-pink cursor-pointer rounded-[3px] flex items-center gap-[10px] p-[5px]'>
                                <span>Have questions? Ask away!</span>
                                <span>{MainArrow}</span>
                            </div>
                            <div
                                // onClick={}
                                className='hover:bg-pink cursor-pointer rounded-[3px] flex items-center gap-[10px] p-[5px]'>
                                <span>Send an email</span>
                                <span>{MainArrow}</span>
                            </div>
                            <div className='hover:bg-pink cursor-pointer rounded-[3px] flex items-center gap-[10px] p-[5px]'>
                                <span>Register for webinars</span>
                                <span>{MainArrow}</span>
                            </div>
                            <div className='hover:bg-pink cursor-pointer rounded-[3px] flex items-center gap-[10px] p-[5px]'>
                                <span>Find an accountant</span>
                                <span>{MainArrow}</span>
                            </div>
                        </div>
                    </div>
                    <div className='bg-[rgba(37,37,37,0.54)] h-[0.5px] my-[20px]' />
                    <div className='grid lg:grid-cols-12 grid-cols-1 gap-[11px]'>
                        <div className='lg:col-span-7 col-span-1 grid lg:grid-cols-6 grid-cols-1 gap-[6px]'>
                            <div className='lg:col-span-6 col-span-1 p-[15px] bg-gray rounded-[5px] flex gap-[10px]'>
                                <span>{WhatsNewStar}</span>
                                <div className='flex flex-col gap-[3px]'>
                                    <h3 className='text-[rgba(37,37,37,0.64)] text-[16px] font-[400]'>What’s New?</h3>
                                    <p className='text-[14px] font-[400]'>View the latest features and enhancements</p>
                                </div>
                            </div>
                            <div className='bg-gray h-[83px] flex items-center justify-end lg:col-span-3 col-span-1 px-[9px] pt-[10px]'>
                                <span className='ml-[5px]'>Essential guides for your business</span>
                                <Image
                                    src={"https://res.cloudinary.com/dkwkl2k35/image/upload/v1718369710/Layer_1_liggie.png"}
                                    alt='image'
                                    width={58}
                                    priority={true}
                                    height={70}
                                    className='mt-auto'
                                />
                            </div>
                            <div className='bg-gray h-[83px] flex items-center justify-end col-span-1 lg:col-span-3 px-[9px] pt-[10px]'>
                                <span className='ml-[5px]'>Show starter guide</span>
                                <Image
                                    src={"https://res.cloudinary.com/dkwkl2k35/image/upload/v1718369710/Layer_1_liggie.png"}
                                    priority={true}
                                    alt='image'
                                    width={58}
                                    height={70}
                                    className='mt-auto'
                                />
                            </div>
                        </div>
                        <div className='col-span-1 lg:col-span-5 bg-yellow rounded-[3px]'>
                            <div className='p-[10px] flex items-center gap-[8px]'>
                                <span>{SmallQRCode}</span>
                                <div className='flex flex-col'>
                                    <h3 className='text-blue font-[700] text-[12px]'>
                                        Download the mobile app
                                    </h3>
                                    <p className='text-[9px] font-[400] text-[#252525]'>
                                        Manage your business operation on the go
                                    </p>
                                    <div className='mt-[6px] flex gap-[5px] items-center'>
                                        <span>{AppleBlue}</span>
                                        <span>{AndroidBlue}</span>
                                    </div>
                                </div>
                            </div>
                            <div className='bg-[#CAA134] h-[0.3px] my-[10px] mx-[7px]' />
                            <div className='mt-[8px] flex justify-between items-center text-[#252525] text-[10px] font-[400] gap-[16px] pl-[18px] pr-[8px]'>
                                <span>Work simple and faster with our secure standalone windows app</span>
                                <Image
                                    src={"https://res.cloudinary.com/dkwkl2k35/image/upload/v1718371784/Illustration_x53is4.png"}
                                    alt='image'
                                    width={100}
                                    height={73}
                                    className=""
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
