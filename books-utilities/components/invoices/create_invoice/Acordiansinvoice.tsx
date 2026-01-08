'use client';
import AnimateHeight from 'react-animate-height';
import { useState } from 'react';
import Tab1 from './Ancordiantabsdata/Tab1';
import Tab2 from './Ancordiantabsdata/Tab2';
import Tab3 from './Ancordiantabsdata/Tab3';

export default function Acordiansinvoice() {
    const [active, setActive] = useState<string>('1');
    const togglePara = (value: string) => {
        setActive((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    return (
        <div className="mb-5 w-full bg-white dark:bg-dark ">
            <div className="mt-6 space-y-2 font-semibold">
                <div className="rounded-[6px] border border-[#d3d3d3] dark:border-[#1b2e4b]">
                    <button type="button" className={`flex w-full items-center p-3 text-white-dark dark:bg-[#1b2e4b] ${active === '1' ? '!text-primary' : ''}`} onClick={() => togglePara('1')}>
                        Payment Collection
                        <div className={`ltr:ml-auto rtl:mr-auto ${active === '1' ? 'rotate-180' : ''}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 15 14" fill="none">
                                <path d="M11.8281 4.8125L7.45312 9.1875L3.07812 4.8125" stroke="#888EA8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </button>
                    <div>
                        <AnimateHeight duration={300} height={active === '1' ? 'auto' : 0}>
                            <div className="space-y-2 border-t border-[#d3d3d3] p-4 text-[13px] text-white-dark dark:border-[#1b2e4b]">
                                {/* <Tab1 /> */}
                            </div>
                        </AnimateHeight>
                    </div>
                </div>
                <div className="mt-4 rounded-[6px] border border-[#d3d3d3] dark:border-[#1b2e4b] ">
                    <button type="button" className={`flex w-full items-center p-3 text-white-dark dark:bg-[#1b2e4b] ${active === '2' ? '!text-primary' : ''}`} onClick={() => togglePara('2')}>
                        Distribution
                        <div className={`ltr:ml-auto rtl:mr-auto ${active === '2' ? 'rotate-180' : ''}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 15 14" fill="none">
                                <path d="M11.8281 4.8125L7.45312 9.1875L3.07812 4.8125" stroke="#888EA8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </button>
                    <div>
                        <AnimateHeight duration={300} height={active === '2' ? 'auto' : 0}>
                            <div className="border-t border-[#d3d3d3] p-4 text-[13px] dark:border-[#1b2e4b]">
                                {/* <Tab2 /> */}
                            </div>
                        </AnimateHeight>
                    </div>
                </div>
                <div className="mt-4 rounded-[6px] border border-[#d3d3d3] dark:border-[#1b2e4b]">
                    <button type="button" className={`flex w-full items-center p-3 text-white-dark dark:bg-[#1b2e4b] ${active === '3' ? '!text-primary' : ''}`} onClick={() => togglePara('3')}>
                        More Options
                        <div className={`ltr:ml-auto rtl:mr-auto ${active === '3' ? 'rotate-180' : ''}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 15 14" fill="none">
                                <path d="M11.8281 4.8125L7.45312 9.1875L3.07812 4.8125" stroke="#888EA8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </button>
                    <div>
                        <AnimateHeight duration={300} height={active === '3' ? 'auto' : 0}>
                            <div className="border-t border-[#d3d3d3] p-4 text-[13px] dark:border-[#1b2e4b]">
                                <Tab3 />
                            </div>
                        </AnimateHeight>
                    </div>
                </div>
            </div>
        </div>
    );
}
