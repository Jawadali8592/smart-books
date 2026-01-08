'use server';

import { cookies } from 'next/headers';

async function loggeduser(key, values) {
    const cookie = cookies();

    let sessionId = cookie.get(`sessionId`)?.value;
    // console.log(sessionId);
    // let sessionId = 'U2FsdGVkX1%2BaxyOQKa4iRd6lCXIFZeSuZAnkicK9mMsLLO3hYgzLX0WU5eGaIu3ksw4XrRIJ18MuBqZHNb27Kw%3D%3D';

    let decoded_session_id = decodeURIComponent(sessionId).replaceAll(' ', '+');
    // console.log(decoded_session_id);

    var sessionHost = '/identity/api/auth/login/user/session';
    var LocalsessionApiEndpoint = 'http://localhost:8034';
    var ProductionSessionApiEndpoint = process.env.BRYXOID_BACKEND;

    // return null

    let obj = {
        email: 'muneeb@bryxo.com',
        sub: '4f1f4f80-4da1-4f5f-bbb5-1e0fd34f19e2',
        // sub: 'e474a55a-edd7-44fa-a4ff-f2eb7e52a312',
        // sub: 'e474a55a-edd7-44fa-a4ff-f2eb7e52a312',
        user: {
            id: '4f1f4f80-4da1-4f5f-bbb5-1e0fd34f19e2',
            // id: 'e474a55a-edd7-44fa-a4ff-f2eb7e52a312',
            // id: 'e474a55a-edd7-44fa-a4ff-f2eb7e52a312',
            email: 'muneeb@bryxo.com',
            avatar: 'https://s3.uk.bryxo.io/identity/profiles/aa2b9c3f-c542-4ac3-90dc-a37d2ca6de3a-self.jpeg',
            firstname: 'muneeb',
            lastname: 'shaukut',
            phone: '923227070327',
            two_factor_enabled: false,
            two_factor_secret: null,
            o_auth_client_id: null,
            gender: null,
            nation: null,
            tax_country: null,
            lang: null,
            time_zone: null,
            currency: null,
            title: null,
            dob: null,
            secondry_emails: [],
            secondry_numbers: [],
            otp: null,
            otp_expiry: null,
            location: null,
            completed: true,
            createdAt: '2025-01-16 14:51:11.451+00',
            updatedAt: '2025-01-23 13:59:17.559+00',
        },
        aud: ['console.bryxo.com', '*bryxo.com', 'bryxobooks.com', 'bryxopeople.com', 'bryxocrm.com', 'certivus.com', 'hirenza.com'],
        secondry_emails: [],
        secondry_numbers: [],
        otp: null,
        verified: true,
        otp_expiry: null,
        location: null,
        completed: true,
        createdAt: '2025-01-16 14:51:11.451+00',
        updatedAt: '2025-01-23 13:59:17.559+00',
    };

    if (process.env.PRODUCTION == 'false') {
        return obj;
    }

    // return obj;

    try {
        const endpoint = `${ProductionSessionApiEndpoint}${sessionHost}`;
        // console.log(endpoint);
        // console.log(decoded_session_id);
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userID: decoded_session_id }),
            cache: 'no-store',
        });

        if (!response.ok) {
            console.error(`API call failed with status: ${response.status} in fetching user session`);
            return null;
        }

        const data = await response.json();
        // console.log(data)

        return data?.payload || null;
    } catch (error) {
        console.error('Error fetching session:', error);
        return null;
    }
}

async function current_org_id_cookie_ssr() {
    const cookie = cookies();
    let current_org_id = cookie.get(`org_id`)?.value;
    return current_org_id;
}

async function logout() {

    try {
        const cookieStore = cookies();

        // clear the session cookie
        cookieStore.getAll().forEach((cookie) => {
            cookieStore.delete(cookie.name);
        });

    return true;
    } catch (error) {
        console.error('Error fetching session:', error);
        return null;
    }
}

export { loggeduser, logout, current_org_id_cookie_ssr };
