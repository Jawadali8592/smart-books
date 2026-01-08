import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';
import Dynamic_btn from '../../global/Dynamic_btn';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { contact_base_api_path } from '@/books-utilities/utils/paths/Backend_paths';

const DeleteContact = ({ contactInfo }) => {
    const router = useRouter();
    let contactId = contactInfo?.id;

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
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

    async function delete_tax(e) {
        e.stopPropagation();
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${contact_base_api_path}${`/${contactId}`}`,
        });
    }

    return (
        <>
            <Dynamic_btn
                onClick={(e) => delete_tax(e)}
                icon={<IconTrashLines className="text-danger" />}
                hidetext={true}
                loading={mutation?.isPending}
                disabled={mutation?.isPending}
                className={'flex text-danger'}
            />
        </>
    );
};

export default DeleteContact;
