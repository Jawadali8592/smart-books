import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { report_cash_flow_api_path } from '@/books-utilities/utils/paths/Backend_paths';

import BALANCESHEETACCOUNT from '@/insightsutils/BALANCESHEETACCOUNT';
import BASICACCURALSECTION from '@/insightsutils/BASICACCURALSECTION';
import BUSSINESSOVERVIEW from '@/insightsutils/BUSSINESSOVERVIEW';
import CASHFLOWREPORTS from '@/insightsutils/CASHFLOWREPORTS';
import FILTER from '@/insightsutils/FILTER';
import NAME from '@/insightsutils/NAME';
import PROFITLOSSHEADER from '@/insightsutils/PROFITLOSSHEADER';


export default async function page({ params, searchParams }) {
    const org_id = params['org-id'];
    let query = { org_id: org_id };
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }

    let report_cash_flow;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${report_cash_flow_api_path}`, { ...query, ...queryParams });
        report_cash_flow = data?.payload;
        // console.log(data);
    } catch (error) {
        console.log(error.message);
    }
    let searchParamsString = (new URLSearchParams(queryParams).toString()) || '';

    return (
        <div className="mx-auto max-w-[1400px]  px-10">
            <PROFITLOSSHEADER pageTitle="Cash Flow Statement" />
            <div className="bg-white p-6 shadow-signshadow dark:bg-black ">
                <BUSSINESSOVERVIEW text="Cash Flow Statement" />
                
                 <div className='mt-4'>

                <BASICACCURALSECTION />
                 </div>
                
                
                {/* <FILTER /> */}
                <PDFWrapper pdfName="MyComponent.pdf">
                    <NAME pagehead="Cash Flow Statement" />
                    <div className="w-full overflow-x-auto">
                        <div className="min-w-[1000px]">
                            <CASHFLOWREPORTS report={report_cash_flow} searchParams={searchParamsString} />
                        </div>
                    </div>
                </PDFWrapper>
            </div>
        </div>
    );
}
