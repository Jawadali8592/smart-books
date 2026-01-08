'use client';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { delete_paymentrefund_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getSinglePayments_refunds_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { toast } from 'sonner';

const DeleteSingleRefund = ({ refundInfo }) => {
    let refundId = refundInfo?.id;
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [getSinglePayments_refunds_rq_key] });
            await revalidate();
            toast.success(`Your Refund is deleted`);
        },
    });

    async function delete_refund(e) {
        e.stopPropagation();
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${delete_paymentrefund_base_api_path}${`/${refundId}`}`,
        });
    }
    return (
        <>
            <Dynamic_btn onClick={(e) => delete_refund(e)} icon={<IconTrashLines />} hidetext={true} loading={mutation?.isPending} disabled={mutation?.isPending} className={'p-1'} />
        </>
    );
};

export default DeleteSingleRefund;
