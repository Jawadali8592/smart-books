'use client';
import {
    BluePlusIcon,
    ClipBoardIcon,
    CompanySelectDropDownplus,
    DropDownDownArrow,
    PayablesIcon,
    PlusIconforSelectCompnay,
    searchIcon,
    white_plus_svg,
} from '@/books-utilities/components/global/SVGS/AllSvgs';
import React, { useState, useEffect, memo, useRef, useContext, useCallback } from 'react';
import { QueryClient, useQuery } from '@tanstack/react-query';

import OutsideClickHandler from 'react-outside-click-handler';
import { add_new_supplier_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';

import Add_new_customer_btn from '@/books-utilities/components/global/Link/Add_new_customer_btn';
import selected_supplier_hook from '@/books-utilities/context/supplier_states';
import Fetch_customers_dropdowns from '../../customers/advance_dropdowns/Fetch_customers_dropdowns';
import CrossButtonsOfDropdowns from '../../custom_dropdowns/others/CrossButtonsOfDropdowns';
import IconPlus from '@/components/icon/icon-plus';

const Advance_supplier_dropdown = ({
    register,
    name,
    label,
    validation,
    placeholder,
    errors,
    options,
    className,
    defaultValue,
    errormsg,
    searching,
    label_style,
    setValue,
    disabled,
    hide_add_buttons=false,
    maxWidthOfDropDown = 'w-full',
}) => {
    // const { selected_supplier, set_selected_supplier } = selected_supplier_hook();
    const { selected_supplier, set_selected_supplier } = selected_supplier_hook();

    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('');

    // console.log(selected_supplier);

    var divref = useRef(null);
    var optionref = useRef(null);

    useEffect(() => {
        if (defaultValue && !selected_supplier) {
            set_selected_supplier(defaultValue);
        }
        // console.log('state is changed')
    }, [defaultValue, selected_supplier]);

    useEffect(() => {
        if (selected_supplier?.id) {
            setValue(name, selected_supplier?.id);
        }
    }, [selected_supplier]);

    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : 'This field is required'}` }) : {};

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    // const handleOptionClick = (option) => {
    //     // console.log(option)
    //     setSelectedOption(option?.name);
    //     setIsOpen(false);
    //     setValue(name, option?.key || option?.id);
    // };

    function on_select(option) {
        if (option) {
            // setState1(option);
            set_selected_supplier(option);
            setIsOpen(false);
        }
    }

    // console.log(selectedOption)
    // console.log(defaultValue)
    return (
        <>
            <div className="relative flex w-full flex-col rounded-lg dark:bg-black">
                {label && (
                    <label htmlFor={name} className={label_style ? label_style : 'text-[12px] font-semibold text-[#837E86] dark:text-white'}>
                        {label}
                    </label>
                )}
                <div className="relative">
                    <div ref={divref} className="flex items-center justify-between">
                        <div className="w-full rounded-lg border hover:border-primary border-slate-200 dark:border-dark">
                            <button
                                type="button"
                                id={name}
                                disabled={disabled ? disabled : false}
                                className={`${
                                    className
                                        ? className
                                        : 'border-low flex w-full items-center justify-between rounded-[8px] bg-[#FFF] px-[14px] py-[10px] text-start text-[12px] font-[400] text-[#252525] outline-none dark:bg-black dark:text-white'
                                } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                                onClick={toggleDropdown}
                            >
                                <span className="w-full cursor-pointer border-none outline-none">
                                    {selected_supplier?.name ? selected_supplier?.name : <span className="text-light_grey">{placeholder}</span>}
                                </span>

                                <span className="flex items-center">
                                    {selected_supplier?.name && (
                                        <>
                                            <CrossButtonsOfDropdowns
                                                disabled={disabled}
                                                onRemove={() => {
                                                    set_selected_supplier(null);
                                                }}
                                            />
                                        </>
                                    )}

                                    {DropDownDownArrow}
                                </span>
                            </button>
                            {isOpen && (
                                <div className={'absolute  z-10 mt-1  rounded-md border bg-white p-[10px] py-1 shadow-lg dark:bg-black' + ' ' + maxWidthOfDropDown}>
                                    {hide_add_buttons ? null : (
                                        <>
                                            {' '}
                                            <Add_new_customer_btn
                                                btnstyle={'flex mx-auto w-full justify-start p-4 rounded-md items-center dark:border-b-dark border-b'}
                                                text_style={'text-[12px] md:text-[14px] font-helvatica text-primary'}
                                                icon={<IconPlus className="h-5 w-5 text-[14px] text-primary" />}
                                                text={'New Supplier'}
                                                keycode={add_new_supplier_key}
                                            />
                                        </>
                                    )}
                                    <Fetch_customers_dropdowns setIsOpen={setIsOpen} on_select={on_select} contact_type={'supplier'} />
                                </div>
                            )}
                        </div>
                        {/* <Add_new_customer_btn
                            btnstyle={'flex px-3 py-2 mx-2  bg-[#4361EE] rounded-md   items-center'}
                            text_style={'text-[14px] md:text-[16px] font-helvatica text-white'}
                            text={'New'}
                            keycode={add_new_customer_key}
                        /> */}
                    </div>
                </div>
                <input
                    type="text"
                    className="absolute bottom-0 right-0  z-[-100] w-0 cursor-pointer bg-transparent text-transparent outline-none"
                    {...register(name, settings)}
                    // value={selectedOption}
                    defaultValue={selected_supplier?.name ? selected_supplier?.name : ''}
                    // onChange={(e) => setSelectedOption(e.target.value)}
                />
                {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
                {/* {selected_supplier ? <Details_customer_informs /> : null} */}

                {/* {message?.name ? <>hello world</> : <></>} */}
            </div>

            <OutsideClickHandler
                onOutsideClick={(event) => {
                    if (isOpen == true && event.target.id != 'option' && !divref.current.contains(event.target)) {
                        setIsOpen(false);
                    }
                }}
            ></OutsideClickHandler>
        </>
    );
};

export default Advance_supplier_dropdown;
