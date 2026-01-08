'use client';
import { useSearchParams } from 'next/navigation';
import React from 'react';
import { filledTick, NotFilledTick } from '../global/SVGS/AllSvgs';

const StepCountsCreateOrg = () => {
    const searchParams = useSearchParams();
    let step = searchParams.get('step') ?? 1;
    return (
        <>
            {step >= 1 && (
                <div className="mx-auto m flex w-full flex-col py-1 md:w-[400px]">
                    <div className="mb-3 dark:text-dark-light flex items-center justify-between text-[14px] font-semibold">
                        <span>Organisation Details </span>
                        <span>Additional Info</span>
                        <span>Review & Confirm</span>
                    </div>

                    <div className="flex items-center px-4">
                        <div className="relative ">{step >= 1 ? filledTick : NotFilledTick}</div>
                        <div className="border-Dark-Light h-fit w-full border "></div>
                        <div className="relative ">{step >= 2 ? filledTick : NotFilledTick}</div>

                        <div className="border-Dark-Light h-fit w-full border "></div>
                        <div className="relative ">{step >= 3 ? filledTick : NotFilledTick}</div>
                    </div>
                </div>
            )}
        </>
    );
};

export default StepCountsCreateOrg;
