import React from 'react'
import { MainArrow, freeAccountancy, freebussiness, freecalculator, freeinvoicing, freeukdoamin, navbarGift } from '../../../books-utilities/components/global/SVGS/AllSvgs'
import Link from 'next/link'

export default function UserGifts() {
    const GiftsData = [
        {
            text: "Free Accountancy consultation",
            icon: freeAccountancy,
            link: "#",
        },
        {
            text: "Free invoicing sotware",
            icon: freeinvoicing,
            link: "#",
        },
        {
            text: "VAT calculator",
            icon: freecalculator,
            link: "#",
        },
        {
            text: "Free.uk domain & professional email",
            icon: freeukdoamin,
            link: "#",
        },
        {
            text: "Free business phone number for 14 days",
            icon: freebussiness,
            link: "#",
        },
    ]
    return (
        <>
            <div className='relative'>
                <div className='py-[10px] group'>
                    <span className='cursor-pointer'>{navbarGift}</span>
                    <div className="w-[255px] z-[50] bg-[#FFF] shadow-dropdown -translate-x-1/2 px-[9px] pt-[10px] pb-[25px] group-hover:flex flex-col gap-[10px] hidden font-[400] text-[#252525] rounded-[7px] text-[12px] absolute top-[55px] -left-[20%]">
                        {GiftsData.map((gift, index) => (
                            <Link href={gift?.link} key={index} className='flex justify-between gap-[10px] items-center rounded-[7px] hover:bg-pink p-[10px]'>
                                <div className='flex items-start gap-[10px] justify-start'>
                                    <span className='mt-[2px]'>{gift?.icon}</span>
                                    <span>{gift?.text}</span>
                                </div>
                                <div>{MainArrow}</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
