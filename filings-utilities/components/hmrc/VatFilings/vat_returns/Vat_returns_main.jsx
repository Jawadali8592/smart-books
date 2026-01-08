'use client';
import React from 'react';
import List_vat_returns from './list_vat_returns/List_vat_returns';
import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import { create_vat_return_form_modal_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import CreateVatReturn from './generate_returns/CreateVatReturn';
import CreateVatReturnOnline_hmrc from './generate_returns/CreateVatReturnOnline_hmrc';

const Vat_returns_main = ({ tax_settings }) => {

    return (
        <div className=' bg-white dark:bg-black shadow-sm p-4'>
          

            <List_vat_returns query_filters={{ filed: false }} />
        </div>
    );
};

export default Vat_returns_main;
