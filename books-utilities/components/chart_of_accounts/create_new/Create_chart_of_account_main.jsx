'use client';
import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { create_chart_of_accounts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import IconX from '@/components/icon/icon-x';
import { useMutation } from '@tanstack/react-query';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Bluebtn from '../../global/Bluebtn';
import Advance_accounts_dropdown from '../child_components/advance/Advance_accounts_dropdown';
import Advance_main_accounts_dropdown from '../child_components/advance/main_account_dropdown/Advance_main_accounts_dropdown';
import { useRouter } from 'next/navigation';
import revalidate from '@/books-utilities/utils/actions/revalidations';

const Create_chart_of_account_main = () => {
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

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();

            // if (modal) {
            //   set_selected_customer(data?.payload);
            // }

            toast.success(`Your Account is created hang on...`);
            set_top_up_modal_state(null);
            // reset();

            // replace(`/app/${data?.company_id}/home`);
        },
    });

    const onSubmit = (data) => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_chart_of_accounts_api_path}`,
            payload: data,
        });
    };

    return (
        <>
            <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                <div className="text-lg font-bold">Create Account</div>
                <button type="button" onClick={() => set_top_up_modal_state(null)} className="text-white-dark hover:text-dark">
                 <svg height="25" width="25" fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
	<path d="M18.2681 6.53906L6.26807 18.5391" stroke="#D25747" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"/>
	<path d="M6.26807 6.53906L18.2681 18.5391" stroke="#D25747" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"/>
</svg>
                </button>
            </div>
            <div className="p-5">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="my-2">
                        <Advance_main_accounts_dropdown
                            label={'Account Type*'}
                            name={'account_type'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'Select an account type'}
                            setValue={setValue}
                            label_style={'dark:text-white text-[14px] font-[400]'}
                            options={[]}
                            defaultValue={null}
                            searching={true}
                        />
                    </div>
                    <div className="my-2 mt-3">
                        <GlobalTextInput label={'Account Name*'} name={'account_name'} register={register} validation={true} errors={errors} placeholder={'name of Account'} />
                    </div>

                    <div className="my-2 mt-3">
                        <GlobalTextInput label={'Account Code'} name={'account_number'} register={register} errors={errors} placeholder={'Account reference code'} />
                    </div>
                    <div className="my-2 mt-3">
                        <label htmlFor="" className="font-helvatica text-[14px] text-light_black dark:text-white">
                            VAT Return Preference
                        </label>
                        <div className="flex items-center mt-3">
                           

 <label className="w-7 h-4 relative cursor-pointer mb-0">
            <input type="checkbox" {...register('include_in_vat_return')}  className="peer absolute w-full h-full opacity-0 z-10 focus:ring-0 focus:outline-none cursor-pointer" id="custom_switch_checkbox1" />
            <span className="rounded-full border border-[#adb5bd] bg-white peer-checked:bg-primary peer-checked:border-primary dark:bg-dark block h-full before:absolute ltr:before:left-0.5 rtl:before:right-0.5 ltr:peer-checked:before:left-3.5 rtl:peer-checked:before:right-3.5 peer-checked:before:bg-white before:bg-[#adb5bd] dark:before:bg-white-dark before:bottom-[2px] before:w-3 before:h-3 before:rounded-full before:transition-all before:duration-300"></span>
        </label>


                            <p className="px-2 text-sm">Include Transaction in VAT Return</p>
                        </div>
                    </div>

                    <div className="my-2 mt-3">
                        <Global_textarea_input errors={errors} label={'Description'} name={'desc'} rows={'4'} cols={'30'} placeholder={'description'} register={register} />
                    </div>

                    <div className="mt-8 flex items-center justify-between">
                        <button type="button" onClick={() => set_top_up_modal_state(null)} className="btn btn-outline-danger">
                            Discard
                        </button>
                        <Bluebtn className={"btn btn-primary"} type={'submit'} text={'Save'} loading={mutation.isPending} disabled={mutation.isPending} />
                    </div>
                </form>
            </div>
        </>
    );
};

export default Create_chart_of_account_main;
