// components/Create_add_bank_form.js
'use client';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import Currency_dropdown_rhf from '@/books-utilities/components/global/Currency_dropdown_rhf';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { banking_page_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { create_bank_accounts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';

const Create_add_bank_form = () => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm();

    const { start_routing } = custom_router_hook();
    const { main_url } = main_url_hook();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            if (data?.payload?.bank_account_id) {
                toast.success(`Your Bank account is created`);
                // const path = `${data?.payload?.bank_account_id}`;
                const path = `${main_url}${banking_page_path}`;
                start_routing(path, 'replace');
            }

            router.refresh();
        },
    });

    const onSubmit = (data) => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_bank_accounts_api_path}`,
            payload: data,
        });
    };

    const accountType = watch('account_type');

    return (
        <div className="">
            <div className="my-5 text-[14px] font-[600]">
                <span className="text-primary">SmartHub .</span> Add Bank
            </div>

            <div className=" flex flex-wrap items-center justify-center gap-4 rounded-md bg-white  p-4 px-6 py-7 shadow-cardbox dark:border-[#191e3a] dark:bg-black md:justify-between">
                <h2 className="text-[18px] dark:text-dark-light font-[700]">Add Bank or Credit Card</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6  max-w-[820px] rounded-[6px] bg-white p-6 shadow-md dark:bg-black">
                <h3 className="text-[18px] dark:text-dark-light font-semibold">Add Credit Card</h3>

                {/* Select Account Type */}
                <div className="mb-4">
                    <div className="mt-5 flex flex-wrap items-center gap-4 md:gap-16">
                        <label className="block dark:text-dark-light text-[14px] ">Select Account Type</label>
                        <div className="mt-2 flex items-center gap-5 ">
                            <label className="flex dark:text-dark-light items-center space-x-2">
                                <input type="radio" value="Bank" {...register('account_type', { required: true })} className="form-radio" />
                                <span>Bank</span>
                            </label>
                            <label className="flex dark:text-dark-light items-center space-x-2">
                                <input type="radio" value="Credit" {...register('account_type', { required: true })} className="form-radio" />
                                <span>Credit</span>
                            </label>
                        </div>
                    </div>
                    {errors.accountType && <p className="text-sm text-red-500">Please select an account type.</p>}
                </div>

                <div className="w-full  gap-5 md:flex">
                    {/* Account Name */}
                    <div className="mb-4 w-full max-w-[375px]">
                        <label className="block text-[14px] font-semibold dark:text-dark-light text-gray-700">Account Name</label>
                        <input type="text" {...register('account_name', { required: true })} className="form-input" />
                        {errors.accountName && <p className="text-sm text-red-500">Account name is required.</p>}
                    </div>

                    {/* Account Code */}
                    <div className="mb-4 w-full max-w-[375px]">
                        <label className="block text-[14px] font-semibold dark:text-dark-light text-gray-700">Account Code</label>
                        <input type="text" {...register('account_code', { required: true })} className="form-input" />
                        {errors.accountCode && <p className="text-sm text-red-500">Account code is required.</p>}
                    </div>
                </div>

                <div className="w-full  gap-5 md:flex">
                    {/* Currency */}
                    <div className="mb-4 w-full max-w-[375px]">
                        <label className="block text-[14px] font-semibold dark:text-dark-light text-gray-700">Currency</label>
                        <Currency_dropdown_rhf
                            searching={true}
                            register={register}
                            name={'currency'}
                            validation={true}
                            errors={errors}
                            setValue={setValue}
                            watch={watch}
                            input={true}
                            defaultValue={null}
                            // placeholder={"GBP"}
                        />
                    </div>

                    {/* Conditional Fields */}
                    {accountType === 'Bank' && (
                        <>
                            {/* Account Number */}
                            <div className="mb-4 w-full max-w-[375px]">
                                <label className="block text-[14px] font- dark:text-dark-light text-gray-700">Account Number / IBAN</label>
                                <input type="text" {...register('account_number', { required: true })} className="form-input" />
                                {errors.accountNumber && <p className="text-sm text-red-500">Account number is required.</p>}
                            </div>
                        </>
                    )}

                    {accountType === 'Credit' && (
                        <div className="mb-4 w-full max-w-[375px]">
                            <label className="block text-[14px] font-semibold dark:text-dark-light text-gray-700">Bank Name</label>
                            <input type="text" {...register('bank_name', { required: true })} className="form-input" />
                            {errors.bankName && <p className="text-sm text-red-500">Bank name is required.</p>}
                        </div>
                    )}
                </div>

                <div className="w-full  gap-5 md:flex">
                    {/* Bank Name */}

                    {accountType === 'Bank' && (
                        <div className="mb-4 w-full max-w-[375px]">
                            <label className="block text-[14px] dark:text-dark-light font-semibold text-gray-700">Bank Name</label>
                            <input type="text" {...register('bank_name', { required: true })} className="form-input" />
                            {errors.bankName && <p className="text-sm text-red-500">Bank name is required.</p>}
                        </div>
                    )}

                    {/* Routing Number */}
                    {accountType === 'Bank' && (
                        <div className="mb-4 w-full max-w-[375px]">
                            <label className="block text-[14px] font-semibold dark:text-dark-light text-gray-700">Routing Number / Sort Code</label>
                            <input type="text" {...register('routing_number', { required: true })} className="form-input" />
                            {errors.routingNumber && <p className="text-sm text-red-500">Routing number is required.</p>}
                        </div>
                    )}
                </div>

                {/* Description */}
                <div className="mb-4">
                    <label className="block text-[14px]  font-semibold dark:text-dark-light text-gray-700">Description</label>
                    <textarea {...register('description')} className="form-input mt-2 block w-full rounded border-[1px] shadow-sm"></textarea>
                </div>

                {/* Make Primary */}
                <div className="mb-4 mt-2 flex items-center">
                    <input type="checkbox" {...register('is_primary_account')} className="form-checkbox" />
                    <span className="ml-2">Make this primary</span>
                </div>

                {/* Submit Button */}
                <div className="mt-6  flex gap-4">
                    
                      <DynamicLinkCover applybaseurl={true} link={`/smart-hub/banking`} className={''}>
                    
                    <button type="button" className="btn btn-outline-danger">
                        Cancel
                    </button>
                      </DynamicLinkCover>
                    <Bluebtn type={'submit'} loading={mutation.isPending} className={'btn btn-primary'} text={'Save'} disabled={mutation.isPending} />
                </div>
            </form>
        </div>
    );
};

export default Create_add_bank_form;
