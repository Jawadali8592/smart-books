'use client';
import { number_validation_required_no_decimal_point } from '@/books-utilities/utils/validations/input_vaildations';
import Global_date_input from '@/components/global/Global_date_input';
import Global_number_input from '@/components/global/Global_number_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import IconSettings2 from '@/components/icon/IconSettings2';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import AnimateHeight from 'react-animate-height';
export default function Reccurring_form_data({ form_obj, invoice_to_edit }) {
    // console.log(invoice_to_edit);

    // const {
    //     register,
    //     handleSubmit,
    //     setValue,
    //     watch,
    //     formState: { errors },
    // } = useForm();

    const { register, handleSubmit, watch, setValue, reset, errors } = form_obj;

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const selectedFrequency = watch('frequency'); // Watch the frequency field
    const ends_on = watch('ends'); // Watch the frequency field
    const interval_number = watch('interval_number'); // Watch the frequency field
    const interval_type = watch('interval_type'); // Watch the frequency field

    const ends = ['until further notice', 'after no. of cycles', 'by specific date'];
    const every = ['days', 'Weeks', 'Months', 'Year'];
    const Weeks = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const Frequencies = ['Daily', 'Weekly', '2 Weekly', 'Monthly', 'Yearly', 'Custom'];

    useEffect(() => {
        if (selectedFrequency) {
            let lowerCaseFreq = selectedFrequency.toLowerCase();
            let multiplier = 1;

            // Extract any number from the string
            const numberMatch = selectedFrequency.match(/\d+/);
            if (numberMatch) {
                multiplier = parseInt(numberMatch[0], 10);
            }

            if (lowerCaseFreq.includes('da')) {
                // interval = timeIntervals.day;
                setValue('interval_type', 'days');
                setValue('interval_number', multiplier);
            } else if (lowerCaseFreq.includes('week')) {
                setValue('interval_type', 'week');
                setValue('interval_number', multiplier);
            } else if (lowerCaseFreq.includes('month')) {
                setValue('interval_type', 'month');
                setValue('interval_number', multiplier);
            } else if (lowerCaseFreq.includes('year')) {
                setValue('interval_type', 'year');
                setValue('interval_number', multiplier);
            } else if (lowerCaseFreq.includes('custom')) {
                setValue('interval_number', 1);
            }
        }
        if (ends_on == ends[0]) {
            setValue('cycles', null);
            setValue('end_date', null);
        } else if (ends_on == ends[1]) {
            setValue('end_date', null);
        } else if (ends_on == ends[2]) {
            setValue('cycles', null);
        }
    }, [selectedFrequency, ends_on]);
    const [active1, setActive1] = useState('1');
    const togglePara1 = (value) => {
        setActive1((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    return (
        <div className="p-4 ">
            <div className="rounded-[6px] border border-[#d3d3d3] font-semibold dark:border-[#3b3f5c]">
                <div className=" border-[#d3d3d3] dark:border-[#3b3f5c]">
                    <button type="button" className={`${active1 === '1' ? '' : ''} flex w-full p-4  items-center dark:bg-[#1b2e4b]`} onClick={() => togglePara1('1')}>
                        <div>
                            <h2 className="text-start text-[18px] font-[700] dark:text-dark-light">Make regular invoicing effortless</h2>

                            <p className="mt-3 text-[14px] dark:text-dark-light">Streamline your billing with automated invoicing, recurring payments, and effortless tracking—all in one place.</p>
                        </div>
                        <div className={`${active1 === '1' ? 'rotate-180' : ''} ltr:ml-auto rtl:mr-auto`}>
                            <svg height="25" width="25" fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_8308_2532)">
                                    <path d="M6.03711 15.8425L12.0371 9.84253L18.0371 15.8425" stroke="#0E1726" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_8308_2532">
                                        <rect height="24" width="24" fill="white" transform="matrix(1 0 0 -1 0.0371094 24.8425)" />
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                    </button>
                    <div>
                        <AnimateHeight duration={300} height={active1 === '1' ? 'auto' : 0}>
                            <div className="p-6 ">
                                <div className="h-[1px] w-full  bg-[#E0E6ED]"></div>

                                {/* <div className="table-responsive mb-5">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Amount</th>
                                                <th>Frequency</th>
                                                <th>Starts</th>
                                                <th>Ends</th>
                                                <th className="text-center">Cycles</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td></td>
                                                <td></td>
                                                <td></td>
                                                <td></td>
                                                <td></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div> */}

                                <div className="mb-3 mt-8 flex gap-4 flex-wrap  xl:items-end">
                                    {/* Custom Dropdown */}

                                    {/* </div> */}
                                    <div className="w-[150px]">
                                        <GlobalDropdown
                                            label={'Frequency'}
                                            label_style={' text-[14px] font-[600]'}
                                            name={'frequency'}
                                            register={register}
                                            errors={errors}
                                            setValue={setValue}
                                            validation={true}
                                            placeholder={'weekly'}
                                            defaultValue={invoice_to_edit?.frequency || Frequencies[1]}
                                            options={Frequencies}
                                        />
                                    </div>

                                 {(selectedFrequency === 'Custom' || selectedFrequency?.toLowerCase()?.trim() === 'custom') && (
                                        <>
                                            <div className="flex gap-4">
                                                <div className="w-[120px] px-1 flex items-center gap-2">
                                                    
                                                    <h2>every</h2>
                                                    
                                                    <Global_number_input
                                                        label={''}
                                                        errors={errors}
                                                        name={'interval_number'}
                                                        setValue={setValue}
                                                        register={register}
                                                        validation={true}
                                                        placeholder={'1'}
                                                        defaultValue={invoice_to_edit?.interval_number}
                                                    />
                                                </div>
                                                <div className="w-[150px] px-1">
                                                    <GlobalDropdown
                                                        label={''}
                                                        name={'interval_type'}
                                                        register={register}
                                                        errors={errors}
                                                        setValue={setValue}
                                                        validation={true}
                                                        defaultValue={invoice_to_edit?.interval_type || every[0]}
                                                        options={every}
                                                    />
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* Starts Field */}
                                    <div className="w-[150px] ">
                                        <Global_date_input
                                            errors={errors}
                                            label={`Start Date:`}
                                            name={'start_date'}
                                            setValue={setValue}
                                            label_style={' text-[14px] font-[600]'}
                                            register={register}
                                            defaultValue={invoice_to_edit?.start_date}
                                            validation={true}
                                            type={'date'}
                                        />
                                    </div>

                                    {/* Ends Field */}
                                    <div className="w-[200px]">
                                        <GlobalDropdown
                                            label={'Ends'}
                                            label_style={' text-[14px] font-[600]'}
                                            name={'ends'}
                                            register={register}
                                            errors={errors}
                                            setValue={setValue}
                                            validation={false}
                                            defaultValue={invoice_to_edit?.ends || ends[2]}
                                            placeholder={'After No. Cycles'}
                                            options={ends}
                                        />
                                    </div>
                                    {ends_on == ends[1] ? (
                                        <>
                                            <div className='w-[110px]'>
                                                <Global_number_input
                                                    label={'Cycles'}
                                                    label_style={'text-[14px] font-[600]'}
                                                    errors={errors}
                                                    name={'cycles'}
                                                    setValue={setValue}
                                                    register={register}
                                                    defaultValue={invoice_to_edit?.cycles || null}
                                                    validation={number_validation_required_no_decimal_point}
                                                    placeholder={'1'}
                                                />
                                            </div>
                                        </>
                                    ) : null}
                                    {ends_on == ends[2] ? (
                                        <>
                                            <div>
                                                <Global_date_input
                                                    errors={errors}
                                                    label={`End Date:`}
                                                    name={'end_date'}
                                                    setValue={setValue}
                                                    defaultValue={invoice_to_edit?.end_date || null}
                                                    label_style={' text-[14px] font-[600]'}
                                                    register={register}
                                                    validation={true}
                                                    type={'date'}
                                                />
                                            </div>
                                        </>
                                    ) : null}
                                </div>
                            </div>
                        </AnimateHeight>
                    </div>
                </div>
            </div>
        </div>
    );
}
