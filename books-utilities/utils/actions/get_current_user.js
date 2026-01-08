'use server';

import { get_current_user_data, get_current_user_incompleteform_data } from '../paths/Backend_paths';
import { loggeduser } from '../Logged_user';

const get_current_user = async () => {
    const user_session = await loggeduser();

   

    try {
        const response = await fetch(`${process.env.BACKEND_URL}${get_current_user_data}?user_id=${user_session?.user?.id}`, {
            method: 'GET',
            cache: 'no-cache',
        });

        const result = await response.json();

        if (result?.success) {
            return { success: true, user: result?.payload };
        } else {
            return { success: false, message: 'Something went wrong!' };
        }
    } catch (err) {
        return err.message;
    }
};




export default get_current_user;
