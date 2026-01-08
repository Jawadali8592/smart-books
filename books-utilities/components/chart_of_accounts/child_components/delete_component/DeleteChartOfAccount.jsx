'use client';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { chart_of_accounts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const DeleteChartOfAccount = ({ account }) => {
    const router = useRouter();

    const account_id = account.id;

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            toast.success(`Chart of Account is Deleted`);
        },
    });

    const delete_account = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${chart_of_accounts_api_path}${`/${account_id}`}`,
        });
    };

    return (
        <>
            <div className="px-2">
                <Bluebtn
                className={"btn btn-primary"}
                    onClick={() => {
                        delete_account();
                    }}
                    type={'button'}
                    text={'Delete'}
                    disabled={mutation.isPending}
                    loading={mutation.isPending}
                />
            </div>
        </>
    );
};

export default DeleteChartOfAccount;
