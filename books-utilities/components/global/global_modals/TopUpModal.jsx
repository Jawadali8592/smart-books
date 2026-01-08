import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import {
    add_new_customer_key,
    create_chart_of_account_form_modal_key,
    create_refund_form_modal_key,
    create_tax_form_modal_key,
    create_vat_return_form_modal_key,
} from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import IconX from '@/components/icon/icon-x';
import { Dialog, Transition } from '@headlessui/react';
import { useState, Fragment, useContext } from 'react';
import React from 'react';
import Create_chart_of_account_main from '../../chart_of_accounts/create_new/Create_chart_of_account_main';
import Create_vat_return from '@/filings-utilities/components/hmrc/VatFilings/vat_returns/generate_returns/Create_vat_return';
import Context from '@/books-utilities/utils/context';

import GlobalSharedDataState from '@/books-utilities/context/GlobalSharedDataState';
import AddPaymentRefund from '../../payments/refunds/addrefund/AddPaymentRefund';
import AddTax from '../../tax/add/AddTax';

const TopUpModal = ({ key, res }) => {
    const { top_up_modal_key, set_top_up_modal_state } = top_up_modal_hook();
    const { globalSharedData, setGlobalSharedData } = GlobalSharedDataState();
    const { message, setMessage } = useContext(Context);

    if (!top_up_modal_key) {
        return null;
    }
    function checkmodalsize() {
        if (top_up_modal_key.toLowerCase().includes('sm')) {
            return 'max-w-xl';
        }
        return 'max-w-5xl';
    }
    return (
        <>
            <Transition appear show={top_up_modal_key ? true : false} as={Fragment}>
                <Dialog
                    as="div"
                    open={top_up_modal_key ? true : false}
                    onClose={() => {
                        // set_top_up_modal_state(null);
                        // setGlobalSharedData(null);
                    }}
                >
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                        <div className="flex min-h-screen items-start justify-center px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className={`panel my-8 w-full overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark ${checkmodalsize()}`}>
                                    {/* modal content */}
                                    {top_up_modal_key == create_chart_of_account_form_modal_key ? <Create_chart_of_account_main /> : null}
                                    {top_up_modal_key == create_vat_return_form_modal_key ? <Create_vat_return /> : null}
                                    {top_up_modal_key == create_refund_form_modal_key ? <AddPaymentRefund /> : null}
                                    {top_up_modal_key == create_tax_form_modal_key ? <AddTax /> : null}

                                    {/* modal content */}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
};

export default TopUpModal;
