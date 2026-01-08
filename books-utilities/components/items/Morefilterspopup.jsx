import React, { useState } from 'react';
import { drpsv, filt, material, savee, svup } from '../global/SVGS/AllSvgs';
import { useForm } from 'react-hook-form';
import GlobalTextInput from '@/components/global/GlobalTextInput';

export default function Morefilterspopup() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const [selectedStar, setSelectedStar] = useState(null);

    const stars = [
        { id: 1, color: 'text-gray-200' },
        { id: 2, color: 'text-[#98B4DF]' },
        { id: 3, color: 'text-[#98505E]' },
        { id: 4, color: 'text-[#147042]' },
        { id: 5, color: 'text-[#DF6335]' },
        { id: 6, color: 'text-[#D54839]' },
    ];

    return (
        <div className="p-4">
            <div className="flex items-center justify-end gap-3">
                <button type="button" className="btn gap-3 shadow-none">
                    {filt}
                    <h2> Filtering products</h2>
                    {svup}
                </button>
                <button>{material}</button>
                <div className="btn btn-primary w-fit gap-2">
                    {
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                            <path
                                d="M15.3267 10.6318H10.3267M10.3267 10.6318H5.32666M10.3267 10.6318V5.63184M10.3267 10.6318V15.6318"
                                stroke="white"
                                stroke-width="0.9375"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    }
                    <h2>Add Product</h2>
                </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-6 ">
                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Tags'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Parameters'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Category'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Manufacturer'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Supplier'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Product name'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-6 ">
                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'ID Number'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'EAN'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'SKU'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'ASIN'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Tax'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>

                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Location'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-6 ">
                <div className="grid grid-cols-5 gap-2">
                    <div className="col-span-3">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'Quantity from'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                    <div className="col-span-2">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'to'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-5 gap-2">
                    <div className="col-span-3">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'Price from'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                    <div className="col-span-2">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'to'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-5 gap-2">
                    <div className="col-span-3">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'Weight from'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                    <div className="col-span-2">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'to'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-5 gap-2">
                    <div className="col-span-3">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'Height from'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                    <div className="col-span-2">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'to'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-5 gap-2">
                    <div className="col-span-3">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'Weight from'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                    <div className="col-span-2">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'to'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-5 gap-2">
                    <div className="col-span-3">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'Length from'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                    <div className="col-span-2">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'to'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-6  lg:grid-cols-3 xl:grid-cols-5">
                <div className="grid grid-cols-5 gap-2">
                    <div className="col-span-3">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'Length from'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                    <div className="col-span-2">
                        <div className="">
                            <GlobalTextInput
                                placeholder={'.'}
                                label={'to'}
                                label_style={' text-[14px] font-[400]'}
                                name={'reg_no'}
                                register={register}
                                validation={false}
                                errors={errors}
                                isFullWidth={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Threshold'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>
                <div>
                    <h2 className="pb-2 text-[14px]">Threshold</h2>
                    <div className="flex h-fit justify-center  gap-4 rounded-[6px] border ">
                        <div className="border-r p-2">Yes</div>
                        <div className="p-2">No</div>
                    </div>
                </div>

                <div className="flex flex-col ">
                    <h2 className="mb-2 text-[14px]">Star</h2>
                    <div className="flex justify-between rounded-md border p-2">
                        {stars.map((star) => (
                            <div
                                key={star.id}
                                className={` flex  cursor-pointer items-center justify-center gap-4 rounded-md ${star.id === selectedStar ? star.color : 'text-gray-200'}`}
                                onClick={() => setSelectedStar(star.id)}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="h-6 w-6">
                                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="">
                    <GlobalTextInput
                        placeholder={'.'}
                        label={'Errors'}
                        label_style={' text-[14px] font-[400]'}
                        name={'reg_no'}
                        register={register}
                        validation={false}
                        errors={errors}
                        isFullWidth={true}
                    />
                </div>
            </div>

<div className='flex items-center gap-4 justify-end mt-6'>
<div className='btn shadow-none w-fit'>
Advance filtering
</div>

<div className='btn shadow-none w-fit gap-2'>
    {savee}
    <h2>Saved filters</h2>
    {drpsv}
</div>

<div className='btn shadow-none w-fit'>
Clear filters
</div>
<div className='btn btn-primary w-fit'>
Set filter
</div>
</div>
        </div>
    );
}
