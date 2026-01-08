'use client';
import { DropDownDownArrow } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { pay_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import SelectCountry from '@/components/global/SelectCountry';
export default function Locationsection1() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const [countryDetail, setcountryDetail] = useState(null);
const customer=["CUS-1","CUS-2","CUS-3"]
    const holiday = ['England and Wales', 'Northern Ireland', 'Scotland'];

    return (
        <div>
            <div className="grid h-full grid-cols-1 gap-8 xl:grid-cols-2">
                <div className="col-span-1 ">
                    <div className="h-fit">
                        <GlobalTextInput
                            label={'Site name'}
                            name={'inv_ID'}
                            setValue={setValue}
                            label_style={' text-[14px] font-[400]'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'1-3 Faraday Close BN133AB'}
                        />
                    </div>

                    <div className="mt-3">
                        <GlobalDropdown
                            label={'Customer'}
                            label_style={' text-[14px] font-[400]'}
                            name={'Payment Method'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'ESG Security Limited'}
                            setValue={setValue}
                            options={customer}
                            defaultValue={customer[0]}
                            searching={true}
                        />
                    </div>

                    <div className="mt-3 h-fit">
                        <GlobalTextInput
                            label={'Site Reference Number 1'}
                            name={'inv_ID'}
                            setValue={setValue}
                            label_style={' text-[14px] font-[400]'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'2043'}
                        />
                    </div>

                    <div className="mt-3 h-fit">
                        <GlobalTextInput
                            label={'Site Reference Number 2'}
                            name={'inv_ID'}
                            setValue={setValue}
                            label_style={' text-[14px] font-[400]'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'Enter reference number'}
                        />
                    </div>
                    <div>
                        <label className="mt-3 inline-flex">
                            <input type="checkbox" className="form-checkbox outline-primary" />
                            <span className="text-[#888EA8]">Can be assigned a Runsheet</span>
                        </label>
                    </div>

                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                        <div className="h-fit">
                            <GlobalTextInput
                                label={'ID'}
                                name={'inv_ID'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'202132'}
                            />
                        </div>

                        <div className="h-fit">
                            <GlobalTextInput
                                label={'Reference ID'}
                                name={'inv_ID'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'Enter Reference ID'}
                            />
                        </div>
                    </div>

                    <div className="mt-3 h-fit">
                        <GlobalTextInput
                            label={'Address'}
                            name={'inv_ID'}
                            setValue={setValue}
                            label_style={' text-[14px] font-[400]'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'1-3 Faraday Close Worthing West Sussex'}
                        />
                    </div>

                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                        <div className="h-fit">
                            <GlobalTextInput
                                label={'City'}
                                name={'inv_ID'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'Enter City'}
                            />
                        </div>

                        <div className="h-fit">
                            <GlobalTextInput
                                label={'State / Province / County'}
                                name={'inv_ID'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'This is a Dropdown'}
                            />
                        </div>
                    </div>

                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                        <div className="h-fit">
                            <GlobalTextInput
                                label={'Zip Postal Code'}
                                name={'inv_ID'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'BN133RB'}
                            />
                        </div>

                        <div className="-mt-3 h-fit">
                            <SelectCountry label={`Country`} icon={DropDownDownArrow} setcountryDetail={setcountryDetail} />
                        </div>
                    </div>

                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                        <div className="h-fit">
                            <GlobalTextInput
                                label={'Latitude'}
                                name={'inv_ID'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'BN133RB'}
                            />
                        </div>

                        <div className="h-fit">
                            <GlobalTextInput
                                label={'Longitude'}
                                name={'inv_ID'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'United Kingdom'}
                            />
                        </div>
                    </div>

                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                        <div className="h-fit">
                            <GlobalDropdown
                                label={'Holiday Calendar'}
                                label_style={' text-[14px] font-[400]'}
                                name={'Payment Method'}
                                register={register}
                                errors={errors}
                                validation={false}
                                placeholder={''}
                                setValue={setValue}
                                options={holiday}
                                defaultValue={holiday[0]}
                                searching={true}
                            />
                        </div>

                        <div className="h-fit"></div>
                    </div>



                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                        <div className="h-fit">
                        <GlobalTextInput
                                label={'Mobile TimeClock Maximum Distance (meters)'}
                                name={'inv_ID'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'United Kingdom'}
                            />
                        </div>

                        <div className="h-fit"></div>
                    </div>







                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                        <div className="h-fit">
                        <GlobalTextInput
                                label={'Welfare Check Interval (hours)'}
                                name={'inv_ID'}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'United Kingdom'}
                            />
                        </div>

                        <div className="h-fit"></div>
                    </div>








                </div>

                <div className="col-span-1 h-full">
                    <iframe
                        className="max-h-[450px] w-full xl:max-h-[850px]"
                        src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d782879.4062324075!2d-1.5738828608789244!3d52.5292054921869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x4870bb8c34110331%3A0x21881b6510b38d6c!2sFirst%20Floor%2C%20RR%20Accountants%2C%20Stratford%20Road%2C%20Birmingham%2C%20UK!3m2!1d52.457507199999995!2d-1.8695066!4m5!1s0x4870bb8c34110331%3A0x21881b6510b38d6c!2sFirst%20Floor%2C%20380%20Stratford%20Rd%2C%20Birmingham%20B11%204AB%2C%20United%20Kingdom!3m2!1d52.457507199999995!2d-1.8695066!5e0!3m2!1sen!2s!4v1736147093566!5m2!1sen!2s"
                        height="850"
                        loading="lazy"
                    ></iframe>

                    <div className="mt-6 flex items-center gap-6">
                        <h2>Enable Signature on TimeClock</h2>
                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                            <input type="checkbox" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" id="custom_switch_checkbox1" />
                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                        </label>
                    </div>
                    <div className="mt-6 flex items-center gap-6">
                        <h2>Enable Manager Sign Off</h2>
                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                            <input type="checkbox" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" id="custom_switch_checkbox1" />
                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}
