'use client';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { useRouter } from 'next/navigation';
import React from 'react';
import { cross_red_svg } from '../SVGS/AllSvgs';
import custom_router_hook from '@/books-utilities/context/custom_router';

export default function Side_single_entity_view_back_button({ path }) {
    const { start_routing } = custom_router_hook();
    const router = useRouter();
    const path_to_go = path || null;
    const { main_url } = main_url_hook();
    function back() {
        if (path_to_go == 'back') {
            start_routing('', 'back');
        } else if (path_to_go) {
            const path = main_url + path_to_go;
            start_routing(path, 'push');
        }
    }
    return (
        <>
            <i
                onClick={() => {
                    back();
                }}
                title="back"
                className="cursor-pointer "
            >
                <svg height="30" width="30" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M5.63324 14.369L10.0024 9.99984L14.3716 14.369M14.3716 5.63068L10.0016 9.99984L5.63324 5.63068"
                        stroke="#E7515A"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                    />
                </svg>
            </i>
        </>
    );
}
