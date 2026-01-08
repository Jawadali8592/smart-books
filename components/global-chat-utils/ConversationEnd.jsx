import React from 'react';
import { smemail, betteremoji, sademoji, mainprofile, smileemoji, smsend, smblueemail } from './Chatsvgs';
import PerfectScrollbar from 'react-perfect-scrollbar';
export default function ConversationEnd() {
    return (
        <div>
            <div className="relative mx-3 mb-3 mt-4 h-full rounded-[6px]  border">
                <div className="flex items-center justify-between rounded-t-[6px] bg-primary p-3">
                    <div className="flex items-center gap-2">
                        {mainprofile}
                        <div>
                            <div className="text-[14px] font-bold text-white ">Expedius Bot</div>
                        </div>
                    </div>
                </div>


                <PerfectScrollbar className=" relative max-h-[425px] min-h-[300px]  space-y-0.5    p-3  sm:h-[calc(100vh_-_298px)] ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">

                <div className="p-2">
                    {/* <h3 className="mt-4 text-center text-[10px]">March 7</h3> */}

                    <div className="mx-7 mt-2">
                        <div className=" max-w-[280px] rounded-[6px] bg-gray-100 p-3 text-[12px]">Is there anything else I might help you with today</div>
                        <div className="mt-2 max-w-[280px] rounded-[6px] bg-gray-100 p-3 text-[12px]">As you are idle for a long time, I’m ending this chat. Thank you for contacting us!</div>
                    </div>

                    <h2 className="mt-5 text-center text-[12px] text-[#8A8A8A]">
                        Expedius Bot has ended this chat session <br />
                        6:12 PM{' '}
                    </h2>

                    <div className="mx-auto mt-2 w-full max-w-[280px] rounded-[6px] bg-gray-100 p-3 text-[12px] font-bold">
                        <h2 className=" text-center">Share your rating & feedback</h2>

                        <div className="flex items-center justify-center gap-8 ">
                            {sademoji}
                            {betteremoji}
                            {smileemoji}
                        </div>
                    </div>

                    <h2 className="mt-[20px] text-center text-[12px] text-[#8A8A8A]">Your chat session has ended. if you wish to</h2>

                    <div className="btn btn-primary mx-auto mt-4 flex max-w-[280px] justify-between shadow-none">
                        <div className="flex gap-2">
                            {smemail}
                            <h2 className="text-[14px]">rajoka@live.com</h2>
                        </div>

                        {smsend}
                    </div>

                    <div className="mt-2 flex items-center justify-center gap-1 text-[14px] text-primary">
                        {smblueemail}
                        <h2>email this transcript</h2>
                    </div>
                </div>

                </PerfectScrollbar>


           
            </div>
        </div>
    );
}
