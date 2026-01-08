'use client';
import React, { useState } from 'react';

const ChartOfAccounts_Rows = ({ obj, index, onAmountChange, ontypeChange, onUpdateArray }) => {

    const [debit, setDebit] = useState('');
    const [credit, setCredit] = useState('');

    const handleDebitChange = (e) => {
        const value = e.target.value;
        setDebit(value);
        setCredit(''); // Clear credit if debit is updated
        ontypeChange('debit');
        onAmountChange(parseFloat(value) || 0);
        onUpdateArray(obj, false, parseFloat(value) || 0); // Update the array
    };

    const handleCreditChange = (e) => {
        const value = e.target.value;
        setCredit(value);
        setDebit(''); // Clear debit if credit is updated
        ontypeChange('credit');
        onAmountChange(parseFloat(value) || 0);
        onUpdateArray(obj, true, parseFloat(value) || 0); // Update the array
    };

    return (
        <>
            <div key={index} className="mt-5 grid min-w-[750px] max-w-[800px] grid-cols-4 items-center gap-4 lg:mt-8">
                <p>{obj.account_name}</p>
                <p>{obj?.balance || ''}</p>
                <input className="form-input w-full max-w-[140px] cursor-pointer" type="number" value={debit} onChange={handleDebitChange} placeholder="" />
                <input className="form-input w-full max-w-[140px] cursor-pointer" type="number" value={credit} onChange={handleCreditChange} placeholder="" />
            </div>
        </>
    );
};

export default ChartOfAccounts_Rows;
