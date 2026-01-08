import React from 'react';
import { addcontact, chatexport, leftsvg, mainprofile, messageexport, rightarrow, smallprofile } from './Chatsvgs';
import PerfectScrollbar from 'react-perfect-scrollbar';
export default function MoreHelpCenter() {
    const data = [
        {
            text: 'Receipt Uploads',
            svg: rightarrow,
        },

        {
            text: 'Can I have multiple companies in Pandle?',
            svg: rightarrow,
        },
        {
            text: 'Entering customer invoices',
            svg: rightarrow,
        },
    ];
    return (
        <div className="relative mx-3 mb-3 mt-4 h-full rounded-[6px]  border">
            <div className="flex items-center justify-between rounded-t-[6px] bg-primary p-3">
                <div className="flex items-center gap-2">
                    {leftsvg}

                    {mainprofile}
                    <div>
                        <div className="text-[14px] font-bold text-white ">Emily</div>
                        <div className="text-[12px]  text-white ">Active over 1w ago</div>
                    </div>
                </div>
                {chatexport}
            </div>


            <PerfectScrollbar className=" relative max-h-[425px] min-h-[300px]  space-y-0.5    p-3  sm:h-[calc(100vh_-_298px)] ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">

            

            <div className="p-2">
                <div className="ml-auto mt-5 w-full max-w-[260px] rounded-[6px] border shadow-sm">
                    {data.map((item, index) => (
                        <div key={index} className="group flex h-[70px] items-center justify-between  p-2 hover:cursor-pointer hover:bg-primary">
                            <div className="ml-3 text-[10px] group-hover:font-bold group-hover:text-white">{item.text}</div>
                            <div className="mr-2 rounded-full p-2 px-3 group-hover:bg-white">{item.svg}</div>
                        </div>
                    ))}

                    <div className="border-t">
                        <h2 className="mt-2 flex items-center justify-center gap-1 pb-2 text-[16px] text-[#0096DE]">{messageexport} More in the help center</h2>
                    </div>
                </div>

                <h3 className="mt-4 text-center text-[10px]">March 7</h3>

                <div className="flex items-end gap-2">
                    {smallprofile}

                    <div className=" max-w-[213px] rounded-[6px] bg-gray-100 p-3 text-[12px]">
                        Hi, I’m glad you’re here! 👋 <br />
                        <span className="pt-4">How about you share the challenges you face in accounting, and I’ll show you how Uku can solve them.</span>
                    </div>
                </div>

                <div className="mt-4 h-[1px] w-full bg-gray-300" />

                {/* <div className='flex flex-col justify-center gap-2'> */}
                <div className="mt-4 text-center text-[14px] text-[#888EA8]">Your conversation has ended</div>

                <div className="pb-2">
                    <div className="btn btn-primary mx-auto mt-3 w-fit  items-center gap-1 text-[14px] shadow-none">
                        Ask a question
                        {addcontact}
                    </div>
                </div>
            </div></PerfectScrollbar>
        </div>
    );
}
