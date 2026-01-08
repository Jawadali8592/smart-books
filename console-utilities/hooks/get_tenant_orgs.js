'use server';
import { get_tenant_orgs } from '../utils/URLS/BackendEndPoints';
import { getUserTenants } from './get_tenant';
import { loggeduser } from '@/books-utilities/utils/Logged_user';

const get_tenant_organization = async () => {
    const user_session = await loggeduser();
    const user_tenant = await getUserTenants();


    if (!user_tenant || user_tenant?.length === 0) {
        return { msg: 'User does not have a tenant', payload: [] };
    }

    try {
        const response = await fetch(`${process.env.CONSOLE_BACKEND_URL}${get_tenant_orgs}?user_id=${user_session?.user?.id}&tenant_id=${user_tenant?.id}`, {
            method: 'GET',
            cache: 'no-cache',
        });

        if (!response.ok) {
            const errorData = await response.json();
            if (errorData?.msg) {
                console.log('error while getting tenants')
                return errorData.msg;
            } else {
                return 'Error: ' + response.statusText;
            }
        }

        const result = await response.json();

        const tenant_organizations = result?.payload;

        if (tenant_organizations[0]?.organizations?.length > 0) {
            return { status: 200, data: tenant_organizations[0]?.organizations };
        } else {
            return { msg: 'Tenant does not have any organization', payload: [] };
        }
    } catch (err) {
        return err.message;
    }
};

export default get_tenant_organization;
