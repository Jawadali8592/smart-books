import { get_api_template } from '../All_apis/get_apis/get_api_template_file';
import { getCookiesServerSidefn } from '../interceptor/getCookiesServerSide';
import { get_organization_api_path, get_Single_organization_api_path } from '../paths/Backend_paths';

import getpath from './get_path';
import { getOrgIdfromURL } from './org/OrgIdfromURL';

async function get_current_company(hint) {
    let c_id = await getOrgIdfromURL();
    // console.log(c_id)
    if (!c_id) {
        const ssrCookies = await getCookiesServerSidefn();
        // console.log(ssrCookies)
        c_id = ssrCookies?.org_id;
    }

    try {
        const result = await get_api_template(`${process.env.BACKEND_URL}${get_Single_organization_api_path}/${c_id}`, {});

        const company = result?.payload;

        return company;
    } catch (error) {
        console.error(`${error.message} Error in fetching single org`);
        return null;
    }
}

export default get_current_company;
