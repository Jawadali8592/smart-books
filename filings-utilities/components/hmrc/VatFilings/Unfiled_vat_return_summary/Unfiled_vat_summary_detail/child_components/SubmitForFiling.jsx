'use client';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { hmrc_filings_page_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { file_vat_returns_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';
import fphHeaders from '@/books-utilities/utils/helper_functions/IpFunctions/fraudPreventionHeaders/FphHeaders';

const SubmitForFiling = ({ vat_return, report }) => {
    const { start_routing } = custom_router_hook();
    const { main_url } = main_url_hook();
    const router = useRouter();

    if (vat_return?.filed == true) {
        return null;
    }

    const mutation = useMutation({
        mutationFn: ({ url, payload, headers }) => upload_api_template_fn({ url, payload, headers }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            if (data?.success) {
                toast.success(`Marked as filed`);
                const path = main_url + `${hmrc_filings_page_path}`;
                start_routing(path, 'replace');
            }
            router.refresh();
        },
    });

    const submit = async () => {
        const box5 = report.find((obj) => {
            if (obj.name == 'box5') {
                return obj;
            }
        });
        let body = { vat_payable_amount: box5?.amount, report };
        const headers = await fphHeaders();
    

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${file_vat_returns_api_path}/${vat_return?.id}`,
            payload: body,
            headers
        });
    };

    return (
        <div className="flex w-full justify-end">
            <Dynamic_btn
                text={'Marked as Filed'}
                onClick={() => {
                    submit();
                }}
                loading={mutation.isPending}
                disabled={mutation.isPending}
            />
        </div>
    );
};

export default SubmitForFiling;
