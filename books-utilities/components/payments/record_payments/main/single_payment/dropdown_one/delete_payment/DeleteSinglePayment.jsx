'use client';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { delete_childpayments_api_path, delete_single_record_payment } from '@/books-utilities/utils/paths/Backend_paths';
import { getPaymentsOfSingleInvoice_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const DeleteSinglePayment = ({ paymentInfo }) => {
    // console.log(paymentInfo);
    const queryClient = useQueryClient();
    const router = useRouter();

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [getPaymentsOfSingleInvoice_rq_key] });
            await revalidate();
            router.refresh();
            toast.success(`Your payment is deleted`);
        },
    });

    const pay_id = paymentInfo?.id || undefined;
    // const pay_id = "12345678";
    async function delete_payment(e) {
        e.stopPropagation();
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${delete_childpayments_api_path}${`/${pay_id}`}`,
            query: { parent_id: paymentInfo?.parent_payment?.id },
        });
    }

    return (
        <>
            <Dynamic_btn onClick={(e) => delete_payment(e)} icon={<IconTrashLines />} hidetext={true} loading={mutation?.isPending} disabled={mutation?.isPending} className={'p-1'} />
        </>
    );
};

export default DeleteSinglePayment;
