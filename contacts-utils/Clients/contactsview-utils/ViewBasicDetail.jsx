'use client';
import React, { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import DetailsEditPopup from '../contactedit-utils/DetailsEditPopup';
export const ConatactsType = ['Customer', 'Supplier', 'Employee', 'Client'];
import { Loader } from '@mantine/core';
import custom_router_hook from '@/books-utilities/context/custom_router';
import useContactModule from '@/store/module-hooks/ContactAccess';

export default function ViewBasicDetail({ setIsOpen, customerPayload, org_id }) {
    const { start_routing } = custom_router_hook();
    const [isMount, setIsMount] = useState(true);
    var isEdit = useContactModule('edit_customer');
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsMount(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, [customerPayload]);

    // console.log(customerPayload);

    var CustomerViewModeJson = [
        {
            lable: 'Contact type',
            data: customerPayload?.contact_type || 'Nill',
        },
        {
            lable: 'Entity Type',
            data: customerPayload?.type || 'Nill',
        },
        {
            lable: 'Contact Owner',
            data: customerPayload?.owner || 'Nill',
        },
        {
            lable: 'Fetch from Companies House',
            data: 'Nill',
        },
        {
            lable: 'Company Name',
            data: customerPayload?.name || 'Nill',
        },
        {
            lable: 'Company number',
            data: customerPayload?.company_no || 'Nill',
        },
        {
            lable: 'Primary Contact',
            data: customerPayload?.primary_contact || 'Nill',
        },
        {
            lable: 'First Name',
            data: customerPayload?.firstname || 'Nill',
        },
        {
            lable: 'Middle name',
            data: customerPayload?.middlename || 'Nill',
        },
        {
            lable: 'Last name',
            data: customerPayload?.lastname || 'Nill',
        },
        {
            lable: 'Address line 1',
            data: customerPayload?.billing_address_1 || 'Nill',
        },
        {
            lable: 'Address line 2',
            data: customerPayload?.billing_address_2 || 'Nill',
        },
        {
            lable: 'Country',
            data: customerPayload?.country || customerPayload?.billing_country || 'Nill',
        },
        {
            lable: 'City',
            data: customerPayload?.billing_city || customerPayload?.shipping_city || 'Nill',
        },
        {
            lable: 'Post code',
            data: customerPayload?.billing_post_code || customerPayload?.shipping_post_code || 'Nill',
        },
        {
            lable: 'Customer ID',
            data: customerPayload?.cusID || 'Nill',
        },
        {
            lable: 'Phone',
            data: customerPayload?.phone || 'Nill',
        },
        {
            lable: 'Mobile',
            data: customerPayload?.mobile || 'Nill',
        },
        {
            lable: 'Email',
            data: customerPayload?.email || 'Nill',
        },
    ];

    return (
        <div className="relative h-full p-[24px]">
            {isMount && (
                <div className="absolute inset-0 z-10 flex h-full items-center justify-center bg-white">
                    <Loader />
                </div>
            )}

            <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-[700] text-[#0E1726]">Basic Details</h2>

                {isEdit && (
                    <div onClick={() => setIsPopupOpen(true)} className="btn btn-primary cursor-pointer">
                        Edit
                    </div>
                )}

                {isPopupOpen && <DetailsEditPopup customerPayload={customerPayload} org_id={org_id} setIsPopupOpen={setIsPopupOpen} />}
            </div>
            <div className="mt-[25px] grid max-w-[1172px] grid-cols-1 md:grid-cols-2 gap-[24px] lg:grid-cols-4">
                {CustomerViewModeJson?.map((items, index) => {
                    return (
                        <div className="mt-5" key={index}>
                            <h2 className="text-[14px] dark:text-dark-light font-semibold">{items?.lable}</h2>

                            <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">{items?.data}</h2>
                        </div>
                    );
                })}
            </div>

            <div className={`mt-[24px] flex items-center justify-between`}>
                <button
                    onClick={() => {
                        start_routing('', 'back');
                    }}
                    type="button"
                    className="btn btn-outline-primary"
                >
                    Back
                </button>
            </div>
        </div>
    );
}
