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
import React, { useState, useEffect, memo, useRef, useContext, useCallback, useMemo } from 'react';
import { QueryClient, useQuery } from '@tanstack/react-query';

import OutsideClickHandler from 'react-outside-click-handler';
import { add_new_customer_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import Context from '@/books-utilities/utils/context';
import Fetch_customers_dropdowns from './Fetch_customers_dropdowns';

import Add_new_customer_btn from '@/books-utilities/components/global/Link/Add_new_customer_btn';
import Details_customer_informs from './Details_customer_informs';
import selected_customer_hook from '@/books-utilities/context/customer_states';
import IconPlus from '@/components/icon/icon-plus';
import IconX from '@/components/icon/icon-x';
import CreditLimitOfContact from './CreditLimitOfContact';

const Advance_customer_dropdown = ({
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
    hide_add_buttons,
    hide_details,
    hide_creditLimit_details = true,
    hide_input_when_select,
    checkCreditLimit = undefined,
    maxWidthOfDropDown = 'w-full'
}) => {
    const { state1, setState1 } = useContext(Context);

    const { selected_customer, set_selected_customer } = selected_customer_hook();

    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('');

    var divref = useRef(null);
    var optionref = useRef(null);

    useEffect(() => {
        if (defaultValue && !selected_customer) {
            set_selected_customer(defaultValue);
            // console.log('state is changed')
        }
    }, [defaultValue, selected_customer]);

    useMemo(() => {
        if (selected_customer?.id) {
            setValue(name, selected_customer?.id);
        }
    }, [selected_customer]);

    // console.log(defaultValue)
    // console.log(selected_customer)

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

    function select_customer(option) {
        if (option) {
            // setState1(option);
            set_selected_customer(option);
            setIsOpen(false);
        }
    }

    let hide_input = hide_input_when_select || false;
    let show_input = selected_customer && hide_input == true ? false : true;
    // console.log(hide_input_when_select)

    return (
        <>
            <div className="relative flex w-full flex-col  rounded-lg dark:bg-black">
                {show_input ? (
                    <>
                        {label && (
                            <label htmlFor={name} className={label_style ? label_style : 'text-[14px] font-semibold'}>
                                {label}
                            </label>
                        )}
                        <div className="relative">
                            <div ref={divref} className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-between md:gap-0">
                                <div className="w-full rounded-lg border border-slate-200  dark:border-dark">
                                    <button
                                        type="button"
                                        id={name}
                                        disabled={disabled ? disabled : false}
                                        className={`${
                                            className
                                                ? className
                                                : 'border-low form-input flex w-full items-center justify-between rounded-[8px] px-[14px] py-[10px] text-start text-[12px] font-[400] outline-none'
                                        } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${
                                            errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-white dark:bg-black dark:text-white'
                                        }`}
                                        onClick={toggleDropdown}
                                    >
                                        <span className="w-full cursor-pointer border-none outline-none">{selected_customer?.name ? selected_customer?.name : <span className='text-light_grey'>{placeholder}</span> }</span>

                                        {selected_customer?.name && (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        set_selected_customer(null);
                                                    }}
                                                >
                                                    <IconX className={'h-4 w-4 text-danger'} />
                                                </button>
                                            </>
                                        )}
                                        <span>{DropDownDownArrow}</span>
                                    </button>
                                    {isOpen && (
                                        <div className={'absolute  z-10 mt-1  rounded-md border border-slate-50 bg-white  py-1 shadow-lg dark:border-dark dark:bg-black' + ' ' + maxWidthOfDropDown}>
                                            {hide_add_buttons ? null : (
                                                <>
                                                    <Add_new_customer_btn
                                                        btnstyle={'flex mx-auto w-full justify-start p-4 rounded-md items-center dark:border-b-dark border-b'}
                                                        text_style={'text-[12px] md:text-[14px] font-helvatica text-primary'}
                                                        text={'Add New Customer'}
                                                        icon={<IconPlus className="h-5 w-5 text-[14px] text-primary" />}
                                                        keycode={add_new_customer_key}
                                                    />
                                                </>
                                            )}
                                            <Fetch_customers_dropdowns isOpen={isOpen} setIsOpen={setIsOpen} on_select={select_customer} contact_type={'customer'} />
                                        </div>
                                    )}
                                </div>
                                {hide_add_buttons ? null : (
                                    <>
                                        {/* <Add_new_customer_btn
                                            btnstyle={'flex px-3 py-2 mx-2  bg-[#4361EE] rounded-md   items-center'}
                                            text_style={'text-[14px] md:text-[16px] font-helvatica text-white'}
                                            text={'New'}
                                            keycode={add_new_customer_key}
                                        /> */}
                                        {/* <div>
                                    <span className="mr-3 flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 font-helvatica text-[14px]  md:text-[16px] ">
                                        {PayablesIcon}
                                        Payables
                                    </span>
                                </div>

                                <span className="cursor-pointer ">{ClipBoardIcon}</span> */}
                                    </>
                                )}
                            </div>
                        </div>
                    </>
                ) : (
                    <></>
                )}

                <input
                    type="text"
                    className="absolute bottom-0 right-0  z-[-100] w-0 cursor-pointer bg-transparent text-transparent outline-none"
                    {...register(name, settings)}
                    // value={selectedOption}
                    defaultValue={selected_customer?.name ? selected_customer?.name : ''}
                    // onChange={(e) => setSelectedOption(e.target.value)}
                    readOnly
                />
                {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
                {hide_details ? null : <>{selected_customer ? <Details_customer_informs /> : null}</>}
                {hide_creditLimit_details ? null : <>{selected_customer ? <CreditLimitOfContact /> : null}</>}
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

export default memo(Advance_customer_dropdown);
