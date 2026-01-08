import React from 'react';

const VATReport = () => {
    const report = [
        {
            name: 'box1',
            description: 'VAT due in the period on sales and other outputs',
            // list: [Array],
            amount: 50,
        },
        {
            name: 'box2',
            description: 'VAT due from you (but not paid) on acquisitions of goods made in Northern Ireland from EU Member States',
            amount: 0,
        },
        { name: 'box3', description: 'Total VAT due', amount: 50 },
        {
            name: 'box4',
            description: 'VAT reclaimed in the period on purchases and other inputs (including acquisitions in Northern Ireland from EU member states)',
            // list: [Array],
            amount: 40,
        },
        {
            name: 'box5',
            description: 'VAT payable or reclaimable',
            amount: 10,
        },
        {
            name: 'box6',
            description: '',
            // list: [Array],
            amount: 210.83100000000002,
        },
        { name: 'box7', description: '', list: [Array], amount: 500 },
    ];
    return (
        <div className=" min-h-screen bg-gray-50">
            <div className="mx-auto max-w-4xl rounded-lg bg-white p-6 shadow-md">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">VAT Number 434564001</h2>
                        <div className="mt-2 flex items-center">
                            <div className="mx-3 rounded-md bg-success-light px-4 py-2 dark:bg-success-dark-light">Filed</div>•<div className="mx-3">07 Aug 2024, 3:46pm GMT</div>•
                            <div className="mx-3">Accrual</div>• <div className="mx-3">Quarterly</div>
                            <span className="text-blue-500 mx-3">Late claims included</span>
                        </div>
                    </div>
                    <div className="rounded bg-green-500 px-3 py-1 text-sm font-semibold text-white">Filed</div>
                </div>

                {/* VAT Calculations Section */}
                <div className="mt-6">
                    <h3 className="text-lg font-semibold text-gray-800">VAT Calculations</h3>
                    <div className="mt-4 space-y-4">
                        {/* {report} */}
                        {report.map((box, index) => (
                           <div className="flex items-center justify-between">
                           <div className="flex items-center space-x-3">
                               <div className="rounded bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-800 capitalize">{box?.name}</div>
                               <p className="text-gray-700">{box.description || ''}</p>
                           </div>
                           <p className="font-medium text-gray-800">{box.amount.toFixed(2)}</p>
                       </div>
                        ))}
                       
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VATReport;
