'use client';
import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const TotalReceivablesSkeletonLoader = () => {
    return (
        <div className="w-full  rounded-lg border border-gray-100 bg-white  shadow-sm">
            <div className="mb-5 flex items-center justify-between dark:text-white-light">
                <h5 className="cursor-pointer text-lg font-semibold ">Total Receivables</h5>
            </div>

            <div className="flex items-center">
                <div className="mr-4 ">
                    <Skeleton circle width={23} height={15} baseColor="#e0e0e0" highlightColor="#f0f0f0" />
                </div>

                <div className="flex w-full items-center justify-between ">
                    <div>
                        <div>
                            <Skeleton width={140} height={16} baseColor="#e0e0e0" highlightColor="#f0f0f0" />
                        </div>
                    </div>
                    <div>
                        <Skeleton width={60} height={16} baseColor="#e0e0e0" highlightColor="#f0f0f0" />
                    </div>
                </div>
            </div>

            <div className="pl-7">
                <Skeleton height={8} borderRadius={4} baseColor="#e0e0e0" highlightColor="#f0f0f0" />
            </div>

        </div>
    );
};

export default TotalReceivablesSkeletonLoader;
