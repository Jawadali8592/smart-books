'use client';

import {
    number_validation_no_float,
    number_validation_required,
    number_validation_required_no_decimal_point,
    number_validation_required_no_float,
} from '@/books-utilities/utils/validations/input_vaildations';
import Global_number_input from '@/components/global/Global_number_input';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import IconX from '@/components/icon/icon-x';
import PopUp from '@/components/PopUp';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function Prefix_modal({ modal, setModal, fieldname, defaultValue, changedefaultvalue }) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    let prefix = defaultValue ? defaultValue.split('-')[0] : '';
    let number = defaultValue ? defaultValue.split('-')[1] : '';

    const onSubmit = (data) => {
        let val = data.prefix + '-' + data.number;
        changedefaultvalue(fieldname, val);
        setModal(false);
    };

    return (
        <div>
            {/* <div onClick={() => setModal(true)} className="btn btn-primary mt-4 w-fit">
                Pop Up
            </div> */}

            <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[650px]" modalTitle='Configure Number Prefrences'>
                {/* <div className="flex items-center justify-between bg-gray-100 p-4">
                    <h2 className="">Configure Invoice Number Prefrences</h2>
                    <div onClick={() => setModal(false)} className="cursor-pointer">
                        <IconX className="h-6 w-6 text-danger" />
                    </div>
                </div> */}

                <div className="border-t"></div>

                <div className="p-4">
                    <h2>Your invoice numbers are set on auto genrate mode to save your time.</h2>
                    <h2>Are you sure about changing this setting?</h2>
                </div>
                <form>
                    <div className="grid max-w-[400px] grid-cols-4 items-center gap-6 p-4">
                        <div className="col-span-1 h-fit">
                            <GlobalTextInput
                                label={'Prefix'}
                                name={'prefix'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={{
                                    required: 'This field is required',
                                    pattern: {
                                        value: /^[A-Za-z]+$/, // Allows only alphabets (uppercase and lowercase)
                                        message: 'Only alphabets are allowed',
                                    },
                                    validate: (value) => {
                                        if (value.length < 1) {
                                            return 'Must contain at least 1 character';
                                        }
                                        if (value.length > 5) {
                                            return 'Cannot exceed 5 characters';
                                        }
                                        return true;
                                    },
                                }}
                                defaultValue={prefix}
                                errors={errors}
                                placeholder={'prefix-'}
                            />
                        </div>
                        <div className="col-span-1 h-fit">-</div>
                        <div className="col-span-2 h-fit">
                            <Global_number_input
                                label={'Next Number'}
                                name={'number'}
                                setValue={setValue}
                                register={register}
                                defaultValue={number}
                                validation={{
                                    required: 'This field is required',
                                    pattern: {
                                        value: /^\d+$/,
                                        message: 'Only digits are allowed',
                                    },
                                    setValueAs: (value) => parseInt(value, 10), // Ensures it's an integer
                                    validate: (value) => {
                                        if (isNaN(value)) {
                                            return 'Must be a valid number';
                                        }
                                        if (value < 1) {
                                            return 'Must be greater than 0';
                                        }
                                        if (!Number.isInteger(Number(value))) {
                                            return 'No decimal points allowed';
                                        }
                                        if (String(value).length > 10) {
                                            return 'Cannot exceed 12 digits';
                                        }
                                        return true;
                                    },
                                }}
                                errors={errors}
                                placeholder={'00001'}
                            />
                        </div>
                    </div>
                    <div className="border-t"></div>

                    <div className="flex items-center gap-3 p-4">
                        <button onClick={handleSubmit(onSubmit)} className="btn btn-primary cursor-pointer" type="button">
                            Save
                        </button>

                        <div onClick={() => setModal(false)} className="btn btn-outline-danger cursor-pointer">
                            Cancel
                        </div>
                    </div>
                </form>
            </PopUp>
        </div>
    );
}
