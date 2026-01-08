'use client';
import { getCreditsOfCustomers_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import { cred, wheel_loader_svg } from '../../global/SVGS/AllSvgs';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_contact_credits_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import current_company_hook from '@/books-utilities/context/current_company_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';

const fetchCustomerCredits = async (customerId) => {
    let data = await get_api_template(`${process.env.BACKEND_URL}${get_contact_credits_api_path}/${customerId}`);
    return data;
};

const GetCustomerCreditsAmount = ({ customerId, className, otherComponents }) => {
    const { current_company } = current_company_hook();
    const { data, isPending, isError } = useQuery({
        queryKey: [getCreditsOfCustomers_rq_key, customerId],
        queryFn: async () => fetchCustomerCredits(customerId),
        enabled: !!customerId, // Only fetch if customerId is available
        staleTime: 5 * 1000, // 5 minutes
        cacheTime: 5 * 1000, // 5 minutes
        retry: 2, // Retry twice on failure
        refetchOnWindowFocus: false, // Prevent auto-refetch
        refetchOnMount: true,
    });

    if (isPending) return <div>{wheel_loader_svg}</div>;
    if (isError) return null;

    const creditamount = data?.payload?.customerCredits?.total_remaining_credits_amount ? Number(data?.payload?.customerCredits?.total_remaining_credits_amount) : 0;
    const overpaymentsamount = data?.payload?.customerCredits?.total_over_payments_amount ? Number(data?.payload?.customerCredits?.total_over_payments_amount) : 0;
    const total = creditamount + overpaymentsamount;

    return (
        <div className={className ? className : ''}>
            {total ? (
                <>
                    <div className=" flex cursor-pointer items-center gap-1  rounded-[6px] border p-[4px]   text-[14px] font-semibold shadow-none hover:border-primary">
                        {cred}

                        <h2 className="mt-[2px]  flex items-center gap-1 text-[14px] font-[600]">
                            Credits:{' '}
                            <span className="text-[14px]">
                                <div className=" flex items-center">
                                    {getCurrencySymbol(current_company?.base_currency)} {total}
                                    {otherComponents ? otherComponents : null}
                                </div>
                            </span>
                        </h2>
                    </div>
                </>
            ) : null}
        </div>
    );
};

export default GetCustomerCreditsAmount;
