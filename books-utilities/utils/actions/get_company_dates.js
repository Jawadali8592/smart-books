'use server';

import axios from 'axios';
import CryptoJS from 'crypto-js';

function decryptData(encryptedData, passphrase) {
    const bytes = CryptoJS.AES.decrypt(encryptedData, passphrase);
    return bytes.toString(CryptoJS.enc.Utf8);
}

async function get_company_dates({ companyNumber }) {
    try {
        // API endpoint with the company number
        let url = `https://api.company-information.service.gov.uk/company/${companyNumber}`;

        // Plain API key, base64 encoded in Authorization header

        const key = decryptData(process.env.COMPANY_HOUSE_FIRST_KEY, process.env.SECRET_KEY);

        let obj = {};

        let dates = await axios
            .get(url, {
                headers: {
                    Authorization: `Basic ${Buffer.from(key).toString('base64')}`, // btoa for base64 encoding
                    'Content-Type': 'text/json',
                },
            })
            .then((result) => {
                obj.period_end_on = result.data?.accounts?.next_accounts?.period_end_on;
                obj.period_start_on = result.data?.accounts?.next_accounts?.period_start_on;
                obj.sic_code = result.data?.sic_codes ? result.data.sic_codes : null;
                // console.log(obj);
                return obj;
            })
            .catch((err) => {
                return 404;
            });

        return dates;
    } catch (error) {
        console.error('Error fetching data:', error);
        return 500; // Return 500 if there's a server error
    }
}

export default get_company_dates;
