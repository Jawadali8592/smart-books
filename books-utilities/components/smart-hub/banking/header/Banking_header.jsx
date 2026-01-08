"use client"
import Global_add_new_button from '@/books-utilities/components/global/main_header/Global_add_new_button';
import Global_listing_page_heading from '@/books-utilities/components/global/main_header/Global_listing_page_heading';
import Listings_page_header from '@/books-utilities/components/global/main_header/Listings_page_header';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { add_bank_page_path } from '@/books-utilities/links/ALL_links';
import React, { useState } from 'react';

const Banking_header = () => {
    const { main_url } = main_url_hook();
    const heading_component = <Global_listing_page_heading heading={'Banking Overview'} />;
    const side_buttons = (
        <>
            <Global_add_new_button text={'Add Manually'} link={main_url + add_bank_page_path} />
        </>
    );
    return (
        <>
            <Listings_page_header heading={heading_component} buttons={side_buttons} />
        </>
    );
};

export default Banking_header;
