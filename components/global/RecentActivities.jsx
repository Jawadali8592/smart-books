"use client";
import React, { useState } from 'react'
import { RecentActivitiesIcon } from '../../books-utilities/components/global/SVGS/AllSvgs'

export default function RecentActivities() {
    const Person = (
        <svg height="21" width="21" fill="none" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.0317 19.0027H5.96834C5.41581 19.0027 4.8859 18.7832 4.4952 18.3925C4.1045 18.0018 3.88501 17.4719 3.88501 16.9194V16.2302C3.88501 12.9227 6.85251 10.2302 10.5 10.2302C14.1475 10.2302 17.115 12.921 17.115 16.2302V16.9194C17.115 17.4719 16.8955 18.0018 16.5048 18.3925C16.1141 18.7832 15.5842 19.0027 15.0317 19.0027ZM10.5 11.0652C7.31168 11.0652 4.71834 13.3819 4.71834 16.2319V16.921C4.71834 17.2526 4.85004 17.5705 5.08446 17.8049C5.31888 18.0393 5.63682 18.171 5.96834 18.171H15.0317C15.3632 18.171 15.6811 18.0393 15.9156 17.8049C16.15 17.5705 16.2817 17.2526 16.2817 16.921V16.2302C16.2817 13.3819 13.6883 11.0652 10.5 11.0652ZM10.5 8.98104C9.85323 8.98121 9.22093 8.78956 8.68307 8.43035C8.14521 8.07114 7.72596 7.56049 7.47833 6.96299C7.2307 6.36549 7.16583 5.70798 7.29191 5.07361C7.41799 4.43923 7.72936 3.8565 8.18664 3.3991C8.64393 2.9417 9.22658 2.63018 9.86092 2.50393C10.4953 2.37769 11.1528 2.4424 11.7504 2.68988C12.3479 2.93735 12.8587 3.35647 13.218 3.89424C13.5774 4.43201 13.7692 5.06426 13.7692 5.71104C13.7685 6.57795 13.4239 7.40918 12.811 8.02225C12.1981 8.63533 11.3669 8.98016 10.5 8.98104ZM10.5 3.27521C10.018 3.27504 9.54679 3.41783 9.14596 3.68551C8.74512 3.95319 8.43268 4.33374 8.24815 4.77902C8.06362 5.22429 8.0153 5.7143 8.10929 6.18704C8.20328 6.65979 8.43537 7.09403 8.77619 7.43486C9.11702 7.77568 9.55127 8.00777 10.024 8.10176C10.4968 8.19575 10.9868 8.14743 11.432 7.9629C11.8773 7.77837 12.2579 7.46593 12.5255 7.06509C12.7932 6.66426 12.936 6.19304 12.9358 5.71104C12.9352 5.06522 12.6783 4.44604 12.2217 3.98938C11.765 3.53271 11.1458 3.27587 10.5 3.27521Z" fill="#252525" />
        </svg>
    )
    const BookMark = (
        <svg height="19" width="19" fill="none" viewBox="0 0 19 19" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.75 8.7135H6.5M11 5.7135H6.5M3.5 14.448V6.504C3.5 4.3635 3.5 3.294 4.15925 2.62875C4.81775 1.9635 5.879 1.9635 8 1.9635H11C13.121 1.9635 14.1823 1.9635 14.8408 2.62875C15.5 3.29325 15.5 4.3635 15.5 6.504V14.448C15.5 15.5812 15.5 16.1483 15.1535 16.3718C14.5873 16.7363 13.712 15.9712 13.2717 15.6937C12.908 15.4642 12.7265 15.3503 12.524 15.3435C12.3065 15.336 12.1212 15.4462 11.7282 15.6937L10.295 16.5975C9.908 16.8412 9.71525 16.9635 9.5 16.9635C9.28475 16.9635 9.092 16.8412 8.705 16.5975L7.2725 15.6937C6.908 15.4642 6.7265 15.3503 6.52475 15.3435C6.3065 15.336 6.12125 15.4462 5.72825 15.6937C5.288 15.9712 4.41275 16.7363 3.84575 16.3718C3.5 16.1483 3.5 15.582 3.5 14.448Z" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.8" />
        </svg>
    )
    const Recent = [
        {
            icon: Person,
            title: "Naeem Sajjad",
            subtitle: "CONTACTS"
        },
        {
            icon: BookMark,
            title: "INV-000001",
            subtitle: "INVOICE"
        },
        {
            icon: BookMark,
            title: "Naeem Sajjad",
            subtitle: "CUSTOMER PAYMENT"
        },
    ]
    const [ShowRecents, setShowRecents] = useState(false);
    return (
        <div className='group relative'>
            <button
                onClick={() => setShowRecents(!ShowRecents)}
                className='cursor-pointer'>{RecentActivitiesIcon}</button>
            <div className='group-hover:block hidden absolute top-[30px] -right-[50px] p-[10px] rounded-[5px] bg-pink text-[#252525] text-[12px] font-[400]'>
                <span className='whitespace-nowrap'>Recent Activities</span>
            </div>
            {ShowRecents &&
                <div className='w-[272px] z-[999] flex-col gap-[5px] absolute top-[30px] -right-[50px] p-[10px] rounded-[5px] bg-white shadow-startbox'>
                    {Recent.map((val, index) => (
                        <div key={index} className='rounded-[5px] hover:bg-pink px-[10px] py-[15px] flex items-start gap-[7px]'>
                            <span>{val?.icon}</span>
                            <div className='flex flex-col gap-[7px]'>
                                <span className='text-blue text-[16px] font-[700]'>
                                    {val?.title}
                                </span>
                                <span className='text-[#837E86] text-[12px] font-[400]'>
                                    {val?.subtitle}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            }
        </div>
    )
}
