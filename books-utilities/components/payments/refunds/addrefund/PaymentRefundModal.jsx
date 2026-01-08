'use client';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { closesvg } from '@/components/global-chat-utils/Chatsvgs';
import PopUp from '@/components/PopUp';
import { useForm } from 'react-hook-form';
import React, { useState } from 'react';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import Global_date_input from '@/components/global/Global_date_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import { pay_methods } from '../../../../utils/drop_down_options/dropdown_options';
import Global_textarea_input from '@/components/global/Global_textarea_input';
import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import { create_refund_form_modal_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import GlobalSharedDataState from '@/books-utilities/context/GlobalSharedDataState';

export default function PaymentRefundModal({ paymentInfo }) {
    const { top_up_modal_key, set_top_up_modal_state } = top_up_modal_hook();
    const { setGlobalSharedData } = GlobalSharedDataState();
    // console.log(paymentInfo);
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const [modal, setModal] = useState(false);
  

    const addrefund = () => {
        set_top_up_modal_state(create_refund_form_modal_key);
        setGlobalSharedData(paymentInfo);
    };

    return (
        <div>
            <div onClick={() => addrefund()} className="w-fit">
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                    <path
                        d="M7.78809 8.67318H11.8506C12.4307 8.67318 12.9871 8.90365 13.3974 9.31389C13.8076 9.72412 14.0381 10.2805 14.0381 10.8607C14.0381 11.4408 13.8076 11.9972 13.3974 12.4075C12.9871 12.8177 12.4307 13.0482 11.8506 13.0482H10.9131M7.78809 8.67318L9.66309 6.79818M7.78809 8.67318L9.66309 10.5482M17.1631 4.51235V18.6732L14.0381 17.4232L10.9131 18.6732L7.78809 17.4232L4.66309 18.6732V4.51235C4.66309 3.58902 5.33475 2.79818 6.25225 2.69152C9.34908 2.33199 12.4771 2.33199 15.5739 2.69152C16.4906 2.79818 17.1631 3.58902 17.1631 4.51235Z"
                        stroke="#888EA8"
                        stroke-width="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

    
        </div>
    );
}
