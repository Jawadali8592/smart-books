import { useQuery } from '@tanstack/react-query';
import React from 'react';

import current_company_hook from '@/books-utilities/context/current_company_states';

function payment_terms_hook() {
    const { current_company } = current_company_hook();
    const payment_terms = current_company.payment_terms || [];

    return payment_terms;
}

export default payment_terms_hook;
