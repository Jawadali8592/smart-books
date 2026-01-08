'use client';
import { number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
import Global_number_input from '@/components/global/Global_number_input';
import React, { useEffect, useState } from 'react';
import Mileage_rate_set_component from './Mileage_rate_set_component';
import mileage_rate_hook from '@/books-utilities/context/mileage_rate';
import GlobalDropdown_advance from '@/components/global/GlobalDropdown_advance';
import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';
import GlobalDopdown_ultra from '@/components/global/GlobalDopdown_ultra';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import { engine_capacities, fuel_types } from '@/books-utilities/utils/drop_down_options/dropdown_options';

const Record_mileage_form_component = ({ form_obj, expense_to_edit }) => {
    let { register, handleSubmit, watch, setValue, reset, errors } = form_obj;

    const mileage_amount_field = 'mileage_amount';
    const selected_tax_field = 'selected_tax';
    const mileage_type_field = 'mileage_type';
    const ReclaimVat_field = 'can_reclaim_vat_on_mileage';
    const fueltype_field = 'fuel_type';
    const enginecc_field = 'engine_capacity_range';
    const Mileage_type = watch(mileage_type_field);
    const ReclaimVat = watch(ReclaimVat_field);
    const watchTax = watch(selected_tax_field);
    const watchExpenseAmount = watch(mileage_amount_field);

    const company_taxes = company_taxes_hook();
    // console.log(company_taxes)
    const taxes = company_taxes;

    const { current_mileage_rate, set_current_mileage_rate } = mileage_rate_hook();
    let distance = watch('distance');

    const [startReading, setStartReading] = useState(0);
    const [endReading, setEndReading] = useState(0);

    useEffect(() => {
        if (expense_to_edit) {
            let { mileage_type, start_reading, end_reading, distance, mileage_rate, can_reclaim_vat_on_mileage, fuel_type, engine_capacity_range, expense_lists } = expense_to_edit;
            setValue(mileage_type_field, mileage_type);
            setValue('start_reading', start_reading);
            setValue('end_reading', end_reading);
            setValue('distance', distance);
            setValue(ReclaimVat_field, can_reclaim_vat_on_mileage);
            setValue(fueltype_field, fuel_type);
            setValue(enginecc_field, engine_capacity_range);
            setValue(selected_tax_field, expense_lists[0]?.tax);
            set_current_mileage_rate(mileage_rate);
        }
    }, [expense_to_edit]);
    // const [distance, setDistance] = useState(0);

    // Function to handle changes and calculate the distance
    const handleReadingChange = (e) => {
        const { name, value } = e.target;
        const reading = parseFloat(value) || 0; // Convert to a number or 0 if invalid

        if (name === 'start') {
            setStartReading(reading);
            setValue('start_reading', reading);
            calculateDistance(reading, endReading);
        } else if (name === 'end') {
            setEndReading(reading);
            setValue('end_reading', reading);
            calculateDistance(startReading, reading);
        }
    };

    // Function to calculate the distance
    const calculateDistance = (start, end) => {
        const calculatedDistance = end - start;
        let distance_travel = calculatedDistance > 0 ? calculatedDistance : 0; // Ensure distance is greater than zero
        setValue('distance', distance_travel);
    };

    useEffect(() => {
        if (Mileage_type == 'distance') {
            setValue('start_reading', 0);
            setStartReading(0);
            setValue('end_reading', 0);
            setEndReading(0);
        }
    }, [Mileage_type]);

    useEffect(() => {
        if (ReclaimVat == false) {
            setValue(selected_tax_field, null);
            setValue(fueltype_field, '');
            setValue(enginecc_field, '');
        }
    }, [ReclaimVat]);

    return (
        <>
            <div className="flex justify-between">
                <div className="mx-2  w-full rounded-[6px] bg-white px-5 py-7 shadow-sm dark:bg-black md:w-[49%]">
                    <div className="m-2 flex w-full items-center">
                        <GlobalDropdown
                            label={'Calculate mileage using*'}
                            name={mileage_type_field}
                            register={register}
                            errors={errors}
                            validation={true}
                            placeholder={'Mileage type'}
                            setValue={setValue}
                            options={['distance', 'odometer']}
                            defaultValue={watch(mileage_type_field) || 'distance'}
                        />

                        {Mileage_type == 'odometer' ? (
                            <>
                                <div className="mx-5 flex items-center justify-evenly">
                                    <div className="mx-3 flex flex-col">
                                        <label htmlFor=""> Start point</label>
                                        <input
                                            className="mt-[5px] w-auto cursor-pointer rounded-md border border-slate-200  px-3 py-2  text-[14px]  font-[400] text-[#252525] outline-none transition duration-200 hover:border-slate-400 "
                                            type="number"
                                            name="start"
                                            value={startReading || watch('start_reading')}
                                            onChange={handleReadingChange}
                                            min="0"
                                        />
                                    </div>

                                    <div className="mx-3 flex flex-col">
                                        <label htmlFor=""> End point</label>
                                        <input
                                            className="mt-[5px] w-auto cursor-pointer rounded-md border border-slate-200  px-3 py-2  text-[14px]  font-[400] text-[#252525] outline-none transition duration-200 hover:border-slate-400 "
                                            type="number"
                                            name="end"
                                            value={endReading || watch('end_reading')}
                                            onChange={handleReadingChange}
                                            min="0"
                                        />
                                    </div>
                                </div>
                            </>
                        ) : (
                            <></>
                        )}
                    </div>

                    <div className="flex w-full items-center justify-between p-2">
                        <label htmlFor="">Distance*</label>
                        <div>
                            <Global_number_input
                                name={'distance'}
                                register={register}
                                validation={number_validation_required}
                                errors={errors}
                                placeholder={'0'}
                                step={'0.001'}
                                setValue={setValue}
                                defaultValue={watch('distance') || 0}
                                readOnly={Mileage_type == 'odometer' ? true : false}
                            />
                            <div className="mt-1 flex justify-end">
                                <Mileage_rate_set_component />
                            </div>
                        </div>
                    
                    </div>

                    <div className="flex w-full items-center justify-between p-2">
                        <label htmlFor="">Amount*</label>
                        <div>
                            <Global_number_input
                                name={mileage_amount_field}
                                register={register}
                                setValue={setValue}
                                validation={number_validation_required}
                                errors={errors}
                                defaultValue={distance * current_mileage_rate}
                                placeholder={'0'}
                                step={'0.001'}
                                readOnly={true}
                            />
                        </div>
                    </div>
                    <div className="flex w-full items-center justify-between p-2">
                        {/* <label htmlFor="">Select Tax</label> */}
                        <div className="flex items-center">
                            <label htmlFor="" className="mt-1 text-lg">
                                Reclaim VAT ?
                            </label>
                            <div className="px-2">
                                {/* <label class="switch">
                                    <input type="checkbox" {...register(ReclaimVat_field)} />
                                    <span class="switch_slider"></span>
                                </label> */}

                                <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                    <input
                                        {...register(ReclaimVat_field)}
                                        type="checkbox"
                                        className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                        id="custom_switch_checkbox1"
                                    />
                                    <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {ReclaimVat ? (
                        <>
                            <div className="flex w-full items-center justify-between p-2">
                                <label htmlFor="">Select Tax</label>
                                <div className="w-[200px]">
                                    <GlobalDopdown_ultra
                                        name={selected_tax_field}
                                        register={register}
                                        field_to_show={'name'}
                                        validation={false}
                                        errors={errors}
                                        placeholder={'Select tax'}
                                        setValue={setValue}
                                        options={taxes}
                                        defaultValue={watch(selected_tax_field)}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full items-center justify-between p-2">
                                <label htmlFor="">Fuel type</label>
                                <div className="w-[200px]">
                                    <GlobalDropdown
                                        name={fueltype_field}
                                        register={register}
                                        errors={errors}
                                        validation={true}
                                        placeholder={''}
                                        defaultValue={watch(fueltype_field) || ''}
                                        setValue={setValue}
                                        options={fuel_types}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full items-center justify-between p-2">
                                <label htmlFor="">Engine Capacity</label>
                                <div className="w-[200px]">
                                    <GlobalDropdown
                                        name={enginecc_field}
                                        register={register}
                                        errors={errors}
                                        validation={true}
                                        placeholder={''}
                                        defaultValue={watch(enginecc_field) || ''}
                                        setValue={setValue}
                                        options={engine_capacities}
                                    />
                                </div>
                            </div>
                            <div className="my-5">
                                <hr />
                            </div>
                        </>
                    ) : null}

                    <div className="flex w-full items-center justify-between p-2">
                        <label htmlFor="">VAT Summary</label>

                        <div className="flex w-[135px] items-center  gap-3 overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                            <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">£</span>

                            <input
                                value={(watchExpenseAmount * Number(watchTax?.value || 0)) / 100}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>
                    <div className="flex w-full items-center justify-between p-2">
                        <label htmlFor="">Total Amount</label>

                        {/* <div className="flex w-fit items-center  gap-3 rounded-[5px]  border border-primary bg-[#4361EE]">
                            <span className="block rounded-l-[6px] px-2  py-2 text-[14px]  text-white">£</span>
                            <p className="rounded-r-[6px] bg-white px-5 py-2 font-helvatica text-[13px] text-primary dark:bg-dark dark:text-white ">
                                {(watchExpenseAmount * Number(watchTax?.value || 0)) / 100 + watchExpenseAmount}
                            </p>
                        </div> */}

                        <div className="flex w-[100px] items-center gap-3  rounded-md border border-slate-300 bg-[#4361EE] dark:border-dark md:w-[135px] ">
                            <span className="block rounded-l-md py-2  pl-2 text-[14px] text-white  dark:text-dark-light">£</span>

                            <input
                                value={(watchExpenseAmount * Number(watchTax?.value || 0)) / 100 + watchExpenseAmount}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Record_mileage_form_component;
