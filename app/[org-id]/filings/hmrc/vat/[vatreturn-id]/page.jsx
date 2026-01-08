import Unfiled_vat_summary_details_view_main from '@/filings-utilities/components/hmrc/VatFilings/Unfiled_vat_return_summary/Unfiled_vat_summary_detail/Unfiled_vat_summary_details_view_main';
import React from 'react';

const page = ({ params }) => {
    const vatreturn_id = params['vatreturn-id'];

    return (
        <>
        <div className='m-3'>

            <Unfiled_vat_summary_details_view_main vatreturn_id={vatreturn_id} />
        </div>
        </>
    );
};

export default page;
