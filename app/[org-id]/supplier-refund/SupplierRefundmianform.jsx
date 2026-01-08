'use client';
import File_upload_input from '@/books-utilities/components/invoices/create_invoice/file_input/File_upload_input';
import { deposit_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import Dropdown from '@/components/dropdown';
import Global_date_input from '@/components/global/Global_date_input';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

export default function SupplierRefundmianform() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const [payment_to_edit, setPayment_to_edit] = useState(null);
    const emp = ['Select'];
    const [selected_file, set_selected_file] = useState([]);
    const report = ['Assign customer'];
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    return (
        <div className="mt-10">
            <div className="mx-auto w-full max-w-[1200px] bg-gray-100 p-6">
                <div className="grid max-w-[700px] grid-cols-1 items-center gap-6  md:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <GlobalDropdown
                            label={'Supplier Name'}
                            label_style={' text-[14px] font-[400]'}
                            name={'Supplier Name'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'Supplier Name'}
                            setValue={setValue}
                            options={emp}
                            defaultValue={emp[0]}
                            searching={true}
                        />
                    </div>

                    <div>
                        <GlobalDropdown
                            label={'Bank account'}
                            name={'deposit_to'}
                            register={register}
                            errors={errors}
                            validation={true}
                            placeholder={'Cash'}
                            setValue={setValue}
                            options={deposit_methods}
                            defaultValue={payment_to_edit?.deposit_to || ''}
                            // searching={true}
                        />
                    </div>
                    <div>
                        <Global_date_input errors={errors} label={`Payment Date`} name={'payment_date'} register={register} validation={true} type={'date'} />
                    </div>
                </div>

                <div className="mt-6 grid max-w-[700px] grid-cols-1 items-center gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <GlobalTextInput
                            label={'Amount:'}
                            name={'reference'}
                            setValue={setValue}
                            //   defaultValue={inv_count}
                            register={register}
                            validation={false}
                            errors={errors}
                            placeholder={'£100'}
                        />
                    </div>{' '}
                    <div>
                        <GlobalTextInput
                            label={'Reference'}
                            name={'reference'}
                            setValue={setValue}
                            //   defaultValue={inv_count}
                            register={register}
                            validation={false}
                            errors={errors}
                            placeholder={'123456789'}
                        />
                    </div>
                    <div>
                        <GlobalTextInput
                            label={'Tags'}
                            name={'reference'}
                            setValue={setValue}
                            //   defaultValue={inv_count}
                            register={register}
                            validation={false}
                            errors={errors}
                            placeholder={'Start typing to add tag'}
                        />
                    </div>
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
