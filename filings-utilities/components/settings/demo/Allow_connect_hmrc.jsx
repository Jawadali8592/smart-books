'use client';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { allow_with_hmrc, connect_with_hmrc } from '@/books-utilities/utils/paths/Backend_paths';
import { hmrc_page_path } from '@/filings-utilities/pages_paths/filings_pages_paths';

import { useMutation } from '@tanstack/react-query';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const Allow_connect_hmrc = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const mutation_get = useMutation({
        mutationFn: ({ url, query }) => get_api_template(url, query),
        onError: (error, variables, context) => {
            toast.error(error.message);
            console.log(error.message);
        },
        onSuccess: async (data, variables, context) => {
            if (data.redirectUrl) {
                window.location.href = data.redirectUrl;
            }
        },
    });

    async function connect_hmrc() {
        const currentpath = pathname;
        let code = searchParams.get('code');
        let org_id = searchParams.get('state');
        console.log(code , org_id , +currentpath)

        // mutation_get.mutate({
        //     url: `${process.env.BACKEND_URL}${allow_with_hmrc}`,
        //     query: { frontend_path: `${window.location.origin}/filings/${org_id}/${hmrc_page_path}`, code: code, org_id: org_id },
        // });
    }

    return (
        <div>
            <Bluebtn
                loading={mutation_get.isPending}
                onClick={() => {
                    connect_hmrc();
                }}
                disabled={mutation_get.isPending}
                text={'Allow Hmrc to connect'}
                className={'btn btn-primary mx-auto'}
                type={'button'}
            />
        </div>
    );
};

export default Allow_connect_hmrc;
