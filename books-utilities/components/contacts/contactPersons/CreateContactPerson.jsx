'use client';
import { email_validation_not_required } from '@/books-utilities/utils/validations/input_vaildations';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import ReactPhoneInput from '@/components/global/ReactPhoneInput';
import React from 'react';
import { useForm } from 'react-hook-form';

const CreateContactPerson = ({ onCreate, closeFn }) => {
    const {
        register,
        handleSubmit,
        watch,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = async (formData) => {
        onCreate(formData);
        if (closeFn) {
            closeFn();
        }
    };
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-2 grid grid-cols-2 gap-2">
                    <GlobalTextInput label={'First name*'} name={'firstname'} register={register} validation={true} errors={errors} placeholder="Enter Firstname" />
                    <GlobalTextInput label={'Last name'} name={'lastname'} register={register} validation={false} errors={errors} placeholder="Enter Lastname" />
                </div>
                <div className="mb-2">
                    <GlobalTextInput label={'Email'} name={'email'} register={register} validation={email_validation_not_required} errors={errors} placeholder="Enter Email" />
                </div>
                <div className="mb-2">
                    <ReactPhoneInput label="Phone" name="phone" register={register} watch={watch} setValue={setValue} errors={errors} placeholder="Enter phone number" />
                </div>

                <div className="mt-3 flex justify-end">
                    <button className="btn btn-primary" type="submit">
                        Create Contact
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateContactPerson;
