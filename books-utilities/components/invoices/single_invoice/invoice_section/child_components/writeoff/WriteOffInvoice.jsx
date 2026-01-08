import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import { write } from '@/books-utilities/components/global/SVGS/AllSvgs';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { writeoff_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const WriteOffInvoice = ({ invoice }) => {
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

    const writeOffInvoice = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${writeoff_invoice_api_path}${`/${invoice_id}`}`,
        });
    };
    return (
        <>
            <Dynamic_btn
                type={'button'}
                onClick={(e) => writeOffInvoice(e)}
                icon={<svg height="21" width="25" fill="none" viewBox="0 0 25 21" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M4.93604 6.47055C4.93604 4.87793 4.93604 4.08246 5.52204 3.58762C6.10804 3.09277 7.05004 3.09277 8.93604 3.09277H16.936C18.822 3.09277 19.764 3.09277 20.35 3.58762C20.936 4.08246 20.936 4.87793 20.936 6.47055V13.2261C20.936 15.6142 20.936 16.8091 20.057 17.5505C19.179 18.2928 17.764 18.2928 14.936 18.2928H10.936C8.10804 18.2928 6.69304 18.2928 5.81504 17.5505C4.93604 16.8091 4.93604 15.6142 4.93604 13.2261V6.47055Z"
            stroke="currentColor"
        />
        <path d="M15.936 15.7594V18.2927M9.93604 15.7594V18.2927M9.93604 7.31494H15.936M9.93604 10.6927H15.936" stroke="currentColor" strokeLinecap="round" />
    </svg>}
                text={'Write off'}
                loading={mutation?.isPending}
                disabled={mutation?.isPending}
                className={'btn cursor-pointer items-center gap-2 text-[14px] font-semibold shadow-none hover:border-primary'}
            />
        </>
    );
};

export default WriteOffInvoice;
