'use client';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Link from 'next/link';
import React from 'react';

const DynamicLinkCover = ({ children, link, className, applybaseurl = undefined, key = null }) => {
    const { start_routing } = custom_router_hook();
    const { main_url } = main_url_hook();
    const start_loading = () => {
        start_routing(link, 'link');
    };
    return (
        <>
            <Link
                onClick={() => {
                    start_loading();
                }}
                className={className ? className : ''}
                href={applybaseurl ? `${main_url}${link}` : `${link}`}
                key={key}
            >
                {children}
            </Link>
        </>
    );
};

export default DynamicLinkCover;
