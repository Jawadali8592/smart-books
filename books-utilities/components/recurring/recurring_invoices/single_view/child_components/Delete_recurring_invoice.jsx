'use client';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { reccurring_invoices_path, receivables_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { invoice_api_base_path, reccurring_invoice_api_base_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import DelSvg from '@/books-utilities/components/invoices/single_invoice/invoice_section/svg/DelSvg';

const Delete_recurring_invoice = ({ invoice }) => {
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
            toast.success(`${data?.msg}`);
            let path = `${main_url}${reccurring_invoices_path}`;
            start_routing(path, 'replace');
        },
    });

    const delete_fn = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${reccurring_invoice_api_base_path}${`/${invoice_id}`}`,
        });
    };
    return (
        <>
            <Dynamic_btn
                loading={mutation.isPending}
                disabled={mutation.isPending}
                icon={<DelSvg />}
                className={`btn btn-sm btn-outline-danger gap-1.5 h-full`}
                onClick={() => {
                    delete_fn();
                }}
                text={'Delete'}
            />
        </>
    );
};

export default Delete_recurring_invoice;
