import { report_tax_details_api_path, vat_report_details_api_path } from '@/books-utilities/utils/paths/Backend_paths';

import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';
import BUSSINESSOVERVIEW from '@/insightsutils/BUSSINESSOVERVIEW';

import NAME from '@/insightsutils/NAME';
import PROFITLOSSHEADER from '@/insightsutils/PROFITLOSSHEADER';
import TaxReports from '@/insightsutils/Tax_reports/TaxReports';


import VATACCURAL from '@/insightsutils/VATACCURAL';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';

export default async function page({ params , searchParams }) {
    const org_id = params['org-id'];
    let query = { org_id: org_id };
     let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }


    let report_tax_details;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${vat_report_details_api_path}`, { ...query, ...queryParams });
        report_tax_details = data?.payload;
        // console.log(data);
    } catch (error) {
        console.log(error.message);
    }


    return (
        <div className="mx-auto max-w-[1400px]  px-10">
            <PROFITLOSSHEADER  pageTitle="  VAT Calculation Summary" />
            <div className="bg-white dark:bg-black p-6 shadow-signshadow ">
                <BUSSINESSOVERVIEW name='Tax' text="VAT Calculation Summary" showall={false} />
                <VATACCURAL />
                <PDFWrapper pdfName="MyComponent.pdf">
                    <NAME date="VAT Registration Number  : 15665165161" pagehead="VAT Calculation Summary" />
                    <div className="w-full overflow-x-auto">
                        <div className="min-w-[1000px]">
                            {/* <Fetch_taxes/> */}
                            <TaxReports report={report_tax_details} />
                        </div>
                    </div>
                </PDFWrapper>
            </div>
        </div>
    );
}
