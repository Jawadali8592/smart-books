'use client';
import IconTrash from '@/components/icon/icon-trash';
import React from 'react';
import Dynamic_btn from '../../global/Dynamic_btn';
import { useMutation } from '@tanstack/react-query';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { toast } from 'sonner';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { tax_api_base_bath } from '@/books-utilities/utils/paths/Backend_paths';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import current_company_hook from '@/books-utilities/context/current_company_states';
import { useRouter } from 'next/navigation';

const DeleteTax = ({ taxinfo }) => {
    const { set_current_company, current_company } = current_company_hook();
    const router = useRouter();
    let tax_id = taxinfo?.id;

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            let newTaxes = data?.payload?.newTaxes;
            let oldOrgdata = { ...current_company };
            oldOrgdata.taxes = newTaxes;
            set_current_company(oldOrgdata);
            await revalidate();
            router.refresh();
            toast.success(`${data?.msg}`);
        },
    });

    async function delete_tax(e) {
        e.stopPropagation();
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${tax_api_base_bath}${`/${tax_id}`}`,
        });
    }

    return (
        <>
            <Dynamic_btn
                onClick={(e) => delete_tax(e)}
                icon={<IconTrashLines />}
                text={'Delete'}
                hidetext={true}
                loading={mutation?.isPending}
                disabled={mutation?.isPending}
                className={'flex gap-1'}
            />
        </>
    );
};

export default DeleteTax;
