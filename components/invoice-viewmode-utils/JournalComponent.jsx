import React from 'react';

export default function JournalComponent() {
    const items = [
        {
            id: 1,
            title: 'Account',
            quantity: 1,
            price: '120',
            amount: '120',
        },
        {
            id: 2,
            title: 'Debit',
            quantity: 1,
            price: '230',
            amount: '230',
        },
        {
            id: 3,
            title: 'Credit',
            quantity: 1,
            price: '405',
            amount: '405',
        },
    ];

    return (
        <div className="p-4">
            <div className="w-fit border-b border-primary font-semibold text-primary">Journal</div>

            <div className="mt-4 text-[12px] text-[#837E86]">
                Amount is display in your base currency <span className="bg-success px-1 text-[10px] text-white ">GBP</span>
            </div>

            <div className="mt-5 grid grid-cols-8">
                <div className="col-span-4">
                    <h2 className="text-[14px] font-bold">Account</h2>
                </div>
                <div className="col-span-2">
                    <h2 className="text-[14px] font-bold">Debit</h2>
                </div>
                <div className="col-span-2">
                    <h2 className="text-[14px] font-bold">Credit</h2>
                </div>
            </div>
            <div className="mt-2 w-full border-t"></div>

            <div className="grid grid-cols-8">
                <div className="col-span-4">
                    <h2 className="mt-2">Account Receivable</h2>
                    <h2 className="mt-2">Sales</h2>
                </div>
                <div className="col-span-2">
                    <h2 className="mt-2">50.00</h2>
                    <h2 className="mt-2">S0.00</h2>
                </div>
                <div className="col-span-2">
                    <h2 className="mt-2">50.00</h2>
                    <h2 className="mt-2">0.00</h2>
                </div>
            </div>
            <div className="mt-2 w-full border-t"></div>

            <div className="grid grid-cols-8">
                <div className="col-span-4"></div>
                <div className="col-span-2">
                    <h2 className="mt-2 text-[14px] font-bold">50.00</h2>
                </div>
                <div className="col-span-2">
                    <h2 className="mt-2 text-[14px] font-bold">50.00</h2>
                </div>
            </div>
        </div>
    );
}
