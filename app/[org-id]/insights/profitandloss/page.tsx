import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { report_profit_loss_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import PROFITANDLOSS from '@/insightsutils/PROFITANDLOSS';
import { insight_get_api_template } from '@/insightsutils/utils/APIS/GET_API/get_api_template_file';
import React from 'react';

const page = async ({ params , searchParams}) => {
    const org_id = params['org-id'];
    let query = { org_id: org_id };
     let queryParams = searchParams;
    if (Object.keys(searchParams).length == 0) {
        queryParams = '';
    }

    let report_profit_loss;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${report_profit_loss_api_path}`, {...query , ...queryParams});
        report_profit_loss = data?.payload;
        // console.log(data);
    } catch (error) {
        console.log(error.message);
    }
    // console.log(JSON.stringify(report_profit_loss, null, 2));
    let searchParamsString = (new URLSearchParams(queryParams).toString()) || '';

    return (
        <div className="mx-auto mb-10  max-w-[1400px] px-10">
            <PROFITANDLOSS report={report_profit_loss} searchParams={searchParamsString} />
        </div>
    );
};

export default page;
