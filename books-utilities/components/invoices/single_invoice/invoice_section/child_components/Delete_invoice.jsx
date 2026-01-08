'use client';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { receivables_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { invoice_api_base_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';
import DelSvg from '../svg/DelSvg';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';

const Delete_invoice = ({ invoice }) => {
    let invoice_id = invoice?.id || null;

    const router = useRouter();

    const { main_url } = main_url_hook();
    const { start_routing } = custom_router_hook();

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),

        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            toast.success(`Invoice is Deleted`);
            let path = `${main_url}${receivables_path}`;
            start_routing(path, 'replace');
        },
    });

    const delete_fn = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${invoice_api_base_path}${`/${invoice_id}`}`,
        });
    };
    return (
        <>
            <Dynamic_btn
                loading={mutation.isPending}
                disabled={mutation.isPending}
                icon={<DelSvg />}
                className={`m-1 flex cursor-pointer items-center justify-center gap-1 hover:rounded-md border-r p-2 px-3 hover:bg-primary hover:text-white focus:bg-primary focus:text-white`}
                onClick={() => {
                    delete_fn();
                }}
                text={'Delete'}
            />
        </>
    );
};

export default Delete_invoice;
