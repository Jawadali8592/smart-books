import { NextResponse } from 'next/server';

import CryptoJS from 'crypto-js';
import axios from 'axios';

function decryptData(encryptedData, passphrase) {
    const bytes = CryptoJS.AES.decrypt(encryptedData, passphrase);
    return bytes.toString(CryptoJS.enc.Utf8);
}

const getOfficers = async (key, search) => {
    // let url = `https://api.companieshouse.gov.uk/company/15379271/officers`;
    // let url = `https://api.companieshouse.gov.uk/search/companies?q=bryxo`;
    let url = undefined;
    if (isNaN(search)) {
        url = 'https://api.companieshouse.gov.uk/search/companies' + `?q=${search}`;
    } else {
        url = "https://api.companieshouse.gov.uk/company" + `/${search}`;
        // url = `https://api.service.hmrc.gov.uk/organisations/vat/${search}/obligations`;
    }

    // const companyDates = await fetch("")

    // console.log(companyDates)

    // console.log(key , search)
    //  console.log(url)
    // Axios allows you to directly set the headers in the request config
    var config = {
        method: 'get',
        url: url,
        headers: {
            Authorization: `Basic ${Buffer.from(key).toString('base64')}`, // btoa for base64 encoding
            // Authorization: `Basic btoa(${key})`, // btoa for base64 encoding
            'Content-Type': 'text/json',
        },
    };
    // const response = await axios(config);
    const response = await axios(config);

    console.log(response.data);

    return response;
};

export async function GET(request) {
    try {
        const searchParams = request.nextUrl.searchParams;
        let search = searchParams.get('name');

        console.log(search);

        const key = decryptData(process.env.COMPANY_HOUSE_FIRST_KEY, process.env.SECRET_KEY);
        // console.log(key)
        // const key = "90c82db4-9ca8-47d1-a3a4-7eb9f9193ba8";

        const response = await getOfficers(key, search);
        // console.log(response?.data)

        if (!response) {
            throw new Error('Something went wrong');
        }
        if (response?.data?.items?.length < 1) {
            throw new Error('no company found');
        }

        return NextResponse.json({ payload: response.data }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ msg: error.message }, { status: 400 });
    }
}
