import axios from 'axios';
import { get_tenant_of_org_api_path, get_user_tenant } from '../utils/URLS/BackendEndPoints';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { redirect } from 'next/navigation';
import { Redirect } from '@/books-utilities/utils/auth_redirects';
import { getOrgIdfromURL } from '@/books-utilities/utils/actions/org/OrgIdfromURL';

export const getUserTenants = async () => {
    try {
        const sessionUser = await loggeduser();

        if (!sessionUser) {
            const redirect_path = await Redirect();
            redirect(redirect_path);
        }

        const response = await axios.get(`${process.env.CONSOLE_BACKEND_URL}${get_user_tenant}?user_id=${sessionUser?.user?.id}`);

        if (!response?.data) {
            return null;
        }

        if (response?.data?.payload?.tenants?.length > 0) {
            return response?.data?.payload?.tenants[0];
        } else {
            return null;
        }
    } catch (error) {
        console.error('An unexpected error occurred: ', error.message);
        return null;
    }
};

export const getTenantofOrg = async (orgId) => {
    try {
        let c_id = orgId;

        if (!c_id) {
            c_id = await getOrgIdfromURL();
        }

        const response = await axios.get(`${process.env.CONSOLE_BACKEND_URL}${get_tenant_of_org_api_path}/${c_id}`);

        if (!response?.data) {
            return null;
        }

        if (response?.data?.payload) {
            return response?.data?.payload;
        } else {
            return null;
        }
    } catch (error) {
        console.error('chould not get tenant data using org id', error.message);
        return null;
    }
};
