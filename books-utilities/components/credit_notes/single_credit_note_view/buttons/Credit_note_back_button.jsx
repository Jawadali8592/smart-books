'use client';
import { cross_red_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { creditnotes_path } from '@/books-utilities/links/ALL_links';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { useRouter } from 'next/navigation';
import React from 'react';
import custom_router_hook from '@/books-utilities/context/custom_router';

const Credit_note_back_button = () => {
    const router = useRouter();
    const { start_routing } = custom_router_hook();
    const { main_url } = main_url_hook();
    function back() {
        const path = main_url + creditnotes_path;
        start_routing(path, 'push');
    }
    return (
        <>
            <i
                onClick={() => {
                    back();
                }}
                title="back"
                className="cursor-pointer text-xl font-bold"
            >
                {cross_red_svg}
            </i>
        </>
    );
};

export default Credit_note_back_button;
