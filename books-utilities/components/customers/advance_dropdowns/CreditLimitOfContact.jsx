import contactCreditsDataHook from '@/books-utilities/context/contactCreditsDataStates';
import selected_customer_hook from '@/books-utilities/context/customer_states';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_contact_credits_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import IconInfoTriangle from '@/components/icon/icon-info-triangle';
import { useMutation } from '@tanstack/react-query';
import React, { useEffect } from 'react';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';

const CreditLimitOfContact = () => {
    const { selected_customer, set_selected_customer } = selected_customer_hook();
    const { creditsData_state, set_creditsData_state } = contactCreditsDataHook();
    const mutation = useMutation({
        mutationFn: ({ url, payload }) => get_api_template(url, payload),
        onError: (error, variables, context) => {},
        onSuccess: async (data, variables, context) => {
            // console.log(data);
            set_creditsData_state(data?.payload);
        },
    });
    useEffect(() => {
        const contactId = selected_customer?.id;
        if (contactId) {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${get_contact_credits_api_path}/${contactId ? contactId : ''}`,
                payload: {},
            });
        }
    }, [selected_customer]);

    const data = mutation?.data?.payload;

    // console.log(selected_customer);
    // console.log(creditsData_state);

    let creditLimit = selected_customer?.creditLimit;
    let outstandingRecievables = creditsData_state?.OutstandingRecievables;
    let currency = getCurrencySymbol(creditsData_state?.organizationCurrency) || '';

    // console.log(creditLimit);
    // console.log(outstandingRecievables);

    const isValidCreditLimit = typeof creditLimit === 'number' && creditLimit > 0;
    const isValidOutstandingRecievables = typeof outstandingRecievables === 'number';
    const isOutstandingGreaterThanLimit = outstandingRecievables >= creditLimit;

    return (
        <>
            {isValidCreditLimit && isValidOutstandingRecievables && isOutstandingGreaterThanLimit && (
                <Tippy content={`This Customer's OutstandingRecievables are ${currency} ${outstandingRecievables} and CreditLimit is ${currency} ${creditLimit}`} theme="danger">
                    <span className="flex w-fit cursor-pointer items-center justify-between gap-2 rounded-md border border-danger bg-danger-light p-2 text-sm text-danger">
                        <span>This Customer has reached its credit limit</span>
                        <IconInfoTriangle className="h-5 w-5 text-danger" />
                    </span>
                </Tippy>
            )}
        </>
    );
};

export default CreditLimitOfContact;
