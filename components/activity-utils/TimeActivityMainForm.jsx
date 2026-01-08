'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Global_date_input from '../global/Global_date_input';
import GlobalDropdown from '../global/GlobalDropdown';
import GlobalTextInput from '../global/GlobalTextInput';
import Global_textarea_input from '../global/Global_textarea_input';
import File_upload_input from '@/books-utilities/components/invoices/create_invoice/file_input/File_upload_input';
import { Loader } from '@mantine/core';
import Dropdown from '../dropdown';
import { useSelector } from 'react-redux';

export default function TimeActivityMainForm() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const emp = ['Select'];
    const [selected_file, set_selected_file] = useState([]);
    const report = ['Assign customer'];
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    return (
        <div className="mt-10">
            <div className="mx-auto w-full max-w-[1200px] bg-gray-100 p-6">
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    <div>
                        <Global_date_input errors={errors} label={`Payment Date`} name={'payment_date'} register={register} validation={true} type={'date'} />
                    </div>

                    <div>
                        <GlobalDropdown
                            label={'Employee Name:'}
                            label_style={' text-[14px] font-[400]'}
                            name={'Reporting Tags'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'Employee/Contractor'}
                            setValue={setValue}
                            options={emp}
                            defaultValue={emp[0]}
                            searching={true}
                        />
                    </div>
                    <div>
                        <GlobalTextInput
                            label={'Duration:'}
                            name={'reference'}
                            setValue={setValue}
                            //   defaultValue={inv_count}
                            register={register}
                            validation={false}
                            errors={errors}
                            placeholder={'hh:mm'}
                        />
                    </div>
                    <div className=" mt-6 flex items-center gap-3 ">
                        <label className={'mt-1 text-[14px] font-[600] text-[#3f3f3f] dark:text-white'}>Enter start and end time</label>

                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                            <input type="checkbox" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" id="custom_switch_checkbox1" />
                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                        </label>
                    </div>

                    <div>
                        <GlobalDropdown
                            label={'Reporting Tags'}
                            label_style={' text-[14px] font-[400]'}
                            name={'Reporting Tags'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'Reporting Tags'}
                            setValue={setValue}
                            options={report}
                            defaultValue={report[0]}
                            searching={true}
                        />
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    <div>
                        <GlobalDropdown
                            label={'Project/Customer:'}
                            label_style={' text-[14px] font-[400]'}
                            name={'Project/Customer:'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'Customer'}
                            setValue={setValue}
                            options={report}
                            searching={true}
                        />
                    </div>

                    <div>
                        <GlobalDropdown
                            label={'Service'}
                            label_style={' text-[14px] font-[400]'}
                            name={'Service'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'Service'}
                            setValue={setValue}
                            options={report}
                            searching={true}
                        />
                    </div>

                    <div>
                        <GlobalTextInput
                            label={'Rate/Hourly Charge:'}
                            name={'reference'}
                            setValue={setValue}
                            //   defaultValue={inv_count}
                            register={register}
                            validation={false}
                            errors={errors}
                            placeholder={'£100'}
                        />
                    </div>

                    <div className=" mt-6 flex items-center gap-3 ">
                        <label className={'mt-1 text-[14px] font-[600] text-[#3f3f3f] dark:text-white'}>Invoiceable</label>

                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                            <input type="checkbox" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" id="custom_switch_checkbox1" />
                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                        </label>
                    </div>

                    <div></div>
                </div>

                <div className="grid grid-cols-1 items-center  gap-6 lg:grid-cols-2">
                    <div className="mt-6 w-full md:w-[100%]">
                        <Global_textarea_input
                            errors={errors}
                            label={'Notes'}
                            label_style={'text-black text-[14px] font-[400]'}
                            name={'description'}
                            rows={'8'}
                            cols={'30'}
                            placeholder={'Internal Note'}
                            register={register}
                            validation={false}
                        />
                    </div>

                    <div className="mb-5 mt-4 w-full md:mt-8 md:w-[100%]">
                        <File_upload_input set_selected_file={set_selected_file} selected_file={selected_file} />
                    </div>
                </div>
            </div>

            <div className="mt-80 bg-pink dark:bg-dark">
                <div className="mx-auto flex max-w-[90%] flex-wrap items-center justify-center gap-4 p-3 md:flex-nowrap md:justify-between ">
                    <div className="flex items-center gap-3">
                        <button type="button" className="rounded-md border border-[#E7515A] bg-[#E7515A]  px-4 py-2 font-helvatica text-[14px] text-white">
                            Cancel
                        </button>
                    </div>

                    <div className="md:text-md text-sm text-[#4361EE]">Save draft</div>

                    <div>
                        <div className="flex cursor-pointer items-center  gap-4">
                            <div className="flex flex-wrap gap-4 md:flex-nowrap">
                                <div className="inline-flex">
                                    <button type="submit" className="btn btn-primary ltr:rounded-r-none rtl:rounded-l-none">
                                        Approve
                                    </button>
                                    <div className="dropdown">
                                        <Dropdown
                                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                            btnClassName="btn dropdown-toggle btn-primary ltr:rounded-l-none rtl:rounded-r-none border-l-[#4468fd] before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block before:border-t-white-light h-full"
                                            button={<span className="sr-only">Toggle dropdown</span>}
                                        >
                                            <ul className="!min-w-[170px]">
                                                <li>
                                                    <button type="button">Save and new</button>
                                                </li>
                                                <li>
                                                    <button type="button">Save and close</button>
                                                </li>
                                                <li>
                                                    <button type="button">Save and share</button>
                                                </li>
                                            </ul>
                                        </Dropdown>
                                    </div>
                                </div>

                                <div className="inline-flex">
                                    <button type="submit" className="btn btn-primary ltr:rounded-r-none rtl:rounded-l-none">
                                        Submit
                                    </button>
                                    <div className="dropdown">
                                        <Dropdown
                                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                            btnClassName="btn dropdown-toggle btn-primary ltr:rounded-l-none rtl:rounded-r-none border-l-[#4468fd] before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block before:border-t-white-light h-full"
                                            button={<span className="sr-only">Toggle dropdown</span>}
                                        >
                                            <ul className="!min-w-[170px]">
                                                <li>
                                                    <button type="button">Save and new</button>
                                                </li>
                                                <li>
                                                    <button type="button">Save and close</button>
                                                </li>
                                                <li>
                                                    <button type="button">Save and share</button>
                                                </li>
                                            </ul>
                                        </Dropdown>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
