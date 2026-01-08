import React from 'react';
import Vat_summary_header from './child_components/Vat_summary_header';
import Vat_summary_report from './child_components/Vat_summary_report';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { tax_filings_settings_api_base_path, vat_returns_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import get_current_company from '@/books-utilities/utils/actions/current_company';

const Unfiled_vat_summary_details_view_main = async ({ vatreturn_id }) => {

    let vat_return = undefined;
    let tax_settings = undefined;
    try {
        const taxSettingsData = await get_api_template(`${process.env.BACKEND_URL}${tax_filings_settings_api_base_path}`);
        tax_settings = taxSettingsData;
        let data = await get_api_template(`${process.env.BACKEND_URL}${vat_returns_api_path}${vatreturn_id ? `/${vatreturn_id}` : ''}`);
        vat_return = data?.payload?.vat_return;
        // console.log(expense)
    } catch (error) {
        console.log(error.message);
    }
    // const org = await get_current_company()
    // console.log(org)
    // console.log(tax_settings);
    // console.log(vat_return);

    return (
        <>
            <div className="w-full lg:w-[90%] panel m-1 p-1">
                <Vat_summary_header vat_return={vat_return} tax_settings={tax_settings}/>
                <Vat_summary_report vat_return={vat_return} />
            </div>
        </>
    );
};

export default Unfiled_vat_summary_details_view_main;
