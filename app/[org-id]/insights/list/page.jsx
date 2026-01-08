import REPORTS from '@/insightsutils/REPORTS';
import React from 'react';

export const metadata = {
    title: 'Reports | SmartBooks',
};

const page = async () => {
    //    const company = await get_current_company(3)
    //    console.log(company)
    return (
        <div>
            <REPORTS />
        </div>
    );
};

export default page;
