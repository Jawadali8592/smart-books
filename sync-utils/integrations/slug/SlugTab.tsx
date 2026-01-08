import { loggeduser } from '@/books-utilities/utils/Logged_user';
import AdfinConfigure from './AdfinConfigure';

import get_current_company from '@/books-utilities/utils/actions/current_company';

export default async function SlugTab({ filteredList, tab, integration }) {
    // const sessionUser = await loggeduser();
    const currentOrg = await get_current_company();
    const tenantId = currentOrg?.tenantid_from_console || null;

    // console.log(currentOrg)
    function handleRender() {
        switch (integration) {
            case 'adfin':
                return <AdfinConfigure tab={tab} filteredList={filteredList} tenantId={tenantId} />;

            default:
                return null;
        }
    }

    return <div>{handleRender()}</div>;
}
