import React from 'react';
import DynamicTable from '../table/DynamicTable';

const TaxReports = ({ report }) => {
    // console.log(report);

    return (
        <div className="p-6">
            <div className="    ">
                {report?.map((box, index) => (
                    <div key={index}>
                        {/* Main row - always gray background for box names */}
                        <div className="flex items-center justify-between px-4 py-5 border-b border-gray-200 dark:border-gray-600 bg-gray-100 dark:bg-gray-700">
                            <div className="flex items-center space-x-2">
                                <span className="text-sm font-semibold capitalize  ">
                                    {box.name}
                                </span>
                                <span className="text-sm font-[600]">
                                  {box.description && (
                                    <>
                                    -
                                    </>
                                  )} {box.description || ''}
                                </span>
                            </div>
                            <span className="text-sm font-[600] ">
                                £{box.amount.toFixed(2)}
                            </span>
                        </div>

                        {/* Sub-items with consistent indentation */}
                        {/* {box.list && box.list.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between px-4 py-5 border-b border-gray-100 dark:border-gray-600 bg-white dark:bg-gray-800">
                                <span className="text-sm font-[600]">
                                    {item.description}
                                </span>
                                <span className="text-sm font-medium ">
                                    £{item.total.toFixed(2)}
                                </span>
                            </div>
                        ))} */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TaxReports;