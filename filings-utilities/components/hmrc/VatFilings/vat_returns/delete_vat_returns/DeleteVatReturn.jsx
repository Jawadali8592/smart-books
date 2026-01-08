'use client';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { vat_returns_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_tax_filing_settings_key, rq_get_vat_returns } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import IconTrash from '@/components/icon/icon-trash';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const DeleteVatReturn = ({ vat_return }) => {
    let vat_return_id = vat_return?.id || null;

    const router = useRouter();
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),

        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [rq_get_vat_returns] });
            queryClient.invalidateQueries({ queryKey: [rq_get_tax_filing_settings_key] });
            await revalidate();
            router.refresh();
            toast.success(`Vat return is Deleted`);
        },
    });

    const delete_fn = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${vat_returns_api_path}${`/${vat_return_id}`}`,
        });
    };

    return (
        <div className="px-2">
            <Dynamic_btn
                onClick={() => {
                    delete_fn();
                }}
                hidetext={true}
                text={''}
                icon={<IconTrash />}
                loading={mutation.isPending}
                disabled={mutation.isPending}
                className={'h-6 w-6 bg-transparent text-danger'}
            />
        </div>
    );
};

export default DeleteVatReturn;
