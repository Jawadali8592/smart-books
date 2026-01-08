'use client';
import Dropdown from '@/components/dropdown';
import GlobalDropdown from '@/components/global/GlobalDropdown';

import { addplus, bordersvg, del, filter } from './SVG';
import { useForm, useFieldArray } from 'react-hook-form';
import { useSelector } from 'react-redux';
import React, { useState } from 'react';
import Select from 'react-select';

export default function EXPENSEDETAILSACCURALSECTION() {
    const {
        register,
        handleSubmit,
        setValue,
        control,
        formState: { errors },
    } = useForm();

    const customStyles = {
    control: (provided) => ({
        ...provided,
        minWidth: '200px',
        borderRadius: '6px',
        borderColor: '#ccc',
        outline: 'none',
        opacity: '0.6',
        display: 'flex',
        flexWrap: 'nowrap',
        paddingTop: '4px',
        paddingBottom: '4px',
        backgroundColor: 'transparent', // ✅ Make the control transparent
        boxShadow: 'none',              // ✅ Remove box shadow if any
    }),
    option: (provided, { isSelected }) => ({
        ...provided,
        display: 'flex',
        alignItems: 'center',
        backgroundColor: isSelected ? 'rgba(255,255,255,0.1)' : 'transparent', // ✅ Transparent bg
        color: 'inherit',  // Use default text color
        padding: '8px',
        paddingTop: '5px',
        paddingBottom: '5px',
    }),
    multiValueLabel: (provided) => ({
        ...provided,
        color: 'inherit', // Or any specific color you want
        backgroundColor: 'transparent', // ✅ If needed
    }),
    multiValue: (provided) => ({
        ...provided,
        backgroundColor: 'transparent', // ✅ Remove background from chips
    }),
    menu: (provided) => ({
        ...provided,
        backgroundColor: 'transparent', // ✅ Transparent dropdown
        boxShadow: 'none',              // Optional: remove shadow
    }),
};


    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const daterange = [
        'Today',
        'This Week',
        'This Month',
        'months',
        'This Quarter',
        'This Year',
        'Year To Date',
        'Yesterday',
        'Previous Week',
        'Previous Month',
        'Previous Quarter',
        'Previous Year',
        'Custom',
    ];

    const options5 = [
        { value: 'Bill', label: 'Bill' },
        { value: 'Vendor Credits', label: 'Vendor Credits' },
        { value: 'Expense', label: 'Expense' },
    ];

    const Basis = ['Search', 'Accrual', 'Cash'];

    const { fields, append, remove } = useFieldArray({ control, name: 'criteria' });
    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    const onSubmit = (data) => {
        console.log('Submitted Form Data:', data);
        // You can also process or send the data here
    };

    const handleChange = (selected) => {
        setSelectedOptions(selected);
    };
    const [selectedOptions, setSelectedOptions] = useState([]);

    return (
        <div>
            <div className="flex flex-wrap items-center gap-6 p-8">
                <div className="flex gap-1">
                    {filter}
                    <h3>Filters :</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[14px] font-medium xl:flex-nowrap ">
                    <div className="w-full min-w-[200px]  rounded-[6px] border p-2 px-4 py-3 xl:mx-auto  ">
                        <GlobalDropdown
                            className={'mx-auto flex w-full min-w-[180px]  justify-center gap-2 whitespace-nowrap rounded-[6px]'}
                            name={'category'}
                            register={register}
                            validation={false}
                            setValue={setValue}
                            errors={errors}
                            options={daterange}
                            placeholder={'Date range: This Month'}
                        />
                    </div>

                    <div className="min-w-[350px] max-w-[500px] rounded-[6px]  p-2 px-3 py-3 xl:mx-auto  ">
                        <Select
                            options={options5}
                            isMulti
                            closeMenuOnSelect={false}
                            hideSelectedOptions={false}
                            onChange={handleChange}
                            value={selectedOptions}
                            placeholder="Entities Expense:"
                            styles={customStyles}
                            isSearchable={false}
                            components={{
                                Option: ({ innerRef, innerProps, isSelected, data }) => (
                                    <div ref={innerRef} {...innerProps} className="flex dark:bg-black items-center space-x-2 p-2 ">
                                        <input type="checkbox" checked={isSelected} readOnly className="text-blue-600 form-checkbox rounded " />
                                        <span>{data.label}</span>
                                    </div>
                                ),
                            }}
                        />
                    </div>

                    <div>
                        <button onClick={toggleModal} className="flex items-center gap-2 whitespace-nowrap dark:text-dark-light rounded-[6px] border p-2 px-4 ">
                            {addplus}
                            <h3>More filters</h3>
                        </button>

                        {isModalOpen && (
                            <div className="fixed inset-0  z-50 flex items-center justify-center bg-gray-900 bg-opacity-50 p-8 ">
                                <div className="w-full  max-w-[1200px] rounded-md bg-white dark:bg-black p-6 shadow-lg">
                                    <h3 className="mb-4 text-[14px] font-medium text-[#EC563C]">Date Range*</h3>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {fields.map((field, index) => (
                                            <div key={field.id} className="mb-2 flex items-center gap-[14px]">
                                                <span className="bg-[#F7F7F7] dark:bg-black p-2">{index + 1}</span>
                                                <select {...register(`criteria.${index}.field`)} className="w-full max-w-[280px] dark:bg-black rounded-[6px] border p-2">
                                                    <option value="">Select a field</option>
                                                    <option value="date">Date</option>
                                                    <option value="amount">Amount</option>
                                                    {/* Add more options as needed */}
                                                </select>

                                                <select {...register(`criteria.${index}.comparator`)} className="w-full max-w-[280px] dark:bg-black rounded-[6px] border p-2">
                                                    <option value="">Select a comparator</option>
                                                    <option value="equals">Equals</option>
                                                    <option value="greater_than">Greater Than</option>
                                                    <option value="less_than">Less Than</option>
                                                    {/* Add more comparators as needed */}
                                                </select>

                                                <input {...register(`criteria.${index}.value`)} placeholder="Enter value" className="w-full max-w-[280px] rounded-[6px] dark:bg-black border p-2" />

                                                <button type="button" onClick={() => append({ field: '', comparator: '', value: '' })} className="text-blue-500 flex items-center  p-2 ">
                                                    {addplus}
                                                </button>

                                                <button type="button" onClick={() => remove(index)} className="text-red-500">
                                                    {del}
                                                </button>
                                            </div>
                                        ))}

                                        <button type="button" onClick={() => append({ field: '', comparator: '', value: '' })} className="text-blue-500 mt-2 flex items-center p-3">
                                            {addplus} Add More
                                        </button>

                                        <div className="mt-3 h-[1px] w-full bg-[#E0E6ED]"></div>
                                        <div className=" mt-[14px] flex gap-4 p-4 ">
                                            <button type="submit" className="bg-blue-500 rounded-[6px] bg-primary px-3 py-2 text-white ">
                                                Run Report
                                            </button>
                                            <button type="button" onClick={toggleModal} className="rounded-[6px] bg-[#D25747] px-4 py-2 text-white">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="dropdown flex  xl:p-4">
                        <Dropdown
                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                            btnClassName="z-0 "
                            button={
                                <button className="flex gap-2  whitespace-nowrap rounded-[6px] border bg-primary p-2 px-4 text-white">
                                    <h3>Run Report</h3>
                                    {bordersvg}
                                </button>
                            }
                        >
                            <ul className="absolute -right-6 !min-w-[200px]">
                                {/* <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"> */}
                                <div className="py-1 mx-2" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white rounded-[6px] dark:text-dark-light" role="menuitem">
                                        Save as custom report
                                    </a>
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white rounded-[6px] dark:text-dark-light" role="menuitem">
                                        Accrual
                                    </a>
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white rounded-[6px] dark:text-dark-light" role="menuitem">
                                        Cash
                                    </a>
                                </div>
                                {/* </div> */}
                            </ul>
                        </Dropdown>
                    </div>
                </div>
            </div>
        </div>
    );
}
