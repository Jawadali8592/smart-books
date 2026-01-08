import Cross_svg from '@/books-utilities/components/global/Special_svgs/Cross_svg';
import Dots_svg from '@/books-utilities/components/global/Special_svgs/Dots_svg';
import { back_svg, helpline_svg, settings_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import React from 'react';

export default function SupplierRefundHeader() {
    return (
        <div>
            <div className="flex flex-wrap items-center justify-center border-b border-slate-300 py-2 md:flex-nowrap md:justify-between">
                <div className=" flex w-[99%] flex-wrap items-center   justify-center p-2 px-2 md:mx-4 md:w-[97%] md:flex-nowrap md:justify-between">
                    <div className="flex items-center gap-1">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="26" viewBox="0 0 25 26" fill="none">
                                <path
                                    d="M20.1658 5.77783C21.6284 5.77783 22.8242 6.94068 22.9108 8.40813L22.9158 8.57876V17.2413C22.9158 18.731 21.7741 19.949 20.3333 20.0372L20.1658 20.0423H5.68799C4.22546 20.0423 3.02958 18.8794 2.94301 17.412L2.93799 17.2413V8.57876C2.93799 7.08914 4.07969 5.87112 5.52047 5.78294L5.68799 5.77783H20.1658ZM21.415 11.8625H4.43699L4.43799 17.2413C4.43799 17.9005 4.92986 18.4427 5.56018 18.5079L5.68799 18.5145H20.1658C20.813 18.5145 21.3454 18.0135 21.4094 17.3715L21.4158 17.2413L21.415 11.8625ZM19.1798 15.4327C19.5941 15.4327 19.9298 15.7747 19.9298 16.1966C19.9298 16.5833 19.6477 16.9029 19.2816 16.9535L19.1798 16.9604H16.6798C16.2656 16.9604 15.9298 16.6184 15.9298 16.1966C15.9298 15.8098 16.212 15.4902 16.5781 15.4396L16.6798 15.4327H19.1798ZM20.1658 7.30561H5.68799C5.04078 7.30561 4.50845 7.80659 4.44444 8.44859L4.43799 8.57876L4.43699 10.3347H21.415L21.4158 8.57876C21.4158 7.91956 20.9239 7.37738 20.2936 7.31218L20.1658 7.30561Z"
                                    fill="#888EA8"
                                />
                            </svg>
                        </div>
                        <h1 className="w-full text-[20px] font-semibold text-h_dark dark:text-white-light">Supplier refund</h1>
                    </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center   gap-4 md:mt-0">
                    <div className="flex ">
                        <i className="mx-2 cursor-pointer">{back_svg}</i>
                        <i className="mx-2 cursor-pointer">{settings_svg}</i>
                        <i className="mx-2 cursor-pointer">{helpline_svg}</i>
                        <i className="mx-2 cursor-pointer">
                            <Dots_svg />
                        </i>
                        <i className="mx-2 cursor-pointer">
                            <Cross_svg color={'#D25747'} />
                        </i>
                    </div>
                </div>
            </div>
        </div>
    );
}
