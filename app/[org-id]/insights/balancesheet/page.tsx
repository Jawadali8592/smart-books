import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { report_balance_sheet_api_path, report_trial_balance_api_path } from '@/books-utilities/utils/paths/Backend_paths';

import BALANCESHEETACCOUNT from '@/insightsutils/BALANCESHEETACCOUNT';
import BASICACCURALSECTION from '@/insightsutils/BASICACCURALSECTION';
import BUSSINESSOVERVIEW from '@/insightsutils/BUSSINESSOVERVIEW';
import FILTER from '@/insightsutils/FILTER';
import NAME from '@/insightsutils/NAME';
import PROFITLOSSHEADER from '@/insightsutils/PROFITLOSSHEADER';

import React from 'react';

export default async function page({ params, searchParams }) {
    const org_id = params['org-id'];
    let query = { org_id: org_id };
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }
    let report_balance_sheet;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${report_balance_sheet_api_path}`, { ...query, ...queryParams });
        report_balance_sheet = data?.payload;
        // console.log(data);
    } catch (error) {
        console.log(error.message);
    }
    let searchParamsString = (new URLSearchParams(queryParams).toString()) || '';

    return (
        <div className="mx-auto max-w-[1400px]  px-10">
            <PROFITLOSSHEADER pageTitle=" Balance Sheet" />
            <div className="bg-white p-6 shadow-signshadow dark:bg-black ">
                <BUSSINESSOVERVIEW text="Balance Sheet" />
                
                 <div className='mt-4'>

                <BASICACCURALSECTION />
                 </div>
                
                {/* <FILTER /> */}
             
                <PDFWrapper pdfName="MyComponent.pdf">
                    <NAME pagehead="Balance Sheet" />
                    <div className="w-full overflow-x-auto">
                        <div className="min-w-[1000px]">
                            <BALANCESHEETACCOUNT report={report_balance_sheet} searchParams={searchParamsString}/>
                        </div>
                    </div>
                </PDFWrapper>
            </div>
        </div>
    );
}
