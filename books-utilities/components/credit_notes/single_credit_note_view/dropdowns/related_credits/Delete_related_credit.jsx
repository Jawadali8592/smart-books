'use client';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import { delete_red_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { credits_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getCreditsAppliedOnInvoice_rq_key, getCreditsOfCustomers_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const Delete_related_credit = ({ credit }) => {
    const router = useRouter();
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [getCreditsOfCustomers_rq_key] });
            queryClient.invalidateQueries({ queryKey: [getCreditsAppliedOnInvoice_rq_key] });
            router.refresh();
            await revalidate();
            toast.success(`Your credit is deleted`);
            // replace(`/app/${data?.company_id}/home`);
        },
    });

    async function delete_credit(credit_id) {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${credits_api_path}${`/${credit_id}`}`,
        });
    }

    return (
        <>
            <div>
                {mutation.isPending ? (
                    <>
                        {' '}
                        <WheelLoaderIcon className="h-5 w-5 text-danger" />
                    </>
                ) : (
                    <>
                        <button
                            onClick={() => {
                                delete_credit(credit?.id);
                            }}
                            className=""
                        >
                            <i> {delete_red_svg}</i>
                        </button>
                    </>
                )}
            </div>
        </>
    );
};

export default Delete_related_credit;
