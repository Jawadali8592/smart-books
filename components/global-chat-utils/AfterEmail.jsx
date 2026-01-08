import React from 'react';
import { addcontact, mainprofile, messageexport } from './Chatsvgs';
import PerfectScrollbar from 'react-perfect-scrollbar';
export default function AfterEmail() {
    return (
        <div>
            <div className="mt-6 flex justify-center">{mainprofile}</div>
            <h2 className="mt-2 text-center text-[12px] font-medium">Active 7h ago</h2>
            <h2 className="mt-1 text-center text-[12px] text-[#888EA8]">Gujranwala, Pakistan</h2>

            <PerfectScrollbar className=" relative max-h-[365px] min-h-[300px]  space-y-0.5     sm:h-[calc(100vh_-_298px)] ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                <div>
                    <div className="mt-4 max-w-[213px] rounded-[6px] bg-[#0096DE]/10 p-3 text-[12px]">
                        Hi, I’m glad you’re here! 👋 <br />
                        <span className="pt-4">How about you share the challenges you face in accounting, and I’ll show you how Uku can solve them.</span>
                    </div>

                    <div className="mt-4 max-w-[213px] rounded-[6px] bg-gray-100 p-3 text-[12px]">
                        You’ll get replies here and in your email:
                        <br />
                        <div className="pt-2 font-semibold">office@rraccountants.co.uk</div>
                        the team will be back
                        <div className=" font-semibold">Monday</div>
                    </div>

                    <div className="mt-1 max-w-[213px] rounded-[6px] bg-gray-100 p-3 ">
                        <h2 className="flex items-center gap-1 text-[16px] text-[#0096DE]">{messageexport} More in the help center</h2>
                    </div>

                    <div className="mt-4 h-[1px] w-full bg-gray-300" />

                    {/* <div className='flex flex-col justify-center gap-2'> */}
                    <div className="mt-4 text-center text-[14px] text-[#888EA8]">Your conversation has ended</div>

                    <div className="pb-8">
                        <div className="btn btn-primary mx-auto mt-3 w-fit  items-center gap-1 text-[14px] shadow-none">
                            Ask a question
                            {addcontact}
                        </div>
                    </div>
                </div>
            </PerfectScrollbar>

            {/* </div> */}
        </div>
    );
}
