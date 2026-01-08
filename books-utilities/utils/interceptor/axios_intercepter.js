// lib/axios.js
import axios from 'axios';
// import get_current_company from '../actions/current_company';
import { current_org_id_cookie_ssr, loggeduser } from '../Logged_user';
import { getcookiesClientSidefn } from './getcookiesClientSide';
import { getCookiesServerSidefn } from './getCookiesServerSide';
import { decryptData } from '../helper_functions/encryptions_decryptions/EncryptOrDecryptFunctions';

const axios_interceptor = axios.create();

axios_interceptor.interceptors.request.use(
    async (config) => {
        let user_id;
        let org_id;
        let userAuthToken;
        let orgTenant;
        let userTenant;

        const clientSideCookies = getcookiesClientSidefn();
        if (clientSideCookies) {
            user_id = clientSideCookies?.user_id;
            org_id = clientSideCookies?.org_id;
            userAuthToken = clientSideCookies?.userAuthToken;
            orgTenant = clientSideCookies?.orgTenant;
            userTenant = clientSideCookies?.userTenant;
        } else {
            const ssrCookies = await getCookiesServerSidefn();
            if (ssrCookies) {
                user_id = ssrCookies?.user_id;
                org_id = ssrCookies?.org_id;
                userAuthToken = ssrCookies?.userAuthToken;
                orgTenant = ssrCookies?.orgTenant;
                userTenant = ssrCookies?.userTenant;
            }
        }

        // console.log(user_id, org_id);
        user_id = decryptData(user_id, process.env.SECRET_KEY);
        org_id = decryptData(org_id, process.env.SECRET_KEY);

        // console.log(user_id, org_id);
        config.headers['auth-token'] = userAuthToken;
        config.headers['org_tenant'] = orgTenant;
        config.headers['user_tenant'] = userTenant;

        if (config.method === 'post' || config.method === 'put') {
            if (config.data instanceof FormData) {
                // Append user_id and org_id to FormData
                config.data.append('user_id', user_id);
                config.data.append('org_id', org_id);
            } else {
                // For other types of POST data
                config.data = { ...config.data, user_id, org_id };
            }
        } else if (config.method === 'get') {
            config.params = { ...config.params, user_id, org_id };
        } else if (config.method === 'delete') {
            config.params = { ...config.params, user_id, org_id };
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axios_interceptor;
