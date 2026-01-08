import React from 'react';
import Dynamic_btn from '../../global/Dynamic_btn';
import { useMutation } from '@tanstack/react-query';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { toast } from 'sonner';
import SelectedRows_states from '@/books-utilities/context/SelectedRows_states';
import { bulk_mark_as_sent_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useRouter } from 'next/navigation';
import revalidate from '@/books-utilities/utils/actions/revalidations';

const InvoiceBulkMarkAsSent = ({ className = '' }) => {
    const { selectedRows, setSelectedRows } = SelectedRows_states();
    const router = useRouter();
    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            toast.success(`${data?.msg || data?.message}`);
            setSelectedRows([]);
        },
    });
    const onSubmit = () => {
        let obj = { invoicesArray: selectedRows };
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${bulk_mark_as_sent_invoice_api_path}`,
            payload: obj,
        });
    };
    return (
        <>
            <Dynamic_btn onClick={(e) => onSubmit(e)} text={'Mark as Sent'} type={'button'} loading={mutation?.isPending} disabled={mutation?.isPending} className={className} />
        </>
    );
};

export default InvoiceBulkMarkAsSent;
