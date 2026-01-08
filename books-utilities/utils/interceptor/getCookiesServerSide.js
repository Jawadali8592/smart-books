// const cookieObj = typeof window === 'undefined' ? require('next/headers') : require('universal-cookie');
'use server';

import { cookies } from 'next/headers';
// import { decryptData } from '../helper_functions/encryptions_decryptions/EncryptOrDecryptFunctions';

async function getCookiesServerSidefn() {
    try {
  
        const cookie = cookies();
        let org_id = cookie.get(`org_id`)?.value;
        let user_id = cookie.get(`user_id`)?.value;
        let userAuthToken = cookie.get(`auth-token`)?.value;
        let orgTenant = cookie.get(`org_tenant`)?.value;
        let userTenant = cookie.get(`user_tenant`)?.value;
        return { org_id, user_id , userAuthToken, orgTenant, userTenant};
    } catch (error) {
        return null;
    }
}

export { getCookiesServerSidefn };
