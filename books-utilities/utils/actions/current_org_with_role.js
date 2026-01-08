import check_user_companies from './check_user';
import getpath from './get_path';
import { getOrgIdfromURL } from './org/OrgIdfromURL';

async function current_org_with_role() {
    let org_id = await getOrgIdfromURL();

    if (org_id != undefined || org != null) {
        var userOrgs = await check_user_companies();
    }

    var currentOrgWithRole = userOrgs?.companies?.find((org) => org?.id === org_id);

    return currentOrgWithRole;
}

export default current_org_with_role;
