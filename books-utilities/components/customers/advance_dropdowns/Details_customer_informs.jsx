'use client';

import { BuildingIcon, CurrencyIcon, CustomerIdIcon, LocationIcon, MainIcon, PersonIcon, PhoneIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import selected_customer_hook from '@/books-utilities/context/customer_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import get_country from '@/books-utilities/utils/actions/getcountry_names';
// import { customer_currency, selected_customer } from "@/context/store";

import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { twenty_s } from '@/books-utilities/utils/all_stale_time/Stale_times';
import Context from '@/books-utilities/utils/context';
import { get_contact_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_customer, rq_get_customers } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import EditProfileIcon from '@/components/icon/EditProfileIcon';
import IconNotesEdit from '@/components/icon/icon-notes-edit';
import { useMutation, useQuery } from '@tanstack/react-query';
import React, { useContext, useEffect } from 'react';

const Details_customer_informs = () => {
    // const { state1, setState1 } = useContext(Context);
    const { selected_customer, set_selected_customer } = selected_customer_hook();


    const mutation = useMutation({
        mutationFn: ({ url, payload }) => get_api_template(url, payload),
        onError: (error, variables, context) => {},
        onSuccess: async (data, variables, context) => {},
    });
    useEffect(() => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${get_contact_api_path}/${selected_customer ? selected_customer?.id : ''}`,
            payload: {
                contact_id: selected_customer ? selected_customer?.id : '',
            },
        });
        // convert_code_to_country('GB');
    }, [selected_customer]);

    const customer = mutation?.data?.payload?.contact ?? null;

    // async function convert_code_to_country(code) {
    //     let name = await get_country(code);
    //     console.log(name);
    // }
    // console.log(selected_customer);

    // console.log(customer);

    // const currency = customer_currency((state) => state.currency);
    // console.log(customer);

    return (
        <>
            <div className="mx-auto mt-4 grid max-w-[700px] w-full grid-cols-8  xl:mx-0  xl:max-w-[600px]">
                <div className=" col-span-7 ">
                    <div className="relative  mb-5 grid w-full justify-between gap-5 md:grid-cols-2">
                        {customer?.name ? (
                            <span className=" flex items-center gap-2 font-sans text-sm  dark:text-white">
                                {BuildingIcon}
                                {customer?.name ?? ''}
                            </span>
                        ) : null}

                        {customer?.firstname ? (
                            <span className=" flex items-center gap-2 font-sans text-sm  dark:text-white">
                                {PersonIcon}
                                {customer?.firstname ?? ''}
                            </span>
                        ) : null}

                        {customer?.email ? (
                            <span className=" flex flex-shrink-0 items-center gap-2 font-sans text-sm  dark:text-white">
                                <div className="min-w-[20px]">{MainIcon}</div>

                                {customer?.email ?? ''}
                            </span>
                        ) : null}

                        {customer?.phone ? (
                            <span className=" flex items-center gap-2 font-sans text-sm  dark:text-white">
                                {PhoneIcon}
                                {customer?.phone ?? ''}
                            </span>
                        ) : null}

                        {customer?.cusID ? (
                            <span className=" flex items-center gap-2 font-sans text-sm  dark:text-white">
                                {CustomerIdIcon}
                                {customer?.cusID ?? ''}
                            </span>
                        ) : null}

                        {customer?.currency ? (
                            <span className=" flex items-center gap-2 font-sans text-sm  dark:text-white">
                                {CurrencyIcon}
                                {/* {customer?.country ?? ''} */}
                                {customer?.currency}
                            </span>
                        ) : null}

                        {customer?.country ? (
                            <span className=" flex items-center gap-2 font-sans text-sm  dark:text-white">
                                <div className="flex items-center gap-2">{LocationIcon}</div>
                                {customer?.country ?? ''}
                            </span>
                        ) : null}


 <button
                        className="absolute right-14 w-[36px] h-[36px] btn btn-primary p-1"
                        onClick={() => {
                            set_selected_customer(null);
                        }}
                    >
                        <EditProfileIcon className="h-5 w-5" />
                    </button>


                    </div>
                    <div className="flex flex-col">
                        {customer?.billing_address_1 ? (
                            <div className="flex items-start gap-1 mb-2">
                                <span>{LocationIcon}</span>

                                <div className="flex flex-col ">
                                    <p className="text-md  font-semibold">Billing Address</p>
                                    <span className=" text-light_grey  dark:text-white">{customer?.billing_address_1 ?? ''}</span>
                                </div>
                            </div>
                        ) : null}
                        {customer?.shipping_address_1 ? (
                           
                             <div className="flex items-start gap-1">
                                <span>{LocationIcon}</span>

                                <div className="flex flex-col ">
                                    <p className="text-md  font-semibold">Shipping Address</p>
                                    <span className="  text-light_grey dark:text-white">{customer?.shipping_address_1 ?? ''}</span>
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
                <div className=" col-span-1">
                   
                </div>


            </div>
        </>
    );
};

export default Details_customer_informs;
