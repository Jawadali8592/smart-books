import React from 'react';
import { all_expenses_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import BUSSINESSOVERVIEW from '@/insightsutils/BUSSINESSOVERVIEW';
import EXPENSEDETAILSACCURALSECTION from '@/insightsutils/EXPENSEDETAILSACCURALSECTION';

import FILTEREXPENSEDETAILS from '@/insightsutils/FILTEREXPENSEDETAILS';
import NAME from '@/insightsutils/NAME';
import PROFITLOSSHEADER from '@/insightsutils/PROFITLOSSHEADER';

import EXPENSEDETAILSREPORTS from '@/insightsutils/EXPENSEDETAILSREPORTS';

import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';

export default async function page({ params, searchParams }) {
    const org_id = params['org-id'];
    let query = { org_id: org_id };
    let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }

    let expense_details;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${all_expenses_api_path}`, { ...query, ...queryParams });
        expense_details = data?.payload?.expenses;
    } catch (error) {
        console.log(error.message);
    }

    return (
        <div className="mx-auto max-w-[1400px]  px-10">
            <PROFITLOSSHEADER pageTitle="Expense Details" />
            <div className="bg-white dark:bg-black p-6 shadow-signshadow ">
                <BUSSINESSOVERVIEW name='Purchases & Expenses' text="Expense Details" />
                
                 <div className='mt-4'>

                
                <EXPENSEDETAILSACCURALSECTION />
                 </div>
                
                
                <FILTEREXPENSEDETAILS />
                
                
                <PDFWrapper pdfName="MyComponent.pdf">
                    <NAME pagehead="Expense Details" />
                    <div className="w-full overflow-x-auto">
                        <div className="min-w-[1000px]">
                            <EXPENSEDETAILSREPORTS report={expense_details} />
                        </div>
                    </div>
                </PDFWrapper>
            </div>
        </div>
    );
}
