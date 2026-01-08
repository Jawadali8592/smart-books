import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { void_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const VoidInvoice = ({ invoice, onComplete }) => {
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
            onComplete();
        },
    });

    const voidInvoice = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${void_invoice_api_path}${`/${invoice_id}`}`,
        });
    };

    return (
        <>
            <Dynamic_btn
                type={'button'}
                onClick={(e) => voidInvoice(e)}
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" fill="none" viewBox="0 0 21 21">
                        <path
                            fill="currentColor"
                            d="M10.21 19.138A7.918 7.918 0 0 1 4.61 5.622a7.917 7.917 0 1 1 5.598 13.514m0-.834a7.083 7.083 0 0 0 7.083-7.083 7.08 7.08 0 0 0-1.784-4.708l-10.008 10a7.06 7.06 0 0 0 4.708 1.791m0-14.166a7.083 7.083 0 0 0-7.084 7.083 7.02 7.02 0 0 0 1.791 4.7l10-10a7.08 7.08 0 0 0-4.708-1.783"
                        ></path>
                    </svg>
                }
                text={'Void'}
                loading={mutation?.isPending}
                disabled={mutation?.isPending}
                className={'text-sm flex gap-2'}
            />
        </>
    );
};

export default VoidInvoice;
