'use client';
import Advance_accounts_dropdown from '@/books-utilities/components/chart_of_accounts/child_components/advance/Advance_accounts_dropdown';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import GlobalTextInput from '../global/GlobalTextInput';
import Global_date_input from '../global/Global_date_input';
import GlobalDropdown from '../global/GlobalDropdown';
import Global_textarea_input from '../global/Global_textarea_input';
import File_upload_input from '@/books-utilities/components/invoices/create_invoice/file_input/File_upload_input';

export default function PayDownMainform() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const [expense_to_edit, setExpense_to_edit] = useState(null);

    const report = ['Assign customer'];

    return (
        <div className="mt-6 p-4">
            <div className="mx-auto mt-12 w-full max-w-[1250px] rounded-[6px] bg-gray-100 p-6">
                <h2 className="text-[14px] font-semibold">Record payments made to your balance</h2>

                <div className="mt-10 grid max-w-[1000px] xl:grid-cols-4 md:grid-cols-2  items-center gap-6">
                    <div className="h-fit">
                        <Advance_accounts_dropdown
                            label={'To Credit Card Account:'}
                            name={'paid_through_account_id'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'Select credit card'}
                            setValue={setValue}
                            label_style={'dark:text-white text-[14px] font-[600]'}
                            options={[]}
                            defaultValue={expense_to_edit?.chart_of_account || ''}
                            searching={true}
                        />
                    </div>
                    <div className="h-fit">
                        <Advance_accounts_dropdown
                            label={'Payee (Optional)'}
                            name={'paid_through_account_id'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'Choose a payee'}
                            setValue={setValue}
                            label_style={'dark:text-white text-[14px] font-[600]'}
                            options={[]}
                            defaultValue={expense_to_edit?.chart_of_account || ''}
                            searching={true}
                        />
                    </div>
                    <div className="h-fit">
                        <Advance_accounts_dropdown
                            label={'From Bank Account:'}
                            name={'paid_through_account_id'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'Select bank account'}
                            setValue={setValue}
                            label_style={'dark:text-white text-[14px] font-[600]'}
                            options={[]}
                            defaultValue={expense_to_edit?.chart_of_account || ''}
                            searching={true}
                        />
                    </div>
                    <div className="h-fit">
                        <GlobalTextInput
                            label={'Amount:'}
                            label_style={' text-[14px] font-[400]'}
                            name={'reg_no'}
                            register={register}
                            validation={false}
                            errors={errors}
                            placeholder={'£0.00'}
                            isFullWidth={true}
                        />
                    </div>
                </div>

                <div className="mt-10 grid max-w-[1000px] xl:grid-cols-4 md:grid-cols-2 items-center gap-6">
                    <div className="col-span-1 h-fit">
                        <Global_date_input errors={errors} label={`Credit date`} label_style={'text-[14px] font-[400]'} name={'Credit date'} register={register} validation={true} type={'date'} />
                    </div>

                    <div className="xl:col-span-2 col-span-1 h-fit">
                        <GlobalTextInput
                            label={'Memo:'}
                            label_style={' text-[14px] font-[400]'}
                            name={'reg_no'}
                            register={register}
                            validation={false}
                            errors={errors}
                            placeholder={''}
                            isFullWidth={true}
                        />
                    </div>

                    <div className="col-span-1">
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

                <div className="mt-10 grid max-w-[1000px] lg:grid-cols-5 items-center gap-6">
                    <div className="col-span-2">
                        <Global_textarea_input
                            errors={errors}
                            label={'Notes'}
                            rows={'4'}
                            cols={'30'}
                            label_style={'text-black text-[14px] font-[400]'}
                            name={'notes'}
                            placeholder={'This will show up on the invoice.'}
                            register={register}
                            validation={false}
                        />
                    </div>

                    <div className="col-span-3">
                        <File_upload_input />
                    </div>
                </div>
            </div>
        </div>
    );
}
