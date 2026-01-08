'use client';
import { items_page_path } from '@/books-utilities/links/ALL_links';
import main_url_hook from '@/books-utilities/context/main_url_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { products_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';

const Delete_item = ({ item }) => {
    const { start_routing } = custom_router_hook();
    const router = useRouter();
    const { main_url } = main_url_hook();

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            toast.success(`Your Item is deleted`);
            const path = main_url + items_page_path;
            start_routing(path, 'replace');

            // replace(`/app/${data?.company_id}/home`);
        },
    });

    const item_id = item?.id;

    async function del_item() {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${products_api_path}${`/${item_id}`}`,
        });
    }
    return (
        <>
            <Dynamic_btn
                className={'rounded-[6px] hover:!bg-primary hover:!text-white'}
                onClick={() => {
                    del_item();
                }}
                loading={mutation.isPending}
                disabled={mutation.isPending}
                text={'Delete'}
                type={'button'}
            />
        </>
    );
};

export default Delete_item;
