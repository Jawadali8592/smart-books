import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { connect_with_hmrc_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import React from 'react';
import { toast } from 'sonner';

const GotoHmrc = () => {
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
        const currentpath = window.location.href
        mutation_get.mutate({
            url: `${connect_with_hmrc_api_path}`,
            query: { frontend_path: currentpath },
        });
    }
    return (

        <div className='my-auto h-full'>

            <Dynamic_btn
                loading={mutation_get.isPending}
                onClick={() => {
                    connect_hmrc();
                }}
                disabled={mutation_get.isPending}
                text={'Authorize SmartBooks at HMRC'}
                className={'btn btn-primary mx-auto'}
                type={'button'}
            />
        </div>
    );
};

export default GotoHmrc;
