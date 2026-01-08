import get_current_company from '@/books-utilities/utils/actions/current_company';
import Step1 from '@/settings-utils/accountdetailscomp/Step1';
import Step2 from '@/settings-utils/accountdetailscomp/Step2';
import React from 'react';

export default async function page() {
    const orgData = await get_current_company();
//    console.log(orgData)
    
    return (
        <div className=''>
            <Step1 organization={orgData} />
            <Step2 />
        </div>
    );
}
