import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { report_trial_balance_api_path } from '@/books-utilities/utils/paths/Backend_paths';

import BASICACCURALSECTION from '@/insightsutils/BASICACCURALSECTION';
import BUSSINESSOVERVIEW from '@/insightsutils/BUSSINESSOVERVIEW';
import FILTER from '@/insightsutils/FILTER';
import NAME from '@/insightsutils/NAME';
import PROFITLOSSHEADER from '@/insightsutils/PROFITLOSSHEADER';
import TRAILBALANCEREPORT from '@/insightsutils/TRAILBALANCEREPORT';

import React from 'react';

export default async function page({ params , searchParams}) {
    const org_id = params['org-id'];
    let query = { org_id: org_id };
      let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }

    let report_trial_balance;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${report_trial_balance_api_path}`, { ...query, ...queryParams });
        report_trial_balance = data?.payload;
        // console.log(data);
    } catch (error) {
        console.log(error.message);
    }
    let searchParamsString = (new URLSearchParams(queryParams).toString()) || '';

    return (
        <div className="mx-auto max-w-[1400px]  px-10">
            <PROFITLOSSHEADER pageTitle=" Trial Balance" />
            <div className="bg-white p-6 shadow-signshadow dark:bg-black ">
                <BUSSINESSOVERVIEW name="Accountant" text="Trial Balance" />

                <div className="mt-4">
                    <BASICACCURALSECTION />
                </div>

                {/* <FILTER /> */}
                <PDFWrapper pdfName="MyComponent.pdf">
                    <NAME pagehead="Trial Balance" />
                    <div className="w-full overflow-x-auto">
                        <div className="min-w-[1000px]">
                            <TRAILBALANCEREPORT report={report_trial_balance} searchParams={searchParamsString} />
                        </div>
                    </div>
                </PDFWrapper>
            </div>
        </div>
    );
}
