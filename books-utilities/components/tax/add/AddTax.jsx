'use client';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import current_company_hook from '@/books-utilities/context/current_company_states';
import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { addtax_api_bath, create_vat_return_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_vat_returns } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
import Global_date_input from '@/components/global/Global_date_input';
import Global_number_input from '@/components/global/Global_number_input';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import IconX from '@/components/icon/icon-x';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const AddTax = () => {
    const { top_up_modal_key, set_top_up_modal_state } = top_up_modal_hook();
    const { set_current_company, current_company } = current_company_hook();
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
            let newTaxes = data?.payload?.newTaxes;
            let oldOrgdata = { ...current_company };
            oldOrgdata.taxes = newTaxes;
            set_current_company(oldOrgdata);
            await revalidate();
            router.refresh();
            toast.success(`${data?.msg}`);
            set_top_up_modal_state(null);
        },
    });

    const onSubmit = (data) => {
        data.symbol = `${data.value} %`;
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${addtax_api_bath}`,
            payload: data,
        });
    };
    return (
        <>
            <div>
                <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                    <div className="text-lg font-bold">Create new VAT</div>
                    <button type="button" onClick={() => set_top_up_modal_state(null)} className="text-white-dark hover:text-dark">
                        <IconX className="text-danger" />
                    </button>
                </div>
                <div className="p-5">
                    <div className="">
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className=" max-w-[330px]">
                                <GlobalTextInput label={'VAT Name*'} name={'name'} register={register} validation={true} setValue={setValue} errors={errors} placeholder={'Tax name'} />
                            </div>
                            <div className=" mt-3 max-w-[330px]">
                                <Global_number_input label={'Rate (%)*'} name={'value'} register={register} validation={number_validation_required} errors={errors} placeholder={'00'} />
                            </div>
                            <div className="mt-5 flex items-center justify-end gap-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        set_top_up_modal_state(null);
                                    }}
                                    className="btn btn-outline-danger"
                                >
                                    Cancel
                                </button>
                                <Dynamic_btn type={'Submit'} text={'Save'} loading={mutation.isPending} disabled={mutation.isPending} />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AddTax;
