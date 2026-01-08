import Maintenence from '@/app/(auth)/pages/maintenence/page';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { allUsers, get_alll_org_members } from '@/books-utilities/utils/paths/Backend_paths';
import MembersFilterAndSearch from '@/components/members-utils/MembersFilterAndSearch';
import MembersMaintineCards from '@/components/members-utils/MembersMaintineCards';
import MembersMaintineDropdownsDatatables from '@/components/members-utils/MembersMaintineDropdownsDatatables';
import MembersMaintineNavbar from '@/components/members-utils/MembersMaintineNavbar';
import axios from 'axios';

async function fetchMembers(orgId) {
    try {
        const endpoint = `${process.env.BACKEND_URL}${get_alll_org_members}/${orgId}`;
        const response = await get_api_template(endpoint);
        return response?.payload;
    } catch (error) {
        console.error('Error fetching roles:', error);
    }
}

async function fetchAllUsers(keyword) {
    try {
        const all_Users_endpoint = `${process.env.IDENTITY_BASE_HOST}${allUsers}?keyword=${keyword || ''} `; // Make sure `allUsers` is defined
        const response_users = await axios.get(all_Users_endpoint);
        // const response_users = await get_api_template(all_Users_endpoint);
        return response_users?.data?.data;
    } catch (error) {
        console.error('Error fetching users:', error);
    }
}

export default async function page({ params, searchParams }) {
    // return (
    //     <>
    //         <Maintenence />
    //     </>
    // );

    const { keyword } = searchParams;
    var serverSideParams = params;
    const orgId = serverSideParams['org-id'];
    const members = await fetchMembers(orgId);
    // const all_users = await fetchAllUsers(keyword);

    // console.log(all_users)

    return (
        <div className="mx-auto max-w-[97%]">
            <MembersMaintineNavbar  orgId={orgId} />
            <MembersMaintineCards members={members} />
            <div className="mt-8 bg-white p-6 dark:bg-black">
                {/* <div className="">
                    <MembersFilterAndSearch />
                </div> */}
                <MembersMaintineDropdownsDatatables members={members} orgId={orgId} />
            </div>
        </div>
    );
}
