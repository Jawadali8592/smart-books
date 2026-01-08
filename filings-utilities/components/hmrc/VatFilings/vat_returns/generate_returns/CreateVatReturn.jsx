'use client';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { create_vat_return_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_tax_filing_settings_key, rq_get_vat_returns } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const CreateVatReturn = () => {
    const router = useRouter();

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [rq_get_vat_returns] });
            queryClient.invalidateQueries({ queryKey: [rq_get_tax_filing_settings_key] });
            await revalidate();
            router.refresh();
            toast.success(`Your Vat Return is created hang on...`);
        },
    });

    const GenerateReturn = () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_vat_return_api_path}`,
            payload: {},
        });
    };
    return (
        <>
            <Dynamic_btn
                loading={mutation.isPending}
                disabled={mutation.isPending}
                text={'New return / filing'}
                type="button"
                className="btn btn-outline-primary"
                onClick={() => {
                    GenerateReturn();
                }}
            />
        </>
    );
};

export default CreateVatReturn;
