import Link from 'next/link'
import React from 'react'

export default function ThreeDotDropDown({ position, children }) {
    const Data = [
        {
            title: "View",
            links: [
                {
                    name: "Invoices",
                    href: "#",
                },
                {
                    name: "Credit Notes",
                    href: "#",
                },
                {
                    name: "Payments Matching",
                    href: "#",
                },
            ]
        },
        {
            title: "New",
            links: [
                {
                    name: "Invoices",
                    href: "#",
                },
                {
                    name: "Credit Notes",
                    href: "#",
                },
                {
                    name: "Upload Invoices",
                    href: "#",
                },
            ]
        },
        {
            title: "Reporting",
            links: [
                {
                    name: "Invoices Analysis",
                    href: "#",
                },
                {
                    name: "Aged Receivables",
                    href: "#",
                },
                {
                    name: "Follow-up reports",
                    href: "#",
                },
            ]
        },
    ]
    const Star = (
        <svg height="17" width="17" fill="none" viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_709_3947)">
                <path d="M6.3134 5.64183L8.0454 2.15383C8.09581 2.05289 8.17336 1.96799 8.26932 1.90865C8.36529 1.8493 8.4759 1.81787 8.58873 1.81787C8.70156 1.81787 8.81217 1.8493 8.90814 1.90865C9.00411 1.96799 9.08165 2.05289 9.13206 2.15383L10.8641 5.64183L14.7361 6.2045C14.8477 6.21999 14.9528 6.26656 15.0393 6.33891C15.1258 6.41125 15.1902 6.50646 15.2252 6.61365C15.2601 6.72084 15.2642 6.83571 15.2371 6.94513C15.2099 7.05456 15.1525 7.15414 15.0714 7.2325L12.2701 9.94583L12.9314 13.7792C13.0161 14.2712 12.4961 14.6458 12.0514 14.4138L8.58873 12.6032L5.1254 14.4138C4.6814 14.6465 4.1614 14.2712 4.24606 13.7785L4.9074 9.94517L2.10606 7.23183C2.02539 7.15342 1.96833 7.05394 1.94137 6.94471C1.91442 6.83548 1.91865 6.72088 1.95358 6.61393C1.98851 6.50698 2.05274 6.41198 2.13898 6.33972C2.22521 6.26746 2.32999 6.22084 2.4414 6.20517L6.3134 5.64183Z" fill="#E4B843" stroke="#E4B843" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </g>
            <defs>
                <clipPath id="clip0_709_3947">
                    <rect height="16" width="16" fill="white" transform="translate(0.588745 0.151123)" />
                </clipPath>
            </defs>
        </svg>
    )
    return (
        <div className='sm:block hidden relative group/drop'>
            {children}
            <div className={`${position ? position : "absolute top-[25px] -right-3 "} shadow-dropdown w-[419px] flex-col group-hover/drop:flex hidden z-[99] p-[11px] bg-white rounded-[7px]`}>
                <div className='bg-pink px-[24px] py-[20px] rounded-[7px] grid md:grid-cols-3 grid-cols-1 gap-[10px] justify-between items-start'>
                    {Data.map((dt, index) => (
                        <div key={index}>
                            <h4 className='text-[#252525] text-[14px] font-[700]'>
                                {dt?.title}
                            </h4>
                            <div className='text-[#837E86] flex-col mt-[11px] font-[400] text-[12px] flex gap-[10px]'>
                                {dt?.links.map((ln) => (
                                    <Link key={index} href={ln?.href} className='hover:text-blue font-[700]'>
                                        {ln?.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <div className='mt-[15px] flex flex-wrap items-center gap-[9px]'>
                    <span className='border-low p-[3px]'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="19" height="15" viewBox="0 0 19 15" fill="none">
                            <path d="M0.466064 0.508301L18.6339 14.2637" stroke="#FF0000" />
                        </svg>
                    </span>
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#EE2D2D]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#DC8534]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#E8BB1D]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#5794DD]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#9F628F]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#DB8865]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#41A9A2]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#304BE0]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#EE2F8A]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#61C36E]' />
                    <span className='w-[24px] h-[20px] cursor-pointer bg-[#9872E6]' />
                </div>
                <div className='mt-[15px] text-[12px] grid sm:grid-cols-2 grid-cols-1 gap-[6px]'>
                    <div className='rounded-[7px] bg-[#F8F7F9] w-full h-[55px] flex justify-center items-center gap-[10px]'>
                        <span>{Star}</span>
                        <span className='text-blue text-[12px] font-[400]'>
                            Remove from Favorites
                        </span>
                    </div>
                    <div className='rounded-[7px] bg-[#F8F7F9] w-full h-[55px] flex justify-center items-center gap-[10px]'>
                        Configuration
                    </div>
                </div>
            </div>
        </div >
    )
}
