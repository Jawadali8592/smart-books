import ManageHome from '@/books-utilities/components/manage-org/ManageHome';
import check_user_companies from '@/books-utilities/utils/actions/check_user';
import { redirect } from 'next/navigation';

async function getSmartbooksOraganizations() {
    const smartbooksOrganization = await check_user_companies();

    return smartbooksOrganization?.companies;
}

export default async function page() {
    const tenantSmartbookOrgs = await getSmartbooksOraganizations();
    if (!tenantSmartbookOrgs) {
        redirect(`/org/manage`);
    }

    return (
        <>
            <ManageHome tenantSmartbookOrgs={tenantSmartbookOrgs} />
        </>
    );
}
