// import axios_interceptor from '@/books-utilities/utils/interceptor/axios_intercepter';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import axios from 'axios';
// import { current_org_id_cookie, loggeduser } from '@/utils/Logged_user';
// import axios from 'axios';

export async function insight_get_api_template(url, q) {
    const session = await loggeduser();
    let user_id = session.user.id;

    let query = { ...q, user_id: user_id };

    // console.log(url, '+++',query);
    let api = await axios
        .get(url, { params: query })
        .then((result) => {
            //   console.log(result.data)
            return result.data;
        })
        .catch((err) => {
   
            let errMsg = err?.response?.data?.msg || err?.response?.data?.message
            if (errMsg) {
                throw new Error(errMsg);
            } else {
                throw new Error(err.message);
            }
        });

    return api;
}
