import React from 'react';
import { back_svg, helpline_svg, invoicesvg, settings_svg, shareIcon } from '../../global/SVGS/AllSvgs';
import Dots_svg from '../../global/Special_svgs/Dots_svg';
import Cross_svg from '../../global/Special_svgs/Cross_svg';

const Header = () => {
    return (
        <>
            <div className='border-b border-slate-300 flex items-center justify-between py-2'>
            <div className=" flex w-[99%] flex-wrap items-center justify-center  p-2 px-2 md:mx-4 md:w-[97%] md:flex-nowrap md:justify-between">
                <div className="flex items-center gap-1">
                    <div>{invoicesvg}</div>
                    <h1 className="w-full text-[20px] font-semibold text-h_dark dark:text-white-light">New Invoice</h1>
                </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center  gap-4 md:mt-0">
                {/* <h1 className=" text-[18px] text-h_dark dark:text-white-light md:text-[25px]">New Invoice</h1>
                <div className="flex  items-center justify-center gap-4">
                    <div className=" flex items-center gap-3 ">
                        <span className="flex items-center gap-3">
                            Get paid faster!
                            {shareIcon}
                        </span>
                        <img src="/books/images/payments.png" className="w-[200px] " alt="" />
                    </div>
                    <div className="flex flex-wrap">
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
                </div> */}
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
        </>
    );
};

export default Header;
