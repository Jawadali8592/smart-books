'use server';

import { get_api_template } from '../All_apis/get_apis/get_api_template_file';
import { get_org_chart_of_accounts_api_path } from '../paths/Backend_paths';
import getpath from './get_path';

// let company;

async function get_org_chartofaccounts_fn(org_id) {
    try {
        const result = await get_api_template(`${process.env.BACKEND_URL}${get_org_chart_of_accounts_api_path}/${org_id}`, {});

        const organizations_chart_of_accounts = result?.payload?.AllMainAccounts;
        // console.log(organizations_chart_of_accounts);
        return organizations_chart_of_accounts;
    } catch (error) {
        console.log(error.message);
        return [];
    }
}

export default get_org_chartofaccounts_fn;
