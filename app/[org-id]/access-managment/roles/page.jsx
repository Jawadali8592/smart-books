import Maintenence from '@/app/(auth)/pages/maintenence/page';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { fetch_roles } from '@/books-utilities/utils/paths/Backend_paths';
import FilterAndSearch from '@/components/access-mangment-roles-utils/FilterAndSearch';
import MaintineCards from '@/components/access-mangment-roles-utils/MaintineCards';
import MaintineDropdownsDatatables from '@/components/access-mangment-roles-utils/MaintineDropdownsDatatables';
import MaintineNavbar from '@/components/access-mangment-roles-utils/MaintineNavbar';
import axios from 'axios';

async function fetchRoles(org_id) {
    try {
        const response = await axios.get(`${process.env.IDENTITY_BASE_HOST}${fetch_roles}?app_name=books&orgId=${org_id}`);
        return response?.data?.data;
    } catch (error) {
        console.error('Error fetching roles:', error);
        throw new Error('Failed to fetch roles data');
    }
}


export default async function page({ params }) {



    return (
        <>
            <Maintenence />
        </>
    );
    const user = await loggeduser();
    const org_id = params['org-id'];
    const roles = await fetchRoles(org_id);


    return (
        <div className="mx-auto max-w-[97%]">
            <MaintineNavbar user_id={user?.sub} org_id={org_id} />
            <MaintineCards />

            <div className="mt-8 bg-white dark:bg-black p-6">
                {/* <div className="mx-4 pt-5">
                    <FilterAndSearch />
                </div> */}

                

                <MaintineDropdownsDatatables roles={roles} org_id={org_id} />
            </div>
        </div>
    );
}
