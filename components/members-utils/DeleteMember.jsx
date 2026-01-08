import React from 'react';
import IconTrashLines from '../icon/icon-trash-lines';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { delete_status_memeber } from '@/books-utilities/utils/paths/Backend_paths';
import revalidate from '@/books-utilities/utils/actions/revalidations';

const DeleteMember = ({ member }) => {
    const router = useRouter();
    let member_id = member?.id;

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            toast.success(`${data?.message}`);
        },
    });
    async function delete_member(e) {
        e.stopPropagation();
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${delete_status_memeber}/${member_id}`,
        });
    }

    return (
        <>
            <Dynamic_btn onClick={(e) => delete_member(e)} icon={<IconTrashLines />} hidetext={true} loading={mutation?.isPending} disabled={mutation?.isPending} className={'flex gap-1'} />
        </>
    );
};

export default DeleteMember;
