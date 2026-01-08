'use client';
import current_company_hook from '@/books-utilities/context/current_company_states';
import React, { useEffect } from 'react';

const AttachPaymentGateways = ({ form_obj, defaultValue }) => {
    const { getValues, setValue } = form_obj;
    const { current_company } = current_company_hook();
    const payment_gateways = getValues('payment_gateways') || [];

    useEffect(() => {
        if (defaultValue) {
            setValue('payment_gateways', defaultValue || []);
        } else {
            setValue('payment_gateways', current_company?.payment_gateways || []);
        }
    }, [current_company, defaultValue]);

    const handleCheckboxChange = (e) => {
        const updatedPaymentGateways = [...payment_gateways];
        if (e.target.checked) {
            updatedPaymentGateways.push(e.target.value);
        } else {
            updatedPaymentGateways.splice(updatedPaymentGateways.indexOf(e.target.value), 1);
        }
        setValue('payment_gateways', updatedPaymentGateways);
    };

    return (
        <div>
            {current_company?.payment_gateways?.length > 0 && (
                <>
                    <div className="my-10">
                        <div className="order-1 flex w-fit flex-wrap items-center gap-3 rounded-[5px] border px-3 py-2 xl:order-2">
                            <span className="flex items-center gap-3 text-[14px] font-[700] dark:text-dark-light">Payment Options</span>
                            <div className="flex items-center gap-3">
                                <img src="/books/images/visaa.webp" className="w-[100px]" alt="payments" />
                            </div>
                        </div>
                        <div className="my-5">
                            <label className="my-2 inline-flex">
                                <input type="checkbox" onChange={handleCheckboxChange} name="payment_gateways" value={'adfin'} className="form-checkbox" checked={payment_gateways.includes('adfin')} />
                                <span>Adfin</span>
                            </label>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default AttachPaymentGateways;
