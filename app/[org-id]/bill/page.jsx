import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_org_profit_loss_chart_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import BillHeader from '@/components/bill-utils/BillHeader';
import MainformBill from '@/components/bill-utils/MainformBill';
import React from 'react';

export default async function page() {
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_org_profit_loss_chart_api_path}`);
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
    return (
        <div>
          bill
            {/* <BillHeader/>
      <MainformBill/> */}
        </div>
    );
}
