'use client';

import current_company_hook from '@/books-utilities/context/current_company_states';
import moment from 'moment';
import { useSearchParams } from 'next/navigation';

export default function NAME({ pagehead = '' , date="VAT Registration Number  : 15665165161" }) {
    const { current_company } = current_company_hook();
    const searchParams = useSearchParams();
    const datesPeriods = searchParams.get('createdAt') || searchParams.get('daterange');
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

    return (
        <div>
            {' '}
            <div className="mt-[30px] text-center text-[14px] font-medium dark:text-dark-light">
                <h4 className="text-[14px] font-[500]">{current_company?.name || ''}</h4>
                <h3 className="mt-3 text-[24px] font-semibold">{pagehead}</h3>
                <p className="mt-3 text-Black-Light capitalize dark:text-dark-light">Basis : {getBasis()}</p>
                <p className="dark:text-dark-light mt-2">{getDatesfn() ? `From ${getDatesfn()}` : ''}</p>
            </div>
        </div>
    );
}
