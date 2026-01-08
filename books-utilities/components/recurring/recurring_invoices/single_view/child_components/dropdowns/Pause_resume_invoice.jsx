import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { pause_reccurring_invoice_api_base_path, resume_reccurring_invoice_api_base_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const Pause_resume_invoice = ({ invoice }) => {
    let inv_id = invoice?.id;
    const router = useRouter();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            toast.success(`${data?.msg || ''}`);
        },
    });

    const onPause = (data) => {
        if (invoice?.status == 'active') {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${pause_reccurring_invoice_api_base_path}/${inv_id || ''}`,
                payload: data,
            });
        } else if (invoice?.status == 'stopped') {
            mutation.mutate({
                url: `${process.env.BACKEND_URL}${resume_reccurring_invoice_api_base_path}/${inv_id || ''}`,
                payload: data,
            });
        }
    };
    let text = '';
    if (invoice?.status == 'active') {
        text = 'Pause';
    } else if (invoice?.status == 'stopped') {
        text = 'Resume';
    }
    return (
        <Dynamic_btn
            loading={mutation.isPending}
            disabled={mutation.isPending}
            text={text}
            cla
            type={'button'}
            onClick={() => {
                onPause();
            }}
            className={'hover:!text-white w-full'}
            // className={'m-1 bg-pink p-2 dark:bg-primary dark:text-white'}
        />
    );
};

export default Pause_resume_invoice;
