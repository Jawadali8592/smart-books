import React, { useState } from 'react';

import { create } from 'zustand';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import revalidate from '../utils/actions/revalidations';
import { routingSSR } from '../utils/routingSSR/pageRouterSSR';

const page_loading_state = create((set) => ({
    page_loading: false,
    // remove_index: () => set({ rate: null }),
    set_page_loading: (state) => set({ page_loading: state }),
}));

export default function custom_router_hook() {
    const pathname = usePathname();

    const searchparams = useSearchParams();
    const router = useRouter();
    const page_loading = page_loading_state((state) => state.page_loading);

    const toggle_page_loading = page_loading_state((state) => state.set_page_loading);

    const start_routing = async (pathtogo, type) => {
        // Check if both `pathtogo` and `type` are strings
        if (typeof pathtogo !== 'string' || typeof type !== 'string') {
            console.error('Invalid arguments: pathtogo and type must be strings.');
            return; // Exit if validation fails
        }

        // Trim and convert both arguments to lowercase
        const path_to_go = pathtogo.trim();
        const type_lowercase = type.trim().toLowerCase();

        const current_path = window.location.href.split('books')[1];

        // Check if the path to go is different from the current pathname
        if (path_to_go !== current_path) {

            // await revalidate();
            // router.refresh();
            if (type_lowercase == 'push') {
                // await routingSSR(path_to_go);
                router.push(path_to_go);
                toggle_page_loading(true);
            } else if (type_lowercase == 'replace') {
                // await routingSSR(path_to_go);
                router.replace(path_to_go);
                toggle_page_loading(true);
            } else if (type_lowercase == 'link') {
                toggle_page_loading(true);
            } else if (type_lowercase == 'back') {
                toggle_page_loading(true);
                router.back();
            }
            
        }
    };

    return { page_loading, toggle_page_loading, start_routing };
}
