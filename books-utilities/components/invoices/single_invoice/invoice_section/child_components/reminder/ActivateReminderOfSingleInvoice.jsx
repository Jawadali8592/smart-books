import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { activate_reminder_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import IconClock from '@/components/icon/icon-clock';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const ActivateReminderOfSingleInvoice = ({ invoice }) => {
    const { id } = invoice;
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

    const StartReminder = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${activate_reminder_invoice_api_path}${`/${id}`}`,
        });
    };

    return (
        <>
            <Dynamic_btn
                onClick={() => {
                    StartReminder();
                }}
                loading={mutation.isPending}
                disabled={mutation.isPending}
                text={'Start Reminder'}
                icon={<IconClock />}
                className={'mt-3 flex  cursor-pointer items-center gap-2 rounded-[6px]  border px-4 py-2 text-[14px]  hover:!bg-primary  hover:!text-white'}
            />
        </>
    );
};

export default ActivateReminderOfSingleInvoice;
