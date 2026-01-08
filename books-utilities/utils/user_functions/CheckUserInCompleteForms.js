import { redirect } from 'next/navigation';

import getpath from '../actions/get_path';
import { track_current_user_form } from '../actions/user/getCurrentuserIncompleteform';

const Check_user_incomplete_forms = async (key) => {
    const currentUrl = await getpath();

    const current_user = await track_current_user_form();

    let { user } = current_user;

    if (!user) {
        return null;
    }
    let { incomplete_form, forms_path, forms_data } = user;

    if (key == 'getformdata') {
        let data = forms_data ? JSON.parse(forms_data) : null;
        return data;
    }

    if (incomplete_form) {
        let path = forms_path + '&missingformstep=true';
        if (currentUrl && path.includes(currentUrl) && currentUrl != '/') {
            return null;
        }
        redirect(path);
    }
    return null;
};

export { Check_user_incomplete_forms };
