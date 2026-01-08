'use client';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { console_manage_orgs_page_path } from '@/books-utilities/links/ALL_links';
import check_user_companies from '@/books-utilities/utils/actions/check_user';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

const RedirectToDefaultOrg = () => {
    const { start_routing } = custom_router_hook();
    useEffect(() => {
        // Simulate fetching user organizations (You should replace this with your actual API call)

        const redirectToAppropriatePage = async () => {
            const userOrgsInSmartbooks = await check_user_companies();

            if (userOrgsInSmartbooks?.companies?.length > 0) {
                let smartbooksDefaultOrganization = userOrgsInSmartbooks?.companies?.find((item) => item?.is_default === true);

                if (!smartbooksDefaultOrganization) {
                    smartbooksDefaultOrganization = userOrgsInSmartbooks?.companies[0];
                }

                // Perform the client-side redirect
                // let path = `${process.env.NEXT_PUBLIC_BASE_PATH}/${smartbooksDefaultOrganization?.id}/home`;
                let path = `/${smartbooksDefaultOrganization?.id}/home`;
                start_routing(path, 'replace');
                // window.location.href = path;
            } else {
                // Redirect to the "manage organizations" page
                // let path = process.env.NEXT_PUBLIC_BASE_PATH + console_manage_orgs_page_path; // Replace with your actual path
                let path = console_manage_orgs_page_path; // Replace with your actual path
                start_routing(path, 'replace');
                //  window.location.href = path;
            }
        };

        // Trigger the redirect logic
        redirectToAppropriatePage();
    }, []);
    return <></>;
};

export default RedirectToDefaultOrg;
