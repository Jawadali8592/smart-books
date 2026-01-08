'use client';
import current_company_hook from '@/books-utilities/context/current_company_states';
import React from 'react';

const BaseCurrencyOfOrg = ({ className = '' }) => {
    const { current_company } = current_company_hook();
    return <span className={className}>{current_company?.base_currency?.toUpperCase() || ''}</span>;
};

export default BaseCurrencyOfOrg;
