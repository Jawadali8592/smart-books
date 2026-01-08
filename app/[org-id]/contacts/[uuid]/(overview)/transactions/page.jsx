import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_invoices_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import dynamic from 'next/dynamic';
import React, { Suspense } from 'react';

const TransectionsMain = dynamic(() => import('@/contacts-utils/transections/TransectionsMain'), {
    ssr: true,
});

export default async function page({ params }) {
    let contactId = params['uuid'];

    // let data = await get_api_template(`${process.env.BACKEND_URL}${get_invoices_api_path}`, { fields: 'basic', customer_id: contactId });
    // // return data;

    // console.log(data);
    return (
        <div>
            {contactId && (
                <>
                    <Suspense
                        fallback={
                            <>
                                <div className="flex w-screen items-center justify-center">
                                    <WheelLoaderIcon />
                                </div>
                            </>
                        }
                    >
                        <TransectionsMain contactId={contactId} />
                    </Suspense>
                </>
            )}
        </div>
    );
}
