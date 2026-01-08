'use client';
import React from 'react';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import { useForm } from 'react-hook-form';
const shippingVia = ['Royal Mail', 'Node Mailer', 'SMTP'];

const PurchaseorderShippingDetails = ({ form_obj }) => {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const ship = ['Customer', 'Organisation'];
    return (
        <div className="w-full   px-4 py-6 ">
            <div className="grid  grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid-col-2 col-span-1 grid w-full gap-5 md:grid-cols-2">
                    
                <div className="w-full  md:w-[80%]  ">
                        <GlobalDropdown
                            label={'Ship to'}
                            label_style={' text-[14px] font-[400]'}
                            name={'Reporting Tags'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={''}
                            setValue={setValue}
                            options={ship}
                            defaultValue={ship[0]}
                            searching={true}
                        />
                    </div>
                    
                    
                    
                    
                    <div className="w-full  md:w-[80%] ">
                        <GlobalTextInput
                            errors={form_obj.errors}
                            label={`Shipping date`}
                            label_style={'text-black text-[14px] font-[400]'}
                            name={'shipping_date'}
                            // defaultValue={new Date().toISOString().substr(0, 10)}
                            register={form_obj.register}
                            validation={true}
                            type={'date'}
                            placeholder={'dd/mm/yy'}
                            isFullWidth={true}
                        />
                    </div>
                    <div className="w-full   md:w-[80%] ">
                        <GlobalTextInput
                            errors={form_obj.errors}
                            label={`Tracking No`}
                            label_style={'text-black text-[14px] font-[400]'}
                            name={'tracking_no'}
                            //   defaultValue={new Date().toISOString().substr(0, 10)}
                            register={form_obj.register}
                            validation={true}
                            type={'text'}
                            placeholder={'GB47844158414NL'}
                            isFullWidth={true}
                        />
                    </div>
                    <div className="w-full  md:w-[80%]  ">
                        <GlobalTextInput
                            errors={form_obj.errors}
                            label={`Shipping via`}
                            label_style={'text-black text-[14px] font-[400]'}
                            name={'shipping_via'}
                            //   defaultValue={new Date().toISOString().substr(0, 10)}
                            register={form_obj.register}
                            validation={true}
                            type={'text'}
                            placeholder={'Shipping via'}
                            isFullWidth={true}
                        />
                    </div>

              
                </div>

                <div className=" col-span-1 max-w-[300px]">
                    <Global_textarea_input
                        errors={form_obj.errors}
                        label={'Shipping Address'}
                        label_style={'text-black text-[14px] font-[400]'}
                        name={'shipping_address'}
                        rows={'4'}
                        cols={'30'}
                        //   placeholder={
                        //     "If you send statements to customers, this will show up as description for the invoice."
                        //   }
                        register={form_obj.register}
                        validation={false}
                    />
                </div>
            </div>
        </div>
    );
};

export default PurchaseorderShippingDetails;
