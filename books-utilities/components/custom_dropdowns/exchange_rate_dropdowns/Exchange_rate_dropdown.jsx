import { CompanySelectDropDownEdit, cross_red_svg, iconexchange } from '@/books-utilities/components/global/SVGS/AllSvgs';
import current_company_hook from '@/books-utilities/context/current_company_states';
import selected_customer_hook from '@/books-utilities/context/customer_states';
import exchange_rate_hook from '@/books-utilities/context/exchange_rate';
import get_exchange_rate_fn from '@/books-utilities/utils/actions/get_exchange_rate';
import useDisableNumberInputScroll from '@/books-utilities/utils/hooks/disable_number_scroll';
import validateNumber_fn from '@/books-utilities/utils/validations/validate_numbers';
import React, { memo, useState, useRef, useEffect } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';

const Exchange_rate_dropdown = ({ customerCurrency = undefined }) => {
    const [show, setShow] = useState(false);
    const { selected_customer } = selected_customer_hook();
    const { current_company } = current_company_hook();

    const base_currency = current_company?.base_currency || '';
    const customer_currency = customerCurrency || selected_customer?.currency || '';

    const { current_exchange_rate, set_current_exchange_rate } = exchange_rate_hook();
    const [newrate, setNewrate] = useState(current_exchange_rate ?? 0);
    useDisableNumberInputScroll();
    const divref = useRef(null);

    function save(params) {
        set_current_exchange_rate(newrate);
        setShow(false);
    }

    useEffect(() => {
        get_fresh_exchange_rate();
    }, [base_currency, customer_currency]);

    async function get_fresh_exchange_rate() {
        if (base_currency && customer_currency) {
            const current_exchange_rate = await get_exchange_rate_fn(base_currency, customer_currency);
            const rate = current_exchange_rate ? Number(current_exchange_rate.toFixed(3)) : 1;
            set_current_exchange_rate(rate);
            setNewrate(rate);
        }
    }

    return (
        <>
            <div className="relative">
                <div
                    onClick={() => {
                        setShow(!show);
                    }}
                >
                    <i>{CompanySelectDropDownEdit}</i>
                </div>

                {show ? (
                    <>
                        <div ref={divref} className="absolute top-[25px] z-10 w-[180px]  rounded-md bg-white shadow-md dark:border-dark dark:bg-black md:right-0 md:w-[240px]">
                            <div className="flex items-center justify-between bg-[#F8F7F9] p-3 dark:bg-black">
                                <p className="text-[12px] font-medium text-light_black dark:text-white md:text-[16px]">Edit Exchange Rate</p>
                                <button
                                    onClick={() => {
                                        setShow(!show);
                                    }}
                                    type="button"
                                    className="text-[14px]"
                                >
                                    {iconexchange}
                                </button>
                            </div>
                            <form className="mx-auto max-w-sm p-3">
                                <div className="">
                                    <label htmlFor="exchangeRate" className="m-1  block text-sm font-medium text-[#E7515A]">
                                        Exchange Rate (in {base_currency})*:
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

                                    <div className="mt-4 flex items-start gap-[10px]">
                                        <input type="checkbox" className="form-checkbox border-white-light dark:border-white-dark ltr:mr-0 rtl:ml-0" defaultChecked />
                                        <h3>Re-calculate item prices based on this rate</h3>
                                    </div>
                                </div>
                                {/* <div className="mb-4">
                  <input
                    type="checkbox"
                    id="recalculatePrices"
                    className="mr-2"
                  />
                  <label
                    htmlFor="recalculatePrices"
                    className="text-sm font-medium text-gray-700"
                  >
                    Re-calculate item prices based on this rate
                  </label>
                </div> */}
                                <button type="button" className=" btn btn-primary m-1 mt-3" onClick={save}>
                                    Save
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <></>
                )}
            </div>

            <OutsideClickHandler
                onOutsideClick={(event) => {
                    if (
                        show == true &&
                        !divref.current.contains(event.target)
                        // searchref.current != event.target &&
                        // divref2.current != event.target &&
                        // event.target.id != "option" &&
                    ) {
                        setShow(false);
                    }
                }}
            ></OutsideClickHandler>
        </>
    );
};

export default memo(Exchange_rate_dropdown);
