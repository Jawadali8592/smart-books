import check_user_companies from '@/books-utilities/utils/actions/check_user';
import { redirect } from 'next/navigation';
import { console_manage_orgs_page_path } from '@/books-utilities/links/ALL_links';
import { Metadata } from 'next';
import RedirectToDefaultOrg from '@/books-utilities/components/home/RedirectToDefaultOrg';

// import { loggeduser } from '@/books-utilities/utils/Logged_user';

export const metadata: Metadata = {
    title: 'BryxoOne | A Complete Business Platform',
};

const Page = async () => {
    // const user_session = await loggeduser();

    // let defaultCompanyId = undefined;

    // const currentUrl = await getpath();

 

    // if (res) {
    //     defaultCompanyId = res?.data?.filter((items) => items?.default === true);
    // }

    // if (defaultCompanyId === undefined && !currentUrl.includes('/org/manage')) {
    //     redirect('/org/manage');
    // }

    // const userOrgsInSmartbooks = await check_user_companies();

    // if (userOrgsInSmartbooks?.companies?.length > 0) {
    //     let smartbooksDefaultOrganization = userOrgsInSmartbooks?.companies?.filter((item) => item?.is_default === true)[0];
    //     if (!smartbooksDefaultOrganization) {
    //         smartbooksDefaultOrganization = userOrgsInSmartbooks?.companies[0];
    //     }

    //     redirect(`/${smartbooksDefaultOrganization?.id}/home`);
    // } else {
    //     redirect(console_manage_orgs_page_path);
    // }

    return <RedirectToDefaultOrg />;
};

export default Page;
