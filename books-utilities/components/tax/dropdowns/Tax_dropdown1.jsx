'use client';
import { taxes } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import React, { useRef, useState } from 'react';
import { useEffect } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';

const Tax_dropdown1 = ({ func, product, index = null, currency_symbol, defaultValue, disabled, partOfList }) => {
    // const [all_taxes, setAll_taxes] = useState(() => taxes || []);
    const company_taxes = company_taxes_hook();

    const [tax_specs, setTax_specs] = useState(null);

    const [isopen, setIsopen] = useState(false);
    const divref = useRef(null);
    function set_func(obj) {
        let setobj = {};
        setTax_specs(obj);
        setobj.name = 'sales_tax_value';
        setobj.value = obj.value || 0;
        setobj.sales_tax = obj.id;
        setobj.id = obj.id;
        func(index, undefined, setobj);
    }

    const SelectNoTax = () => {
        let setobj = {
            id: '',
            name: '',
            symbol: '',
            value: 0,
        };
        setTax_specs(setobj);
        func(index, undefined, setobj);
    };

    useEffect(() => {
        if (defaultValue) {
            const tax = company_taxes.find((tax) => tax.id === defaultValue);
            set_func(tax);
        }
        if (defaultValue == '' || defaultValue == null) {
            set_func({ value: 0, id: '' });
        }
    }, [defaultValue]);

    const togglefn = () => {
        if (!disabled) {
            setIsopen(!isopen);
        }
    };

    return (
        <>
            <div className="relative w-full cursor-pointer">
                <div
                    ref={divref}
                    onClick={() => {
                        togglefn();
                    }}
                    className="flex w-full items-center justify-start p-1"
                >
                    {partOfList ? (
                        <>
                            <div className="flex w-fit gap-1  rounded-md border bg-light_pink p-1 dark:border-black dark:bg-dark">
                                <IconCaretDown className="text-light_grey" />
                                <span className="text-[12px]">{tax_specs?.symbol ?? '0%'}</span>
                            </div>
                        </>
                    ) : (
                        <>
                            {tax_specs?.id ? (
                                <>
                                    <p className="text-sm">{tax_specs?.symbol ?? ''}</p>
                                </>
                            ) : (
                                <>
                                    <p className="text-sm text-light_grey">Select tax</p>
                                </>
                            )}
                        </>
                    )}
                </div>
                {/* drop down */}
                {isopen ? (
                    <>
                        <div className="absolute left-0 top-[90%] z-20 m-1 w-[200px] rounded-md border border-slate-200 bg-white p-1 dark:border-dark dark:bg-black">
                            {/* search */}
                            <div className="w-full">
                                {company_taxes?.map((obj) => {
                                    return (
                                        <>
                                            <p
                                                id="option"
                                                onClick={() => {
                                                    set_func(obj);
                                                    setIsopen(false);
                                                }}
                                                className="my-1 rounded-[6px] p-2 text-[12px] hover:bg-primary hover:text-white dark:hover:bg-dark"
                                            >
                                                {obj?.name}
                                            </p>
                                        </>
                                    );
                                })}
                                <p
                                    id="option"
                                    onClick={() => {
                                        SelectNoTax();
                                        setIsopen(false);
                                    }}
                                    className="my-1 flex items-center justify-between rounded-[6px] p-2 text-[12px] hover:bg-primary hover:text-white dark:hover:bg-dark "
                                >
                                    <span className="text-danger">No Vat</span> <IconX className="h-4 w-4 text-danger" />
                                </p>
                            </div>
                        </div>
                    </>
                ) : (
                    <></>
                )}
            </div>

            <OutsideClickHandler
                onOutsideClick={(event) => {
                    if (isopen == true && !divref.current.contains(event.target) && event.target.id != 'option') {
                        setIsopen(false);
                    }
                }}
            ></OutsideClickHandler>
        </>
    );
};

export default Tax_dropdown1;
