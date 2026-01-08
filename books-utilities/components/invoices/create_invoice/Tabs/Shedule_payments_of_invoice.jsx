'use client';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { card } from '../../../global/SVGS/AllSvgs';
import { Due_date } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import Dynamic_btn from '../../../global/Dynamic_btn';
import { useMutation } from '@tanstack/react-query';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { toast } from 'sonner';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { useRouter } from 'next/navigation';
import { schedule_payments_of_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';

const Shedule_payments_of_invoice = ({ inv_id , form_obj }) => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        control,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const [selectedPayment, setSelectedPayment] = useState('Online Payments'); // Default selection

    const handleSelect = (method) => {
        setSelectedPayment(method);
    };

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            toast.success(data?.msg);
            await revalidate();
            // const path = `${main_url}${receivables_path}/${invoice?.id}`;
            // start_routing(path, 'replace');
            router.refresh();
        },
    });

    const onSubmit = async (data) => {
        // console.log(data);
        // console.log(selectedPayment);
        let invoice_id = inv_id;

        let pay_obj = {
            pay_method: selectedPayment,
        };

        // mutation.mutate({
        //     url: `${process.env.BACKEND_URL}${schedule_payments_of_invoice_api_path}/${invoice_id}`,
        //     payload: pay_obj,
        // });
    };

    return (
        <>
            <form
                className=""
                onSubmit={handleSubmit(onSubmit)}
                // onChange={handleFormEventLister}
            >
                <div>
                    <h2 className="text-[14px] font-semibold text-black">Payment Method</h2>
                    <p className="text-[14px]">Choose from connected payment methods.</p>

                    <label htmlFor='online-payments' className={`mt-3 w-full hover:border-primary cursor-pointer max-w-[350px] rounded-[6px] border p-3 ${selectedPayment === 'Online Payments' ? 'border-primary' : ''}`}>
                        <div className="mt-1 flex items-start gap-3">
                            <label className="inline-flex">
                                <input
                                id='online-payments'
                                    checked={selectedPayment === 'Online Payments'}
                                    onChange={() => handleSelect('Online Payments')}
                                    type="checkbox"
                                    className="form-checkbox outline-primary"
                                    defaultChecked
                                />
                            </label>
                            <div className="">
                                <div className="text-[14px] font-medium text-black dark:text-white">Online Payments</div>
                                <h2 className="text-[12px] text-[#888EA8]">Let customers pay by card or bank.</h2>{' '}
                            </div>
                        </div>
                    </label>

                    <label htmlFor='direct-debit' className={`mt-3 w-full max-w-[350px]  hover:border-primary cursor-pointer rounded-[6px] border p-3 ${selectedPayment === 'Direct Debits' ? 'border-primary' : ''}`}>
                        <div className="mt-1 flex items-start gap-3">
                            <label className="inline-flex">
                                <input
                                id='direct-debit'
                                    checked={selectedPayment === 'Direct Debits'}
                                    onChange={() => handleSelect('Direct Debits')}
                                    type="checkbox"
                                    className="form-checkbox outline-primary"
                                    defaultChecked
                                />
                            </label>
                            <div className="">
                                <div className="text-[14px] font-medium text-black dark:text-white">Direct Debits</div>
                                <h2 className="text-[12px] text-[#888EA8]">To enable direct debits first set up a mandate</h2>{' '}
                            </div>
                        </div>
                    </label>

                    <div className="flex items-center gap-3 ">
                        <label htmlFor='autocharge' className={`mt-3 w-full max-w-[350px] hover:border-primary cursor-pointer rounded-[6px] border p-3 ${selectedPayment === 'Autocharge Customer' ? 'border-primary' : ''}`}>
                            <div className="mt-1 flex items-start gap-3">
                                <label className="inline-flex">
                                    <input
                                    id='autocharge'
                                        checked={selectedPayment === 'Autocharge Customer'}
                                        onChange={() => handleSelect('Autocharge Customer')}
                                        type="checkbox"
                                        className="form-checkbox outline-primary"
                                        defaultChecked
                                    />
                                </label>
                                <div className="">
                                    <div className="text-[14px] font-medium text-black dark:text-white">Autocharge Customer</div>
                                    <h2 className="text-[12px] text-[#888EA8]">Automatically charge a payment method on file</h2>{' '}
                                </div>
                            </div>
                        </label>

                        <div className="mt-5 pt-5">
                            {selectedPayment === 'Autocharge Customer' && (
                                <div className="w-full">
                                    <div className="w-full max-w-[450px] rounded-[6px] border p-4 ">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-2 ">
                                                {card}
                                                <h2 className="text-[18px] font-semibold">Card number</h2>
                                            </div>
                                            <div className="flex items-center gap-2 ">
                                                {card}
                                                <h2 className="text-[18px] font-semibold">MM / YY CVC</h2>
                                            </div>
                                        </div>
                                    </div>

                                    <h2 className="mt-2 text-end text-[14px] font-semibold text-primary">Add Card</h2>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* <div className="mt-3 text-black">Create an invoice requesting payment on a specific date</div> */}

                    {/* <div className="mt-1 max-w-[350px]">
                        <GlobalDropdown
                            label_style={'text-[14px] font-[400] text-black'}
                            name={'due_date'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'Due in 30 days'}
                            setValue={setValue}
                            options={Due_date}
                            defaultValue={Due_date[0]}
                            searching={true}
                        />
                    </div> */}

                    {/* <h2 className="mt-1 text-[12px]">This invoice will be due 30 days after the invoice is finalised or sent.</h2> */}

                    <h2 className="mt-5 text-[14px] font-semibold text-primary">Manage Payment Methods</h2>
                
                
                
         <div className='flex items-center gap-4 mt-6'>
<h2 className='text-primary font-[600] text-[14px]'>Direct debit retries</h2>
        <label className="w-7 h-4 relative cursor-pointer mb-0">
            <input type="checkbox" className="peer absolute w-full h-full opacity-0 z-10 focus:ring-0 focus:outline-none cursor-pointer" id="custom_switch_checkbox2" />
            <span className="rounded-full border border-[#adb5bd] bg-white peer-checked:bg-primary peer-checked:border-primary dark:bg-dark block h-full before:absolute ltr:before:left-0.5 rtl:before:right-0.5 ltr:peer-checked:before:left-3.5 rtl:peer-checked:before:right-3.5 peer-checked:before:bg-white before:bg-[#adb5bd] dark:before:bg-white-dark before:bottom-[2px] before:w-3 before:h-3 before:rounded-full before:transition-all before:duration-300"></span>
        </label>

            </div>  


            <p className='mt-5'>We retry payments every 7 working days, which is the fastest time possible given scheme rules.
<br/>We do not charge for retries.</p>

                
                </div>
                {/* <div className="flex justify-end ">
                    <Dynamic_btn text={'Submit'} type={'submit'} loading={mutation.isPending} disabled={mutation.isPending} />
                </div> */}
            </form>
        </>
    );
};

export default Shedule_payments_of_invoice;
