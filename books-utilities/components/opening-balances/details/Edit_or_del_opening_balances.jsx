'use client';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { edit_balance_detail_page_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { opening_balance_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import IconEdit from '@/components/icon/icon-edit';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';
import Dynamic_btn from '../../global/Dynamic_btn';

const Edit_or_del_opening_balances = ({ data }) => {
    const router = useRouter();
    const { main_url } = main_url_hook();
    const { start_routing } = custom_router_hook();

    let id = data?.id;

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            toast.success(`Your Opening Balance is deleted`);
            const path = main_url + edit_balance_detail_page_path;
            start_routing(path, 'replace');
            router.refresh();
        },
    });

    const delete_opening_balance = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${opening_balance_api_path}${`/${id}`}`,
        });
    };

    return (
        <>
            <div className="flex gap-4">
                <div className="w-[100px]">
                    <Link href={`edit`} className="btn btn-primary gap-2">
                        <IconEdit />
                        Edit
                    </Link>
                </div>

                <Dynamic_btn
                    text={'Delete'}
                    icon={<IconTrashLines />}
                    className={'btn btn-danger gap-2'}
                    type={'button'}
                    onClick={() => {
                        delete_opening_balance();
                    }}
                    loading={mutation.isPending}
                    disabled={mutation.isPending}
                />
            </div>
        </>
    );
};

export default Edit_or_del_opening_balances;
