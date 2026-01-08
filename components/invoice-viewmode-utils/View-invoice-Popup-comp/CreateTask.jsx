'use client';
import Global_date_input from '@/components/global/Global_date_input';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
export default function CreateTask() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const times = [
        '01:00',
        '01:15',
        '01:30',
        '01:45',
        '02:00',
        '02:15',
        '02:30',
        '02:45',
        '03:00',
        '03:15',
        '03:30',
        '03:45',
        '04:00',
        '04:15',
        '04:30',
        '04:45',
        '05:00',
        '05:15',
        '05:30',
        '05:45',
        '06:00',
        '06:15',
        '06:30',
        '06:45',
        '07:00',
        '07:15',
        '07:30',
        '07:45',
        '08:00',
        '08:15',
        '08:30',
        '08:45',
        '09:00',
        '09:15',
        '09:30',
        '09:45',
        '10:00',
        '10:15',
        '10:30',
        '10:45',
        '11:00',
        '11:15',
        '11:30',
        '11:45',
        '12:00',
        '12:15',
        '12:30',
        '12:45',
    ];

    const task = ['Call',"Email","To do"];
    const asigned = ['No owner','Hamza Ashiq ','Mehmood Rajoka','Jawad Ali','Zain'];
    const remind = ['No reminder', 'At task due...', '30 minutes...', '1 hour before', '1 day before'];
    const priority = ['none','Low','Medium','High'];

    const [values, setValues] = useState('jawad ali');
const que=["Create queue"]
    return (
        <div>
            <div className="">
                <textarea id="textArea" rows="3" placeholder="Type your message here..." className=" form-input w-full" />
            </div>

            <div className="mt-2 grid w-full max-w-[800px] md:grid-cols-5 grid-cols-2 items-center gap-4">
                <div className="col-span-2 h-fit">
                    <Global_date_input errors={errors} label={`Activity Date`} label_style={'text-[14px] font-[600]'} name={'Credit date'} register={register} validation={true} type={'date'} />
                </div>
                <div className="col-span-1">
                    <GlobalDropdown
                        label={'Time'}
                        label_style={' text-[14px] font-[600]'}
                        name={'Time'}
                        register={register}
                        errors={errors}
                        validation={false}
                        placeholder={'Time'}
                        setValue={setValue}
                        options={times}
                        defaultValue={times[0]}
                        searching={true}
                    />
                </div>
                <div className="col-span-2">
                    <GlobalDropdown
                        label={'Send Reminder'}
                        label_style={' text-[14px] font-[600]'}
                        name={'Send Reminder'}
                        register={register}
                        errors={errors}
                        validation={false}
                        placeholder={'Send Reminder'}
                        setValue={setValue}
                        options={remind}
                        defaultValue={remind[0]}
                        searching={true}
                    />
                </div>
            </div>

            <label className="mt-4 inline-flex ">
                <input type="checkbox" className="form-checkbox outline-primary " defaultChecked />
                <span className="text-[#888EA8]">Set to repeat</span>
            </label>
            <div className="mt-2 w-full border-b" />

            <div className="mt-4 grid w-full max-w-[800px] md:grid-cols-5 grid-cols-2 items-center gap-4">
                <div className="col-span-1">
                    <GlobalDropdown
                        label={'Task type'}
                        label_style={' text-[14px] font-[600]'}
                        name={'Task type'}
                        register={register}
                        errors={errors}
                        validation={false}
                        placeholder={'To-do'}
                        setValue={setValue}
                        options={task}
                        defaultValue={task[0]}
                        searching={true}
                    />
                </div>
                <div className="col-span-1">
                    <GlobalDropdown
                        label={'Priority'}
                        label_style={' text-[14px] font-[600]'}
                        name={'Priority'}
                        register={register}
                        errors={errors}
                        validation={false}
                        placeholder={'Priority'}
                        setValue={setValue}
                        options={priority}
                        defaultValue={priority[0]}
                        searching={true}
                    />
                </div>
      <div className='col-span-3 grid grid-cols-2 gap-5'>
      <div className="">
                    <GlobalDropdown
                        label={'Queue'}
                        label_style={' text-[14px] font-[600]'}
                        name={'Queue'}
                        register={register}
                        errors={errors}
                        validation={false}
                        placeholder={'Queue'}
                        setValue={setValue}
                        options={que}
                        defaultValue={que[0]}
                        searching={true}
                    />
                </div>

                <div className="">
                    <GlobalDropdown
                        label={'Activity assigned to'}
                        label_style={' text-[14px] font-[600]'}
                        name={'Activity assigned to'}
                        register={register}
                        errors={errors}
                        validation={false}
                        placeholder={'saanwal ansari'}
                        setValue={setValue}
                        options={asigned}
                        defaultValue={asigned[0]}
                        searching={true}
                    />
                </div>
      </div>
            </div>

            <div className="mt-6">
                <ReactQuill theme="snow" value={values} onChange={setValues} />
            </div>

            <div className="btn btn-primary w-fit mt-3">Create</div>
        </div>
    );
}
