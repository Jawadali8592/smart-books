'use client';
import moment from 'moment';
import { useSearchParams } from 'next/navigation';
import React from 'react';

const Account_info = ({ AccountName }) => {
    const searchParams = useSearchParams();
    const datesPeriods = searchParams.get('createdAt') || searchParams.get('daterange') ;
    const report_basis = searchParams.get('report_basis');

    const getDatesfn = () => {
        if (datesPeriods) {
            const arr = datesPeriods.split(',');
            const date1 = arr[0] ? moment(arr[0]).format('DD/MM/YYYY') : '';
            const date2 = arr[1] ? moment(arr[1]).format('DD/MM/YYYY') : '';
            return `${date1} To ${date2}`;
        } else {
            return '';
        }
    };
    const getBasis = () => {
        if (report_basis) {
            const arr = report_basis.split(',');
            const basis = arr[0] || '';
            return `${basis}`;
        } else {
            return '';
        }
    };

    // console.log(datesPeriods);
    // console.log(report_basis);
    return (
        <div className="mt-3 flex w-full flex-col items-center justify-center gap-2">
            <h1 className="text-lg font-semibold dark:text-dark-light">Account Transactions</h1>
            <span className="text-Black-Light capitalize dark:text-dark-light">Basis : {getBasis()}</span>
            <h2 className="text-Black-Light dark:text-dark-light">{AccountName || ''}</h2>
            <span className="dark:text-dark-light">{getDatesfn() ? `From ${getDatesfn()}` : ''}</span>
        </div>
    );
};

export default Account_info;
