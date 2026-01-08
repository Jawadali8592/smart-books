'use client';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { create_vat_return_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_vat_returns } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import Global_date_input from '@/components/global/Global_date_input';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import IconX from '@/components/icon/icon-x';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const Create_vat_return = () => {
    const { top_up_modal_key, set_top_up_modal_state } = top_up_modal_hook();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        watch,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            queryClient.invalidateQueries({ queryKey: [rq_get_vat_returns] });

            // if (modal) {
            //   set_selected_customer(data?.payload);
            // }

            toast.success(`Your Vat Return is created hang on...`);
            set_top_up_modal_state(null);
            // reset();

            // replace(`/app/${data?.company_id}/home`);
        },
    });

    const onSubmit = (data) => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_vat_return_api_path}`,
            payload: data,
        });
    };
    return (
        <>
            <div>
                <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                    <div className="text-lg font-bold">Create new VAT Return</div>
                    <button type="button" onClick={() => set_top_up_modal_state(null)} className="text-white-dark hover:text-dark">
                        <IconX />
                    </button>
                </div>
                <div className="p-5">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="my-2">
                            <Global_date_input type={'date'} label={'Start date*'} name={'start_date'} register={register} validation={true} errors={errors} placeholder={'select start date'} />
                        </div>

                        <div className="my-2">
                            <Global_date_input type={'date'} label={'End date*'} name={'end_date'} register={register} validation={true} errors={errors} placeholder={'select start date'} />
                        </div>

                        <div className="mt-8 flex items-center justify-between">
                            <button type="button" onClick={() => set_top_up_modal_state(null)} className="btn btn-outline-danger">
                                Discard
                            </button>
                            <Dynamic_btn type={'submit'} text={'Save'} loading={mutation.isPending} disabled={mutation.isPending} className={'btn btn-primary'} />
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Create_vat_return;
