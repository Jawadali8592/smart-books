import current_tenant_org from './current_tenant_org';
import getpath from '@/books-utilities/utils/actions/get_path';
import get_tenant_organization from './get_tenant_orgs';
import { getOrgIdfromURL } from '@/books-utilities/utils/actions/org/OrgIdfromURL';

export async function ManageCurrentCompany() {
    try {
        let response;

        const orgId = await getOrgIdfromURL();

        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

        const isUUID = uuidRegex.test(orgId);

        if (!isUUID) {
            const res = await get_tenant_organization();
            // console.log(res?.data[0]);
            response = res.data ? res?.data[0] : null;
        } else {
            const res = await current_tenant_org();
            response = res || null;
        }

        return response;
    } catch (error) {
        console.log(error, 'Something went wrong!');
    }
}
