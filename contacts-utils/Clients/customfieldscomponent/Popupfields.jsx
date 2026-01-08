'use client';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import { useForm } from 'react-hook-form';
import React, { useState } from 'react';

export default function Popupfields({closeModal}) {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm();

    const Languages = ['Text and number', 'Number', 'Date', 'Dropdown list'];

    const [selectedType, setSelectedType] = useState('');
    const handleDropdownChange = (value) => {
        setSelectedType(value); // Update selected value
    };

    const onSubmit = (data) => {
        console.log('Form Data:', data);
    };
    
    return (
        <div>
           <div className='flex justify-between items-center pb-2'>
           <h1 className="  text-[14px] font-bold">Add custom field</h1>
            <div onClick={closeModal} className='cursor-pointer'>
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
  <path d="M5.75977 5.38428L19.2598 18.8843" stroke="black" strokeLinecap="round" strokeLinejoin="round"/>
  <path d="M5.75977 18.8843L19.2598 5.38428" stroke="black" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
            </div>
           </div>

           <div className="h-[1px] w-full bg-[#E0E6ED]"></div>
            <form className="space-y-5">
                <div
                    className="mt-6 flex gap-4
"
                >
                    <div className="w-full max-w-[270px]">
                        <label htmlFor="horizontalEmail" className="mb-0 pb-1.5 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                            Email
                        </label>
                        <input id="horizontalEmail" type="email" placeholder="Enter Email" className="form-input flex-1" />
                    </div>

                    <div className="w-full max-w-[270px] ">
                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                            Password
                        </label>
                        <GlobalDropdown
                            name={'preferred_language'}
                            register={register}
                            errors={errors}
                            validation={false}
                            placeholder={'English'}
                            setValue={setValue}
                            options={Languages}
                            defaultValue={Languages[0]}
                            searching={true}
                            onChange={(e) => handleDropdownChange(e.target.value)} 
                        />
                    </div>
                </div>

                {selectedType === 'Dropdown list' && (
                    <div className="mt-4">
                        <h2 className="text-[14px] font-bold">Dropdown List Items</h2>
                        <div className="space-y-2">
                            <div className="flex items-center gap-4">
                                <input
                                    type="text"
                                    placeholder="Dropdown Item 1"
                                    className="form-input flex-1"
                                    {...register('dropdown_item_1', { required: 'This field is required' })}
                                />
                                <input type="checkbox" {...register('dropdown_item_1_active')} defaultChecked />
                            </div>
                            <div className="flex items-center gap-4">
                                <input
                                    type="text"
                                    placeholder="Dropdown Item 2"
                                    className="form-input flex-1"
                                    {...register('dropdown_item_2')}
                                />
                                <input type="checkbox" {...register('dropdown_item_2_active')} defaultChecked />
                            </div>
                        </div>
                        <button
                            type="button"
                            className="mt-2 text-primary underline"
                            onClick={() => console.log('Add more fields logic here')}
                        >
                            Add more items
                        </button>
                    </div>
                )}


                <label className="w-full">1 Select category</label>
                <div className="flex flex-col sm:flex-row">
                    <div className="flex-1">
                        <div className="mb-2">
                            <label className="mt-1 inline-flex cursor-pointer">
                                <input type="radio" name="segements" className="form-radio" />
                                <span className="text-white-dark">Customer</span>
                            </label>
                        </div>
                        <div className="mb-2">
                            <label className="mt-1 inline-flex cursor-pointer">
                                <input type="radio" name="segements" className="form-radio" />
                                <span className="text-white-dark">Transaction</span>
                            </label>
                        </div>
                        <div className="mb-2">
                            <label className="mt-1 inline-flex cursor-pointer">
                                <input type="radio" name="segements" className="form-radio" />
                                <span className="text-white-dark">Supplier</span>
                            </label>
                        </div>
                    </div>
                </div>
                <div className="h-[1px] w-full bg-[#E0E6ED]"></div>

                <h2 className="text-[14px] font-bold">2 Select forms</h2>

                <div className="grid grid-cols-2  gap-3">
                    <div className=" col-span-1">
                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Primary</span>
                            </label>
                        </div>

                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Invoice</span>
                            </label>
                        </div>

                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Credit Note</span>
                            </label>
                        </div>

                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Refund Receipt</span>
                            </label>
                        </div>

                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Purchase</span>
                            </label>
                        </div>

                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Expense</span>
                            </label>
                        </div>

                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Bill</span>
                            </label>
                        </div>

                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Cheque</span>
                            </label>
                        </div>

                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Supplier credit</span>
                            </label>
                        </div>

                        <div>
                            <label className="mt-3 inline-flex">
                                <input type="checkbox" className="peer form-checkbox" defaultChecked />
                                <span className="text-[14px] font-semibold peer-checked:text-primary">Credit card credit</span>
                            </label>
                        </div>
                    </div>
                    <div className=" col-span-1">
                        <div className="mt-3 flex items-center gap-2">
                            <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                <input type="checkbox" id="email_enable_portal" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" />
                                <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                            </label>
                            <div className="text-[14px] font-semibold">Print on form</div>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                            <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                <input type="checkbox" id="email_enable_portal" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" />
                                <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                            </label>
                            <div className="text-[14px] font-semibold">Print on form</div>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                            <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                <input type="checkbox" id="email_enable_portal" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" />
                                <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                            </label>
                            <div className="text-[14px] font-semibold">Print on form</div>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                            <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                <input type="checkbox" id="email_enable_portal" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" />
                                <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                            </label>
                            <div className="text-[14px] font-semibold">Print on form</div>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                            <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                <input type="checkbox" id="email_enable_portal" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" />
                                <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                            </label>
                            <div className="text-[14px] font-semibold">Print on form</div>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                            <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                <input type="checkbox" id="email_enable_portal" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" />
                                <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                            </label>
                            <div className="text-[14px] font-semibold">Print on form</div>
                        </div>
                    </div>
                </div>

                <div className="h-[1px] w-full bg-[#E0E6ED]"></div>

                <button type="submit" className="btn btn-primary !mt-6">
                    Submit
                </button>
            </form>
        </div>
    );
}
