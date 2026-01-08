import HMRC_main from '@/filings-utilities/components/hmrc/HMRC_main';
import React from 'react';

export const metadata = {
    title: 'VAT | SmartBooks',
};
const page = ({ params }) => {
    const org_id = params['org-id'];
    return (
        <>
            <HMRC_main org_id={org_id} />
        </>
    );
};

export default page;
