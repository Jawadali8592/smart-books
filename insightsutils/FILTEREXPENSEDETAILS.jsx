'use client';
// import { dropsv, } from '@/signutils/utils/SVG'; // Import your tick SVG here
import React, { useState } from 'react';
import CUSTOMIZEREPORTSCOLOUM from './CUSTOMIZEREPORTSCOLOUM';
import Select from 'react-select';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import { useForm } from 'react-hook-form';

export default function FILTEREXPENSEDETAILS() {
 const {
        register,
        handleSubmit,
        setValue,
        control,
        formState: { errors },
    } = useForm();
    const options3 = ["Date", "Transection Type", "Vendor Name", "Customer"]


    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };


    const customStyles = {
        control: (provided) => ({
            ...provided,
            border: 'none',
            boxShadow: 'none',
            borderRight: 'none'
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isFocused ? '#4361EE' : 'transparent', // Tailwind color "bg-primary"
            color: state.isFocused ? '#FFFFFF' : '#000000', // White text on hover, default text color otherwise
            fontWeight: state.isFocused ? '500' : 'normal', // Medium font weight on hover
            cursor: 'pointer',
        }),
    };



    return (
        <div className="px-5">
            <div className="flex w-full justify-end gap-8 border-y text-[14px] font-medium">




                <div className=" p-3 cursor-pointer border-x  min-w-[200px] ">


                    {/* <Select placeholder="Group By : None" options={options3} styles={customStyles} /> */}
<div>
                                <GlobalDropdown
                                    // label={'Reporting Tags'}
                                    label_style={' text-[14px] font-[400]'}
                                    name={'Reporting Tags'}
                                    register={register}
                                    errors={errors}
                                    validation={false}
                                    placeholder={'Reporting Tags'}
                                    setValue={setValue}
                                    options={options3}
                                    // defaultValue={report[0]}
                                    searching={true}
                                />
                            </div>
                </div>
                <button onClick={toggleModal} className="p-2 dark:text-dark-light">Customize Report Columns</button>

                <CUSTOMIZEREPORTSCOLOUM isModalOpen={isModalOpen} toggleModal={toggleModal} />
            </div>
        </div>
    );
}
