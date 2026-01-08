'use client';
import { cross_red_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import current_company_hook from '@/books-utilities/context/current_company_states';
import mileage_rate_hook from '@/books-utilities/context/mileage_rate';
import validateNumber_fn from '@/books-utilities/utils/validations/validate_numbers';
import Dropdown from '@/components/dropdown';
import React, { useState } from 'react';
// import { useSelector } from 'react-redux';

const Mileage_rate_set_component = () => {
    // const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const [show, setShow] = useState(false);
    const { current_company } = current_company_hook();
    const currency = current_company?.base_currency;
    const { current_mileage_rate, set_current_mileage_rate } = mileage_rate_hook();
    const [newrate, setNewrate] = useState(current_mileage_rate ?? 0);

    function save(params) {
        set_current_mileage_rate(newrate);
        setShow(false);
    }

    return (
        <>
            <div className="relative">
                <div
                    onClick={() => {
                        setShow(!show);
                    }}
                >
                    <i className="text-sm text-light_grey cursor-pointer">
                        Rate per Miles = {currency} {current_mileage_rate} <span className="mx-2 text-info">change</span>
                    </i>
                </div>

                {show ? (
                    <>
                        <div className="absolute right-0 top-[15px] z-10 m-1 w-[200px] rounded-md border dark:border-dark border-slate-300 dark:bg-black bg-white p-2">
                            <div className="flex items-center justify-between px-1 py-2">
                                <p className="text-[16px] font-medium dark:text-dark-light text-light_black">Edit Mileage Rate</p>
                                <button onClick={()=>{setShow(false)}} type="button" className="text-[14px]">
                                    {cross_red_svg}
                                </button>
                            </div>
                            <form className="mx-auto max-w-sm">
                                <div className="mb-4">
                                    <label htmlFor="exchangeRate" className="m-1 block text-sm font-medium dark:text-dark-light text-gray-700">
                                        Mileage Rate (in {currency}):
                                    </label>
                                    <input
                                        type="number"
                                        id="exchangeRate"
                                        value={newrate}
                                        className="form-input"
                                        placeholder="0.014525"
                                        onChange={(e) => {
                                            setNewrate(validateNumber_fn(e.target.value));
                                        }}
                                    />
                                </div>

                                <button type="button" className="btn btn-primary" onClick={save}>
                                    Save
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <></>
                )}
            </div>
        </>
    );
};

export default Mileage_rate_set_component;
