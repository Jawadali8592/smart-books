import HomeMain from '@/books-utilities/components/home/HomeMain';
import check_user_companies from '@/books-utilities/utils/actions/check_user';
import getpath from '@/books-utilities/utils/actions/get_path';
import { getOrgIdfromURL } from '@/books-utilities/utils/actions/org/OrgIdfromURL';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
    title: 'Overview | SmartBooks',
};

const page = async () => {

    // const currentOrgGlobalId =  await getOrgIdfromURL();
    // const CompaniesInSmartbooks = await check_user_companies();
    // const isGlobalOrgExistsInSmartbooks = CompaniesInSmartbooks?.companies?.find((org) => org.id === currentOrgGlobalId);

    // console.log(isGlobalOrgExistsInSmartbooks)

    // if (isGlobalOrgExistsInSmartbooks === undefined && !currentUrl.includes(`/books/${currentOrgGlobalId}/org/create`)) {
    //     // redirect(`/books/${currentOrgGlobalId}/org/create`);
    //     return null;
    // }

    const user_session = await loggeduser();

    return (
        <>
            <div className="p-3">
                <HomeMain user={user_session} />
                {/* <ComponentsDashboardSales /> */}
            </div>
        </>
    );
};

export default page;
