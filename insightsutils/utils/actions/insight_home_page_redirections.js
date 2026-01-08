'use server';

import check_user_companies from '@/books-utilities/utils/actions/check_user';
import getpath from '@/books-utilities/utils/actions/get_path';
import { redirect } from 'next/navigation';

async function books_redirect(path_regex, back_up_path, current_path, path_to_go) {
    const userOrgsInSmartbooks = await check_user_companies();
    const currentUrl = await getpath();
    const booksRoutePattern = path_regex;

    if (userOrgsInSmartbooks?.companies?.length) {
        // User has organizations
        if (booksRoutePattern.test(currentUrl)) {
            const smartbooksDefaultOrganization = userOrgsInSmartbooks.companies.filter((item) => item.default === true);

            if (smartbooksDefaultOrganization.length < 1) {
                // No default organization, redirect to manage organizations page
                redirect(back_up_path);
            }

            // Redirect to the default organization's home page
            redirect(`${current_path}${smartbooksDefaultOrganization[0].id}${path_to_go}`);
        }
    } else {
        // User does not have any organizations, redirect to manage organizations page
        redirect(back_up_path);
    }
}

export default books_redirect;
