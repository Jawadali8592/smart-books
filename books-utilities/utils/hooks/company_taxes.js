import { useQuery } from '@tanstack/react-query';
import React from 'react';
import get_current_company from '../actions/current_company';
import current_company_hook from '@/books-utilities/context/current_company_states';

function company_taxes_hook() {
    // async function get_company_taxes() {
    //   let company = await get_current_company();
    //   // console.log(company)
    //   return company?.taxes || [];
    // }

    // const { isPending, error, data } = useQuery({
    //   queryKey: ["company_taxes"],
    //   queryFn: get_company_taxes,
    //   // staleTime: 500,
    //   cacheTime: 0, // Ensures the data is cleared when component unmounts
    //   refetchOnMount: true,

    // });
    // const company_taxes = data;

    const { current_company } = current_company_hook();
    const company_taxes = current_company?.taxes || [];

    return company_taxes;
}

export default company_taxes_hook;
