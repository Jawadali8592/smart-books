import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { openingbalancesvg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Edit_or_del_opening_balances from '@/books-utilities/components/opening-balances/details/Edit_or_del_opening_balances';
import ListOpeningBalances_main from '@/books-utilities/components/opening-balances/details/ListOpeningBalances_main';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import { get_opening_balance_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import IconEdit from '@/components/icon/icon-edit';
import Link from 'next/link';
import React from 'react';

const page = async () => {
    let opening_balances = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_opening_balance_api_path}`);
        opening_balances = data?.payload;
        // console.log(expenses);
    } catch (error) {
        console.log(error.message);
    }
    console.log(opening_balances);
    if (!opening_balances) {
        return (
            <div className="m-6 rounded-[6px] bg-white shadow-md  dark:bg-black dark:text-dark-light">
                {/* <Resource_not_found /> */}
                <div className="flex min-h-screen  items-center justify-center px-4">
                    <div className="mx-auto max-w-[800px] text-center">
                        <div className=" mx-auto w-fit">{openingbalancesvg}</div>

                        <h2 className="mb-4 mt-6 text-[14px] font-[600]">You're All Set! Start Adding Your Opening Balance</h2>
                        <p className="mb-8 text-center text-[14px] text-[#667085]">
                            Add an opening balance to reflect the outstanding amount a customer owes or you owe to a vendor before using SmartBooks.
                            <br />
                            This helps keep your account history accurate.
                        </p>

                        <div className="mx-auto w-fit">
                            <DynamicLinkCover link={`edit`}>
                                <button className="btn btn-primary gap-2">
                                    <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M15 10H10M10 10H5M10 10V5M10 10V15" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.9375" />
                                    </svg>
                                    Create Opening Balances
                                </button>
                            </DynamicLinkCover>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className=" rounded-[6px] bg-white p-4 dark:bg-black">
                <div className="flex items-center justify-between py-3">
                    <div>
                        <h1 className="text-[18px] font-bold">Opening Balances</h1>
                        <p className="mt-1 text-sm text-primary">Migration Date : {convert_date(opening_balances[0]?.migration_date)}</p>
                    </div>
                    <Edit_or_del_opening_balances data={opening_balances[0]} />
                </div>

                <ListOpeningBalances_main payload={opening_balances[0]} />
            </div>
        </div>
    );
};

export default page;
