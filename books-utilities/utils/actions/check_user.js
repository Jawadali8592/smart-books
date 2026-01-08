'use server';

import { redirect } from 'next/navigation';
import { get_user_comapnies_api_path } from '../paths/Backend_paths';
import getpath from './get_path';
import { get_api_template } from '../All_apis/get_apis/get_api_template_file';


const check_user_companies = async () => {
    const currentUrl = await getpath();


    try {
        // const response = await get_api_template(`${process.env.BACKEND_URL}${get_user_comapnies_api_path}?user_id=${user_session?.user?.id}`, {});
        // console.log('calling user orgs api .................')
        const response = await get_api_template(`${process.env.BACKEND_URL}${get_user_comapnies_api_path}`, {});

        const user_companies = response?.payload;

        if (user_companies?.length > 0) {
            return { status: 200, companies: user_companies, booksOrgLength: response?.count };
        } else if (user_companies?.length == 0) {
            return { status: 404, companies: [], booksOrgLength: 0 };
        } else {
            ('User Orgs Not found');
        }
    } catch (err) {
        console.error(`${err.message} + err in fetching user orgs`);
        if (!currentUrl.includes('/pages/error503')) {
            redirect('/pages/error503');
        }
        return err.message;
    }
};

export default check_user_companies;
