import { DropDownDownArrow, searchIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import selected_chart_of_account_hook from '@/books-utilities/context/chart_of_accounts_states';
import React, { useEffect, useRef, useState } from 'react';
import Fetch_accounts from './Fetch_accounts';
import Fetch_deposit_accounts from './deposit_accounts_dropdown/Fetch_deposit_accounts';
import CrossButtonsOfDropdowns from '@/books-utilities/components/custom_dropdowns/others/CrossButtonsOfDropdowns';

const Advance_accounts_dropdown = ({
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
    fieldstoselect,
    filter_accounts
}) => {
    const [selected_chart_of_account, set_selected_chart_of_account] = useState(null);

    // console.log(selected_chart_of_account)

    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    // console.log(selected_chart_of_account);

    var searchref = useRef(null);
    var divref = useRef(null);
    var optionref = useRef(null);

    useEffect(() => {
        if (defaultValue) {
       
            set_selected_chart_of_account(defaultValue);
        }
    }, [defaultValue]);

    useEffect(() => {
        if (selected_chart_of_account?.id) {
            if (fieldstoselect) {
                let obj = {};
                obj[fieldstoselect[0]] = selected_chart_of_account[fieldstoselect[0]];
                obj[fieldstoselect[1]] = selected_chart_of_account[fieldstoselect[1]];
                setValue(name, obj);
            } else {
                setValue(name, selected_chart_of_account?.id);
            }
        }
    }, [selected_chart_of_account]);

    const settings = validation ? (typeof validation === 'object' ? validation : { required: `${errormsg ? errormsg : 'This field is required'}` }) : {};

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    const onAccountSelect = (acc) => {
        set_selected_chart_of_account(acc);
    };

     const removeValue = () => {
        set_selected_chart_of_account(null);
        setValue(name, null);
    };

    return (
        <>
            <div className="flex w-full flex-col relative">
                {label && (
                    <label htmlFor={name} className={label_style ? label_style : 'text-[14px] font-[600] ' + ' ' + (validation ? 'text-danger' : '')}>
                        {label}
                    </label>
                )}
                <div className="relative">
                    <div ref={divref} className="flex items-center justify-between">
                        <button
                            type="button"
                            id={name}
                            disabled={disabled ? disabled : false}
                            className={`${
                                className
                                    ? className
                                    : 'form-input mt-[5px] flex w-full cursor-pointer items-center  justify-between rounded-lg px-4 py-2 text-start  text-[14px] font-[400] transition duration-200 dark:border-dark hover:border-primary'
                            } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${
                                errors[name] ? 'bg-danger-light text-danger dark:bg-danger-dark-light' : 'bg-white dark:bg-black dark:text-white'
                            }`}
                            onClick={() => toggleDropdown()}
                        >
                            <span>
                                {selected_chart_of_account ? (
                                    selected_chart_of_account.account_name // Only render the name
                                ) : (
                                    <span className="font-helvetica text-[13px] text-light_grey">{placeholder}</span>
                                )}
                            </span>
                             <span className="flex items-center">
                                {selected_chart_of_account?.account_name && (
                                    <>
                                        <CrossButtonsOfDropdowns
                                            disabled={disabled}
                                            onRemove={() => {
                                                removeValue();
                                            }}
                                        />
                                    </>
                                )}

                                {DropDownDownArrow}
                            </span>
                        </button>
                    </div>
                    {isOpen && (
                        <>
                            <Fetch_deposit_accounts isOpen={isOpen} setIsOpen={setIsOpen} onAccountSelect={onAccountSelect} toggle_id={name} filter_accounts={filter_accounts} />
                        </>
                    )}
                </div>

                {/* Hidden input to submit the selected key */}
                <input
                    type="text"
                    className="absolute bottom-0 right-0  z-[-100] cursor-pointer bg-transparent text-transparent outline-none w-0"
                    {...register(name, settings)}
                    defaultValue={selected_chart_of_account ? selected_chart_of_account.account_name : ''} // Set only the key as value
                    readOnly
                />

                {errors[name] && <span className="text-[12px] text-red-500">{errors[name].message}</span>}
            </div>
        </>
    );
};

export default Advance_accounts_dropdown;
