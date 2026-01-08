import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import main_url_hook from '@/books-utilities/context/main_url_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { mark_sent_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const MarkSentInvoice = ({ invoice }) => {
    let invoice_id = invoice?.id || null;

    const router = useRouter();



    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),

        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            toast.success(`${data?.msg}`);
        },
    });

    const marksent = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${mark_sent_invoice_api_path}${`/${invoice_id}`}`,
        });
    };
    return (
        <>
            <Dynamic_btn type={'button'} onClick={(e) => marksent(e)} text={'Mark As Sent'} loading={mutation?.isPending} disabled={mutation?.isPending} className={'btn btn-outline-primary btn-sm'} />
        </>
    );
};

export default MarkSentInvoice;
