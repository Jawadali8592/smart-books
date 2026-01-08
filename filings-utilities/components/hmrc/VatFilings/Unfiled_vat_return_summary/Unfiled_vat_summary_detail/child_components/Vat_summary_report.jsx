import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { vat_report_details_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import TaxReports from '@/insightsutils/Tax_reports/TaxReports';
import React from 'react';
import SubmitForFiling from './SubmitForFiling';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';

const Vat_summary_report = async ({ vat_return }) => {
    let query = { datarange: `${vat_return.start_date},${vat_return.end_date}` };
    let report_tax_details;
    let method;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${vat_report_details_api_path}`, query);
        report_tax_details = data?.payload;
        method = data?.vatAccountingBasis;

        // console.log(data);
    } catch (error) {
        console.log(error.message);
    }
    // console.log(report_tax_details)
    if (Array.isArray(report_tax_details) && report_tax_details.length == 0) {
        return <No_user_listings_component msg={"Vat report does'nt exist ...try changing filters"} />;
    }


    return (
        <>
            <div>
                <div className= 'w-full flex justify-center p-6 mx-auto'>
                <h1 className='mx-auto capitalize'>Accounting Basis : {method[0] || ''}</h1>
                </div>
                <TaxReports report={report_tax_details} />
                <div className="mx-10 mb-10">
                    <SubmitForFiling vat_return={vat_return} report={report_tax_details} />
                </div>
            </div>
        </>
    );
};

export default Vat_summary_report;
