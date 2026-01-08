import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import { write } from '@/books-utilities/components/global/SVGS/AllSvgs';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { cancelwriteoff_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const CancelWriteOffInvoice = ({ invoice }) => {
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

    const CancelwriteOffInvoice = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${cancelwriteoff_invoice_api_path}${`/${invoice_id}`}`,
        });
    };
    return (
        <>
            <Dynamic_btn
                type={'button'}
                onClick={(e) => CancelwriteOffInvoice(e)}
                icon={write}
                text={'Cancel Write off'}
                loading={mutation?.isPending}
                disabled={mutation?.isPending}
                className={'btn cursor-pointer items-center gap-2 text-[14px] font-semibold shadow-none hover:border-primary'}
            />
        </>
    );
};

export default CancelWriteOffInvoice;
