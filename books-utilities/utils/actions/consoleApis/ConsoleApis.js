import { getUserTenants } from '@/console-utilities/hooks/get_tenant';
import { checkOrgExistinConsoleApiPath } from '@/console-utilities/utils/URLS/BackendEndPoints';
import axios from 'axios';

async function checkOrgExistinConsole(queryObj) {
    try {
        let users_tanent = await getUserTenants();
        let tanentId = users_tanent?.id;
        let queryParams = { tenant_id: tanentId, reg_no: queryObj?.reg_no };
        const response = await axios.get(`${process.env.CONSOLE_BACKEND_URL}${checkOrgExistinConsoleApiPath}`, { params: queryParams });

        const company = response.data;

        // console.log(company);

        return company;
    } catch (error) {
        return null;
    }
}

export { checkOrgExistinConsole };
