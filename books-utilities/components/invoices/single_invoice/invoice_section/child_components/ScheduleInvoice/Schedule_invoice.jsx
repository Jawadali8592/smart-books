import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { shedule_invoice_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Global_date_input from '@/components/global/Global_date_input';
import PopUp from '@/components/PopUp';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const Schedule_invoice = ({ invoice }) => {
    const { id } = invoice;
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const [model, setModel] = useState(false);
    const sending_schedule_date = watch('sending_schedule_date');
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
            setModel(false);
        },
    });

    const ScheduleInvoice = async () => {
        if (!sending_schedule_date) {
            toast.error('please select schedule date in future');
            return;
        }
        const today = new Date();
        const selected_date = new Date(sending_schedule_date);

        if (selected_date <= today) {
            toast.error('please select schedule date in future');
            return;
        }

        let data = { date: sending_schedule_date };

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${shedule_invoice_api_path}${`/${id}`}`,
            payload: data,
        });
    };

    return (
        <>
            <li
                onClick={() => {
                    setModel(true);
                }}
                className="mt-3 flex  cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:border-primary  hover:text-primary"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 14 14" fill="none">
                    <g clipPath="url(#clip0_5793_9081)">
                        <path
                            d="M7 4.6665V6.99984L7.875 7.87484M11.4012 9.59742C12.3562 10.1131 12.8333 10.3715 12.8333 10.7915C12.8333 11.2115 12.3562 11.4699 11.4012 11.9856L10.7514 12.3362C10.0182 12.7323 9.65183 12.93 9.47567 12.7865C9.044 12.4336 9.71658 11.5242 9.88167 11.2022C10.0497 10.8755 10.0462 10.7017 9.88167 10.3808C9.71658 10.0588 9.044 9.14942 9.47567 8.7965C9.65183 8.653 10.0182 8.85075 10.7514 9.24684L11.4012 9.59742Z"
                            stroke="currentColor"
                            stroke-width="0.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M7.59883 12.8028C7.40205 12.8227 7.20255 12.8328 7.00033 12.8332C3.77858 12.8332 1.16699 10.2216 1.16699 6.99984C1.16699 3.77809 3.77858 1.1665 7.00033 1.1665C10.2221 1.1665 12.8337 3.77809 12.8337 6.99984C12.8329 7.40039 12.794 7.78928 12.717 8.1665"
                            stroke="currentColor"
                            stroke-width="0.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </g>
                    <defs>
                        <clipPath id="clip0_5793_9081">
                            <rect width="14" height="14" fill="white" />
                        </clipPath>
                    </defs>
                </svg>
                Schedule
            </li>

            <PopUp modal={model} setModal={setModel} maxWidth="max-w-[850px] h-auto" modalTitle="Schedule invoice to send later">
                <div className="h-[1px] w-full bg-gray-300"></div>
                <div className="p-4 ">
                    <h3 className="pr-16  text-[14px] font-bold ">
                        Select a date for this invoice to be automatically  finalised. You will be able to edit the
invoice until this date, or disable scheduling before then.
                    </h3>

                    <h4 className="mt-9  text-[18px] font-semibold">New scheduled date:</h4>
                    <div className="mt-3 w-full max-w-[200px]">
                        <Global_date_input errors={errors} label_style={'text-[14px] font-[400]'} name={'sending_schedule_date'} register={register} validation={true} type={'date'} />
                    </div>
                    <div className="mt-10 flex items-center justify-between gap-3">
                        <button type="button" className="rounded-md bg-danger  px-4 py-2 font-helvatica text-[14px] text-white">
                            Cancel
                        </button>

                        <Dynamic_btn
                            type={'button'}
                            loading={mutation.isPending}
                            disabled={mutation.isPending}
                            onClick={() => {
                                ScheduleInvoice();
                            }}
                       
                            text={'Schedule'}
                        />
                    </div>
                </div>
            </PopUp>
        </>
    );
};

export default Schedule_invoice;
