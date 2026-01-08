import React from 'react';
import Filters from '@/sync-utils/integrations/Filters';
import FiltersAndSearch2 from '@/sync-utils/integrations/FiltersAndSearch2';
import Head from '@/sync-utils/integrations/Head';
import SyncSidebar from '@/sync-utils/SyncSidebar';
import { adfin_user_active } from '@/console-utilities/utils/URLS/BackendEndPoints';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import axios from 'axios';
import get_current_company from '@/books-utilities/utils/actions/current_company';

async function fetchActiveStatusForAdfin() {
    try {
        const currentOrg = await get_current_company();
        const tenantId = currentOrg?.tenantid_from_console || null;

        const response = await axios.get(`${process.env.NEXT_PUBLIC_PAY_BACKEND_URL}${adfin_user_active}/${tenantId}`);

        if (response?.data?.success) {
            return response?.data?.payload?.message;
        }
    } catch (error) {
        console.error('Error fetching active status:', error);
        return null;
    }
}

export default async function page() {
    var activeStatus = await fetchActiveStatusForAdfin();

    return (
        <div className="pb-8">
            <div className=" mt-6  px-6">
                {/* <SyncSidebar /> */}
                <div className="w-full">
                    <Head />
                    <FiltersAndSearch2 />
                    <Filters activeStatus={activeStatus} />
                </div>
            </div>
        </div>
    );
}
