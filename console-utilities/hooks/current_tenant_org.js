'use server';

import getpath from '@/books-utilities/utils/actions/get_path';
import get_tenant_organization from './get_tenant_orgs';
import { getOrgIdfromURL } from '@/books-utilities/utils/actions/org/OrgIdfromURL';

async function current_tenant_org() {
    try {
        const c_id = await getOrgIdfromURL()

        // Handle case where c_id is not found
        if (!c_id) {
            return { error: 'Invalid URL format or Organization ID not found' };
        }

        const res = await get_tenant_organization();

        // Check for errors in the response
        if (!res || !res?.data) {
            return { error: 'Failed to fetch organizations' };
        }

        // Use .find() for better readability
        const CurrentOrganization = res?.data?.find((org) => org?.id === c_id);

        // Handle case where the organization is not found
        if (!CurrentOrganization) {
            return { error: 'Invalid Organization ID' };
        }

        return CurrentOrganization;
    } catch (error) {
        return { error: error.message || 'An unexpected error occurred' }; // Catch and return any unexpected errors
    }
}

export default current_tenant_org;
