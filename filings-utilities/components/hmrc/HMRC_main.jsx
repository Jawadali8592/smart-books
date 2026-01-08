import React from 'react';
import PagesHeader_template from '../PagesHeader/PagesHeader_template';


import { get_connection_with_hmrc_api_path, tax_filings_settings_api_base_path, vat_report_details_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Tab from './Tab';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import VATReport from './VATReport';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import Link from 'next/link';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { filings_settings_page_path } from '@/books-utilities/links/ALL_links';

const HMRC_main = async ({ org_id }) => {
    let tax_settings = undefined;
    let notFound = false;
    try {
        const data = await get_api_template(`${process.env.BACKEND_URL}${tax_filings_settings_api_base_path}`);
        tax_settings = data;
    } catch (error) {
        if (error.message.includes('404')) {
            notFound = true;
        }
        console.log(error.message);
    }

    if (notFound) {
        return (
            <>
                <div className="m-auto flex items-center justify-center text-center h-screen ">
                    <h1 className="text-2xl my-auto">
                        Please create Tax Settings in{' '}
                        <span>
                            <DynamicLinkCover className={'text-primary'} link={filings_settings_page_path} applybaseurl={true}>
                                MTD Settings.
                            </DynamicLinkCover>
                        </span>
                    </h1>
                </div>
            </>
        );
    }
    // console.log(tax_settings);
    if (!tax_settings) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }

    return (
        <div className="p-6">
            <PagesHeader_template />
            <div className="">
                {/* paste components here */}
                <Tab tax_settings={tax_settings?.payload} />
            </div>
        </div>
    );
};

export default HMRC_main;
