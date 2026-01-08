'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useQuery, useMutation, useQueryClient, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Context from './context';

import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Toaster } from 'sonner';

// import { add_new_customer_key } from "./react_query_keys/ALL_rq_keys";
// import Parent_modal from "@/components/global/global_modals/Parent_modal";
import main_url_hook from '@/books-utilities/context/main_url_states';
import current_company_hook from '@/books-utilities/context/current_company_states';
import Parent_modal from '@/books-utilities/components/global/global_modals/Parent_modal';
import TopUpModal from '../components/global/global_modals/TopUpModal';
import top_up_modal_hook from '../context/top_up_modal_states';
import custom_router_hook from '../context/custom_router';

import revalidate from './actions/revalidations';
import Loading_component from '../components/Loading_component';

// import get_current_company from "./actions/current_company";

// import Global_screen_modal from "@/components/global/Global_screen_modal";

// import { SessionProvider } from "next-auth/react";
// import { get_user_api_new } from "./get_user_api";

// Create a client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            cacheTime: 1000 * 60 * 5, // 5 minutes
            staleTime: 1000 * 60 * 1, // 1 minute
        },
    },
});

const Providers = ({ children }) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { page_loading, start_routing, toggle_page_loading } = custom_router_hook();
    const [loading, setLoading] = useState(false);
    const timeoutRef = useRef(null);

    // useEffect(() => {
    //     let current_url = window.location.href;
    //     if (current_url.includes(process.env.HOST2_DOMAIN) && !current_url.includes(process.env.Host2)) {
    //         window.location.assign(process.env.Host2);
    //     }
    // }, []);

    useEffect(() => {
        toggle_page_loading(false);
    }, [pathname, searchParams, toggle_page_loading]);
    // it automatically off loading after some time
    useEffect(() => {
        if (page_loading) {
            // Start a 5 second timer
            timeoutRef.current = setTimeout(() => {
                toggle_page_loading(false);
                console.warn('Page loading exceeded 10 seconds — toggling it off.');
            }, 10000);
        } else {
            // If page loading becomes false before 5s, clear the timeout
            clearTimeout(timeoutRef.current);
        }

        // Cleanup on component unmount or when page_loading changes
        return () => clearTimeout(timeoutRef.current);
    }, [page_loading, toggle_page_loading]);

    // console.log(page_loading)

    // const { main_url, set_main_url } = main_url_hook();
    // const { current_company, set_current_company } = current_company_hook();
    const [message, setMessage] = useState(null);
    const [state1, setState1] = useState(null);
    const { top_up_modal_key } = top_up_modal_hook();
    // console.log(top_up_modal_key);
    // const router = useRouter();
    // const params = useParams();

    return (
        <>
            <Context.Provider value={{ message, setMessage, state1, setState1 }}>
                {/* <SessionProvider> */}
                <QueryClientProvider client={queryClient}>
                    {children}
                    {/* <Parent_modal/> */}
                    {message ? (
                        <Parent_modal
                            res={message}
                            // onClose={() => {
                            //   setMessage(0);
                            // }}
                        />
                    ) : null}
                    {page_loading && <Loading_component />}

                    {top_up_modal_key ? <TopUpModal key={top_up_modal_key} res={message} /> : null}

                    <Toaster richColors position="top-center" />
                </QueryClientProvider>
                {/* </SessionProvider> */}
            </Context.Provider>
        </>
    );
};

export default Providers;
