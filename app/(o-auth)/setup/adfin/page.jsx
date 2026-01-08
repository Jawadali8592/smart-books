import get_current_company from '@/books-utilities/utils/actions/current_company';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import AdfinStepScreen from '@/sync-utils/integrations/setup/AdfinStepScreen';
import React from 'react';

const page = async () => {
    const currentOrg = await get_current_company();
    // console.log(currentOrg)
    const tenantId = currentOrg?.tenantid_from_console || null;
    const orgId = currentOrg?.id || null;
    // console.log(tenantId)
    return (
        <>
            <AdfinStepScreen tenantId={tenantId} orgId={orgId} />
        </>
    );
};

export default page;
