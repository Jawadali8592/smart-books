import React from 'react'
import { MoreGeneral, MorePlus, MorePurchases, MoreSales, navbarPlusMore } from '../../../books-utilities/components/global/SVGS/AllSvgs'
import Link from 'next/link'

export default function PlusMoreOptions() {
    const MoreDetailData = [
        {
            title: "General",
            icon: MoreGeneral,
            links: [
                {
                    text: "Add Users",
                    href: "#",
                },
                {
                    text: "Item",
                    href: "#",
                },
                {
                    text: "Journal Entry",
                    href: "#",
                },
            ]
        },
        {
            title: "Sales",
            icon: MoreSales,
            links: [
                {
                    text: "Customer",
                    href: "#",
                },
                {
                    text: "Quotes",
                    href: "#",
                },
                {
                    text: "Invoices",
                    href: "#",
                },
                {
                    text: "Recurring Invoice",
                    href: "#",
                },
                {
                    text: "Customer Payment",
                    href: "#",
                },
                {
                    text: "Credit Notes",
                    href: "#",
                },
            ]
        },
        {
            title: "Purchases",
            icon: MorePurchases,
            links: [
                {
                    text: "Vendor",
                    href: "#",
                },
                {
                    text: "Expenses",
                    href: "#",
                },
            ]
        },
        {
            title: "Banking",
            icon: MorePurchases,
            links: [
                {
                    text: "Bank Transfer",
                    href: "#",
                },
                {
                    text: "Card Payment",
                    href: "#",
                },
                {
                    text: "Owner Drawings",
                    href: "#",
                },
                {
                    text: "Other Income",
                    href: "#",
                },
            ]
        },
    ]
    return (
        <div className='relative'>
            <div className='py-[10px] group'>
                <span className='cursor-pointer'>{navbarPlusMore}</span>
                <div className="bg-[#FFF] px-[10px] py-[20px] -translate-x-1/2 rounded-[7px] shadow-dropdown min-w-[826px] z-[50] group-hover:block hidden absolute top-[55px] -left-[100px]">
                    <div className='grid grid-cols-4 gap-[10px]'>
                        {MoreDetailData.map((more, index) => (
                            <div className={`w-[190px] p-[11px] col-span-1 min-w-[180px] ${index !== 0 ? "border-l-[0.5px] border-[rgba(37,37,37,0.25)]" : ""}`} key={index}>
                                <h4 className='px-[10px] items-center flex gap-[10px] font-[700] text-black text-[14px]'>
                                    <span>{more?.icon}</span>
                                    <span>{more?.title}</span>
                                </h4>
                                <div className='mt-[20px] flex flex-col gap-[12px]'>
                                    {more?.links?.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link?.href}
                                            className='inline-flex whitespace-nowrap p-[10px] rounded-[7px] w-fit text-[14px] font-[400] text-[#252525] hover:bg-pink items-center gap-[10px]'
                                        >
                                            <span>{MorePlus}</span>
                                            <span>{link?.text}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
