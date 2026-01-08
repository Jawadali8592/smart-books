'use client';

import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';
import React from 'react';

const Fetch_taxes = () => {
    const company_taxes = company_taxes_hook();
    console.log(company_taxes);
    return <div>Fetch_taxes</div>;
};

export default Fetch_taxes;
