'use client';
import { useEffect, useState } from 'react';
import Addresseditpopup from '../contactedit-utils/Addresseditpopup';
import { Loader } from '@mantine/core';
import useContactModule from '@/store/module-hooks/ContactAccess';
// import Location_drop from '@/components/global/SelectCountry';

export const ConatactsType = [
    { value: 'Customer', label: 'Customer' },
    { value: 'Supplier', label: 'Supplier' },
    { value: 'General', label: 'General' },
    { value: 'Employee', label: 'Employee' },
    { value: 'Client', label: 'Client' },
];

export default function ViewAddresess({ org_id, customerPayload }) {
    const [isMount, setIsMount] = useState(true);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    var isEdit = useContactModule('edit_customer');
    const [navTabs, setNavTabs] = useState('invoiceAddress');

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsMount(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, [customerPayload]);

    const toggleTabs = (name) => {
        setNavTabs(name);
    };

    return (
        <div className="relative">
            {isMount && (
                <div className="absolute inset-0 z-10 flex h-full items-center justify-center bg-white">
                    <Loader />
                </div>
            )}

            <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-[700] text-[#0E1726]">Address</h2>

                {isEdit && (
                    <div onClick={() => setIsPopupOpen(true)} className="btn btn-primary cursor-pointer">
                        Edit
                    </div>
                )}
            </div>
            {isPopupOpen && <Addresseditpopup setIsPopupOpen={setIsPopupOpen} customerPayload={customerPayload} />}

            <div>
                <ul className="mb-5 overflow-y-auto whitespace-nowrap border-b border-[#ebedf2] font-semibold dark:border-[#191e3a] sm:flex">
                    <li className="inline-block">
                        <button
                            onClick={() => toggleTabs('invoiceAddress')}
                            className={`flex gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${navTabs === 'invoiceAddress' ? '!border-primary text-primary' : ''}`}
                        >
                            Invoice Address
                        </button>
                    </li>
                    <li className="inline-block">
                        <button
                            disabled
                            onClick={() => toggleTabs('deliveryAddress')}
                            className={`flex cursor-not-allowed gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                                navTabs === 'deliveryAddress' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            Delivery Address
                        </button>
                    </li>
                    <li className="inline-block">
                        <button
                            disabled
                            onClick={() => toggleTabs('follow-upAddress')}
                            className={`flex cursor-not-allowed gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                                navTabs === 'follow-upAddress' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            Follow-up Address
                        </button>
                    </li>
                    <li className="inline-block">
                        <button
                            disabled
                            onClick={() => toggleTabs('danger-zone')}
                            className={`flex cursor-not-allowed gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                                navTabs === 'danger-zone' ? '!border-primary text-primary' : ''
                            }`}
                        >
                            Danger Zone
                        </button>
                    </li>
                </ul>
            </div>

            <div className="mt-5">
                <h2 className="text-[14px] font-semibold dark:text-dark-light">Attention</h2>

                <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">{`${customerPayload?.firstname + ' ' + customerPayload?.lastname}`}</h2>
            </div>
            <div className="mt-[25px] grid max-w-[1172px] gap-[24px] lg:grid-cols-4 ">
                <div className="mt-5">
                    <h2 className="text-[14px] font-semibold dark:text-dark-light">Street</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">{customerPayload?.street_1 || 'Nill'}</h2>
                </div>
                <div className="mt-5">
                    <h2 className="text-[14px] font-semibold dark:text-dark-light">Street2</h2>

                    <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">{customerPayload?.street_2 || 'Nill'}</h2>
                </div>
            </div>
            <div className="mt-[25px]">
                <div className="mt-[25px] grid max-w-[1172px] gap-[24px] lg:grid-cols-4">
                    <div className="mt-5">
                        <h2 className="text-[14px] font-semibold dark:text-dark-light">City</h2>

                        <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">{customerPayload?.shipping_city || customerPayload?.billing_city || 'Nill'}</h2>
                    </div>
                    <div className="mt-5">
                        <h2 className="text-[14px] font-semibold dark:text-dark-light">State / County</h2>

                        <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">{customerPayload?.county || 'Nill'}</h2>
                    </div>
                    <div className="mt-5">
                        <h2 className="text-[14px] font-semibold dark:text-dark-light">Post Code</h2>

                        <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8]">{customerPayload?.billing_post_code || customerPayload?.shipping_post_code || 'Nill'}</h2>
                    </div>
                </div>
            </div>

            <div className="mt-[25px]">
                <div className="mt-[25px] grid max-w-[1172px] grid-cols-4 gap-[24px]">
                    <div className="mt-5">
                        <h2 className="text-[14px] font-semibold dark:text-dark-light">Phone</h2>

                        <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8] ">Nill</h2>
                    </div>
                    <div className="mt-5">
                        <h2 className="text-[14px] font-semibold dark:text-dark-light">Mobile</h2>

                        <h2 className="mt-4 text-[14px] font-semibold text-[#888EA8] ">{customerPayload?.phone || 'Nill'}</h2>
                    </div>
                </div>
            </div>
        </div>
    );
}
