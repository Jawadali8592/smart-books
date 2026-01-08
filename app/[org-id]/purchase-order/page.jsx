import Mainpurchaseform from '@/books-utilities/components/purchacse-order-comp/Mainpurchaseform';
import PurchaseHeader from '@/books-utilities/components/purchacse-order-comp/PurchaseHeader';
import get_default_ref_id_ssr from '@/books-utilities/utils/actions/get_default_ref_id';
import React from 'react';

export default async function page({ searchParams }) {
    const inv_id = searchParams['inv_id'];
    const default_number = await get_default_ref_id_ssr('inv');

    return (
        <div>
            <PurchaseHeader />

            <Mainpurchaseform default_ref_id_ssr={default_number} inv_id={inv_id} />
        </div>
    );
}
