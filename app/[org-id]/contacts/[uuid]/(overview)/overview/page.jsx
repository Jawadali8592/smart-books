import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_contact_api_path, get_contact_credits_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import OverViewContent from '@/contacts-utils/overview/OverViewContent';
import React from 'react';

export default async function page({ params }) {
    let contactId = params['uuid'];

    let contactInfo = undefined;
    try {
        let data1 = await get_api_template(`${process.env.BACKEND_URL}${get_contact_api_path}/${contactId ? contactId : ''}`);
        let data2 = await get_api_template(`${process.env.BACKEND_URL}${get_contact_credits_api_path}/${contactId ? contactId : ''}`);
        contactInfo ={ ...data1?.payload?.contact , ...data2?.payload }
    } catch (error) {
        console.log(error.message);
    }

    if (!contactInfo) {
        return <Resource_not_found />;
    }

    // console.log(contactInfo);
    return (
        <div className="">
            <OverViewContent contactInfo={contactInfo}/>
        </div>
    );
}
