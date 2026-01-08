'use client';

import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import current_company_hook from '@/books-utilities/context/current_company_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { create_tax_filings_settings_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Dropdown from '@/components/dropdown';
import Global_date_input from '@/components/global/Global_date_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import moment from 'moment';
import IconInfoTriangle from '@/components/icon/icon-info-triangle';
import { rq_get_tax_filing_settings_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';

export default function ConnectOnYourOwn({ defaultSettings }) {
    let vatReturnsExist = defaultSettings?.existingVatReturns || 0;

    const router = useRouter();
    const { current_company } = current_company_hook();
    const defaultStartDate = current_company?.createdAt;
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm();
    let startdate_fieldname = 'startDate';
    let periodtype_fieldname = 'reporting_period_type';
    let selectedDate = watch(startdate_fieldname);
    let selectedPeriodType = watch(periodtype_fieldname);

    const [timePeriod, setTimePeriod] = useState('Quarterly');
    const [nearestDate, setNearestDate] = useState('');
    const [selectedPeriod, setSelectedPeriod] = useState('');

    useEffect(() => {
        if (selectedPeriod) {
            calculateNearestDate(selectedDate, selectedPeriod);
        }
    }, [selectedDate]);

    const getLastDayOfMonth = (year, month) => {
        // Create a date object for the first day of the next month, then subtract one day
        const lastDay = new Date(year, month, 0).getDate();

        return lastDay;
    };

    const findNearestDate = (selectedMonths, selectedDate) => {
        const currentYear = selectedDate.getFullYear();
        const currentMonth = selectedDate.getMonth() + 1;

        let nearestDate = null;
        let minDiff = Infinity;

        for (let month of selectedMonths) {
            month = parseInt(month);
            const lastDay = getLastDayOfMonth(currentYear, month);
            const potentialDate = new Date(currentYear, month - 1, lastDay);

            if (potentialDate >= selectedDate) {
                const diff = potentialDate - selectedDate;
                if (diff < minDiff) {
                    minDiff = diff;
                    nearestDate = potentialDate;
                }
            }
        }

        if (!nearestDate) {
            // If all possible dates are in the past, consider next year's dates
            for (let month of selectedMonths) {
                month = parseInt(month);
                const lastDay = getLastDayOfMonth(currentYear + 1, month);
                const potentialDate = new Date(currentYear + 1, month - 1, lastDay);
                const diff = potentialDate - selectedDate;
                if (diff < minDiff) {
                    minDiff = diff;
                    nearestDate = potentialDate;
                }
            }
        }

        return nearestDate;
    };

    const handlePeriodChange = (e) => {
        const selectedMonths = e.target.value.split(',');
        setSelectedPeriod(selectedMonths);
        calculateNearestDate(selectedDate, selectedMonths);
    };

    const calculateNearestDate = (date, months) => {
        const selectedDateObj = new Date(date);
        const nearest = findNearestDate(months, selectedDateObj);
        if (nearest) {
            const localDate = new Date(nearest.getTime() - nearest.getTimezoneOffset() * 60000).toISOString().substr(0, 10);
            setNearestDate(localDate);
        } else {
            setNearestDate('No valid date found');
        }
    };
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [rq_get_tax_filing_settings_key] });
            await revalidate();
            router.refresh();
            toast.success(`${data?.msg}`);
        },
    });

    const onSubmit = (data) => {
        data.online_filings = false;
        if (selectedPeriodType == 'quarterly') {
            data.endDate = nearestDate;
        } else {
            data.period = null;
        }

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_tax_filings_settings_api_path}`,
            payload: data,
        });
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="md:pl-6">
                    <div className=" mt-4 max-w-[330px]">
                        <GlobalDropdown
                            label={'Reporting Period'}
                            name={periodtype_fieldname}
                            register={register}
                            errors={errors}
                            validation={true}
                            placeholder={'Reporting Period'}
                            setValue={setValue}
                            options={['quarterly', 'monthly']}
                            watch={watch}
                            defaultValue={defaultSettings?.reporting_period_type || 'monthly'}
                        />
                    </div>
                    <div className=" mt-4 flex items-end gap-2">
                        <div className=" w-[330px]">
                            <Global_date_input
                                errors={errors}
                                label={`Generate First VAT Return From*`}
                                name={startdate_fieldname}
                                defaultValue={defaultSettings?.startDate || defaultStartDate || new Date()}
                                label_style={'text-black text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                type={'date'}
                            />
                        </div>

                        <div>
                            {vatReturnsExist ? (
                                <>
                                    <Tippy content="VAT Returns once generated cannot be modified. Delete existing VAT Returns to make changes" theme="danger">
                                        <button type="button">
                                            <IconInfoTriangle className="h-6 w-6 cursor-pointer text-danger" />
                                        </button>
                                    </Tippy>
                                </>
                            ) : null}
                        </div>
                    </div>

                    {selectedPeriodType == 'quarterly' && (
                        <>
                            <div>
                                <div className="my-5">
                                    <label htmlFor="period" className={`font-medium ${errors.period ? 'text-danger' : ''}`}>
                                        VAT stagger groups*
                                    </label>

                                    <div className="my-3">
                                        <div className="flex items-center">
                                            <input
                                                type="radio"
                                                id="option1"
                                                value="3,6,9,12"
                                                {...register('period', { required: true })}
                                                onChange={handlePeriodChange}
                                                className="peer form-radio my-2"
                                            />
                                            <label htmlFor="option1" className="ml-2">
                                                March, June, September, December
                                            </label>
                                        </div>

                                        <div className="flex items-center">
                                            <input
                                                type="radio"
                                                id="option2"
                                                value="4,7,10,1"
                                                {...register('period', { required: true })}
                                                onChange={handlePeriodChange}
                                                className="peer form-radio my-2"
                                            />
                                            <label htmlFor="option2" className="ml-2">
                                                April, July, October, January
                                            </label>
                                        </div>

                                        <div className="flex items-center">
                                            <input
                                                type="radio"
                                                id="option3"
                                                value="5,8,11,2"
                                                {...register('period', { required: true })}
                                                onChange={handlePeriodChange}
                                                className="peer form-radio my-2"
                                            />
                                            <label htmlFor="option3" className="ml-2">
                                                May, August, November, February
                                            </label>
                                        </div>
                                    </div>
                                    {errors.period && <p className="text-sm text-danger">Please select at least one option.</p>}
                                </div>

                                <p>{nearestDate && `First VAT return period: ${moment(selectedDate).format('DD/MM/YYYY')} - ${moment(nearestDate).format('DD/MM/YYYY')}`}</p>
                            </div>
                        </>
                    )}

                    <div className="mb-5 mt-20">
                        <Dynamic_btn type={'Submit'} text={'Save'} loading={mutation.isPending} disabled={mutation.isPending || vatReturnsExist} />
                    </div>
                </div>
            </form>
        </div>
    );
}
