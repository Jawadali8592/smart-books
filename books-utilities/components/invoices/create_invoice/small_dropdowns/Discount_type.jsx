'use client';
import { down_arrow, tableSvg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import React, { useRef, useState } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';
import current_company_hook from '@/books-utilities/context/current_company_states';

export default function Discount_type({ index, func, product, field, form_obj, disabled }) {
    const [open, setOpen] = useState(false);
    // let currency_code = form_obj.watch("currency");
    // let currency_code = form_obj.watch("customer_currency");
    const { current_company } = current_company_hook();

    let symbol = getCurrencySymbol(current_company?.base_currency);

    const divref = useRef(null);

    const togglefn = () => {
        if (!disabled) {
            setOpen(!open);
        }
    };

    return (
        <>
            <div className="relative cursor-pointer ">
                <div
                    ref={divref}
                    onClick={() => {
                        togglefn();
                    }}
                    className=" flex items-center justify-between gap-1 rounded-md border dark:border-black dark:bg-dark bg-light_pink px-1"
                >
                    {/* <i className="text-[13px]">{symbol}</i> */}
                    <i className="text-[10px]">{tableSvg}</i>
                    <i className="text-[10px]">{product[field]}</i>
                </div>
                {open ? (
                    <div className="absolute right-0 top-[90%] z-20 flex flex-col rounded-md bg-light_pink p-1 dark:bg-dark">
                        <i
                            onClick={() => {
                                func(index, '%', field);
                                setOpen(false);
                            }}
                            className="m-1"
                            id="option"
                        >
                            %
                        </i>
                        <i
                            onClick={() => {
                                func(index, symbol ?? '£', field);
                                setOpen(false);
                            }}
                            id="option"
                            className="m-1"
                        >
                            {symbol ?? '£'}
                        </i>
                    </div>
                ) : null}
            </div>

            <OutsideClickHandler
                onOutsideClick={(event) => {
                    if (open == true && !divref.current.contains(event.target) && event.target.id != 'option') {
                        setOpen(false);
                    }
                }}
            ></OutsideClickHandler>
        </>
    );
}
