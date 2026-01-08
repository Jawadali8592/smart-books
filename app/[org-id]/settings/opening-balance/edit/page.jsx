import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import CheckList from '@/books-utilities/components/opening-balances/CheckList';
import DataEntryComponent from '@/books-utilities/components/opening-balances/DataEntryComponent';
import GlobalHearder from '@/books-utilities/components/opening-balances/GlobalHearder';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_chart_of_accounts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Link from 'next/link';
import React from 'react';

const page = async () => {
    let chartofaccounts = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_chart_of_accounts_api_path}`);
        chartofaccounts = data?.payload?.chartofaccounts;
        // console.log(expenses);
    } catch (error) {
        console.log(error.message);
    }
    // console.log(chartofaccounts)
    if (!chartofaccounts) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }
    return (
        <div className='p-6'>
            <div className="flex pb-6  justify-end ">
                {/* <ul className="flex space-x-2 rtl:space-x-reverse">
                    <li>
                        <Link href="#" className="text-primary hover:underline">
                            Organization
                        </Link>
                    </li>
                    <li className="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
                        <span>Profile</span>
                    </li>
                </ul> */}
                <DynamicLinkCover link={"/home"} applybaseurl={true} className={""}>


                <button type="button" className="btn btn-danger btn-sm">
                    Close Settings
                </button>
                </DynamicLinkCover>
            </div>
            <div className="pb-6">
                <GlobalHearder text={'Opening Balances'} />
            </div>
            <div className="mb-6">
                <CheckList />
            </div>
            <div className="">
                <DataEntryComponent chartofaccounts={chartofaccounts} />
            </div>
        </div>
    );
};

export default page;
