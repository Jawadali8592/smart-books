import axios from 'axios';
import { fetch_scopes_and_permissions } from '../paths/Backend_paths';
import get_current_company from './current_company';

async function fetchPermissions(roleName, orgId) {
    var currentOrganization = await get_current_company(1);

    console.log(currentOrganization);


    return

    // try {
    //     const response = await axios.get(`${process.env.IDENTITY_BASE_HOST}${fetch_scopes_and_permissions}/${orgId}?role=${roleName}&app_name=books`);
    //     return response?.data;
    // } catch (error) {
    //     console.error('Error fetching roles:', error);
    //     throw new Error('Failed to fetch scopes and permissions');
    // }
}




export default fetchPermissions;
