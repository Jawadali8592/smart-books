'use client';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import TopUpModal from '@/books-utilities/components/global/global_modals/TopUpModal';
import No_user_listings_component from '@/books-utilities/components/global/msg_components/No_user_listings_component';
import Dropdown from '@/components/dropdown';
import IconEye from '@/components/icon/icon-eye';
import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';
import IconLock from '@/components/icon/icon-lock';
import IconSettings from '@/components/icon/icon-settings';
import { ActionIcon, Group } from '@mantine/core';
import React from 'react';
import { useSelector } from 'react-redux';
import DeleteChartOfAccount from '../../child_components/delete_component/DeleteChartOfAccount';
import custom_router_hook from '@/books-utilities/context/custom_router';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { chart_of_accounts_page_path } from '@/books-utilities/links/ALL_links';
import { useRouter } from 'next/navigation';

const ListChartOfAccountsTable = ({ chartofaccounts }) => {
    const router = useRouter();
    const { start_routing } = custom_router_hook();
    const { main_url } = main_url_hook();
    if (Array.isArray(chartofaccounts) && chartofaccounts?.length == 0) {
        return (
            <>
                {/* <No_payments_view /> */}
                <No_user_listings_component msg={'No chart of accounts yet'} />
            </>
        );
    }
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const handleRowClick = (data) => {
        const path = main_url + chart_of_accounts_page_path + `/${data?.id || ''}`;
        start_routing(path, 'push');
    };

    const handleCheckboxChange = (event, rowId) => {
        console.log(`Checkbox in row ${rowId} is ${event.target.checked ? 'checked' : 'unchecked'}`);
    };

    const handleDropdownChange = (event, rowId) => {
        console.log(`Dropdown in row ${rowId} changed to ${event.target.value}`);
    };

    const tableData = chartofaccounts || [];

    return (
        <>
            <div className="table-responsive mb-5 mt-6 overflow-auto bg-white px-5 pb-10  dark:bg-black ">
                <table className="w-full min-w-[1000] bg-white dark:bg-black dark:text-dark-light">
                    <thead className="sticky top-0 z-20 bg-[#E0E6ED] dark:bg-dark">
                        <tr>
                            <th>
                                <svg height="25" width="25" fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M19.1774 3.52454H6.29736C5.63489 3.52638 5.00008 3.79037 4.53164 4.25881C4.0632 4.72725 3.79921 5.36206 3.79736 6.02454V18.9045C3.80104 19.5664 4.06561 20.2002 4.53366 20.6682C5.0017 21.1363 5.63546 21.4009 6.29736 21.4045H19.1774C19.8393 21.4009 20.473 21.1363 20.9411 20.6682C21.4091 20.2002 21.6737 19.5664 21.6774 18.9045V6.02454C21.6755 5.36206 21.4115 4.72725 20.9431 4.25881C20.4746 3.79037 19.8398 3.52638 19.1774 3.52454ZM9.40736 20.4045H6.29736C5.90035 20.4019 5.52034 20.243 5.2396 19.9623C4.95886 19.6816 4.79998 19.3016 4.79736 18.9045V6.02454C4.79736 5.62671 4.9554 5.24518 5.2367 4.96388C5.51801 4.68257 5.89954 4.52454 6.29736 4.52454H9.40736V20.4045ZM10.4074 4.52454H15.0674V20.4045H10.4074V4.52454ZM20.6774 18.9045C20.6747 19.3016 20.5159 19.6816 20.2351 19.9623C19.9544 20.243 19.5744 20.4019 19.1774 20.4045H16.0674V4.52454H19.1774C19.5752 4.52454 19.9567 4.68257 20.238 4.96388C20.5193 5.24518 20.6774 5.62671 20.6774 6.02454V18.9045Z"
                                        fill="currentColor"
                                    />
                                </svg>
                            </th>
                            <th>Account Name</th>
                            <th>Account Type</th>
                            <th className="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="overflow-y-auto">
                        {tableData.map((data) => {
                            return (
                                <>
                                    <tr key={data.id} className="cursor-pointer odd:bg-white-light/20 even:bg-white dark:odd:bg-black dark:even:bg-black">
                                        <td className="w-[15px]   px-4 py-2 ">
                                            {data.editable ? <input type="checkbox" className="form-checkbox" onChange={(event) => handleCheckboxChange(event, data)} /> : <IconLock />}
                                        </td>
                                        <td
                                            onClick={(e) => {
                                                handleRowClick(data);
                                            }}
                                        >
                                            <div className="whitespace-nowrap text-[14px]">{data?.account_name || ''}</div>
                                        </td>
                                        <td
                                            onClick={(e) => {
                                                handleRowClick(data);
                                            }}
                                        >
                                            {data?.main_account?.name || ''}
                                        </td>

                                        <td className="w-[15px] text-center">
                                            {data?.editable ? (
                                                <div className="dropdown">
                                                    <Dropdown offset={[0, 5]} placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`} button={<IconSettings />}>
                                                        <ul>
                                                            <li>
                                                                <DeleteChartOfAccount account={data} />
                                                            </li>
                                                        </ul>
                                                    </Dropdown>
                                                </div>
                                            ) : (
                                                <></>
                                            )}
                                        </td>
                                    </tr>
                                </>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default ListChartOfAccountsTable;
