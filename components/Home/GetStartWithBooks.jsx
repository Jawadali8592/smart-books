import Image from 'next/image'
import React from 'react'

export default function GetStartWithBooks() {
    const GetStarted = [
        {
            img: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1719397811/OBJECTS_1_y1g9hr.png",
            title: "Accounting made easy",
            desc: "Stay up to date and monitor your business performance.",
            link: "#",
            btn: "Record transection"
        },
        {
            img: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1719397811/OBJECTS_2_efblsh.png",
            title: "Optimise your sales",
            desc: "Create, send and track invoices with just a few clicks.",
            link: "#",
            btn: "Create Invoice"
        },
        {
            img: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1719397811/OBJECTS_3_lum7pn.png",
            title: "Keep track of your costs",
            desc: "Add your supplier invoices and easily keep track of your costs.",
            link: "#",
            btn: "Create supplier Invoice"
        },
        {
            img: "https://res.cloudinary.com/dkwkl2k35/image/upload/v1719397811/OBJECTS_4_fsawhc.png",
            title: "Smooth reimbursements",
            desc: "Keep track of all expense claims and make reimbursements simple.",
            link: "#",
            btn: "Create expense claim"
        },
    ]
    return (
        <div>
            <h3 className='text-[#101828] text-[16px] font-[700]'>
                Get started with Smartbooks
            </h3>
            <div className='mt-[15px] grid xl:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-[10px]'>
                {GetStarted.map((value, index) => (
                    <div key={index} className='hover:shadow-startbox group border-low rounded-[7px] overflow-hidden'>
                        <div className='bg-blue group-hover:pb-1 group-hover:pr-1 w-full rounded-[7px] h-full  top-0 left-0'>
                            <div className='bg-white h-full rounded-[7px] px-[20px] pt-[20px] pb-[8px]'>
                                <div className='flex flex-wrap items-end gap-[9px] text-[16px] font-[700]'>
                                    <Image
                                        src={value?.img}
                                        alt='image'
                                        width={54}
                                        height={77}
                                        className='w-[54px] h-[77.232px] object-contain'
                                    />
                                    <h3 className='max-w-[115px]'>
                                        {value?.title}
                                    </h3>
                                </div>
                                <p className='mt-[11px] w-[80%] text-black text-[12px] font-[400]'>
                                    {value?.desc}
                                </p>
                                <button className='w-full mt-[9px] text-white text-[12px] font-[400] rounded-[7px] bg-blue flex justify-between items-center px-[15px] py-[6px] '>
                                    <span>{value?.btn}</span>
                                    <svg height="13" width="13" fill="none" viewBox="0 0 13 13" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5.34503 9.97192L8.34503 6.97192L5.34503 3.97192" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                                <div className='flex justify-center items-center gap-[5px] text-black text-[12px] font-[400] mt-[8px]'>
                                    <span>Learn more</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="13" viewBox="0 0 12 13" fill="none">
                                        <path d="M10.5 1.97632H7.5M10.5 1.97632L6 6.47632M10.5 1.97632V4.97632" stroke="black" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M10.5 6.97632V9.97632C10.5 10.2415 10.3946 10.4959 10.2071 10.6834C10.0196 10.871 9.76522 10.9763 9.5 10.9763H2.5C2.23478 10.9763 1.98043 10.871 1.79289 10.6834C1.60536 10.4959 1.5 10.2415 1.5 9.97632V2.97632C1.5 2.7111 1.60536 2.45675 1.79289 2.26921C1.98043 2.08168 2.23478 1.97632 2.5 1.97632H5.5" stroke="black" strokeWidth="0.5" strokeLinecap="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div >
    )
}
