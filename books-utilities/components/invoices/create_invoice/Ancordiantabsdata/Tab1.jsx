import { deposit_methods, Due_date, pay_methods } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import { useForm, Controller } from 'react-hook-form';
import React, { useState } from 'react';
import { card, delete_red_svg } from '../../../global/SVGS/AllSvgs';
import Dynamic_btn from '../../../global/Dynamic_btn';
import Rc_payment_dropdowns from '../small_dropdowns/Rc_payment_dropdowns';
import validateNumber_fn from '@/books-utilities/utils/validations/validate_numbers';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import CollectMultiplePayment_Of_Invoice from '@/books-utilities/components/payments/record_payments/record_multiple_payments_of_single_invoice/CollectMultiplePayment_Of_Invoice';
import Shedule_payments_of_invoice from '../Tabs/Shedule_payments_of_invoice';

export default function Tab1({ inv_id, form_obj, rc_payments, setRc_payments, balance }) {
    // const [splitPayments, setSplitPayments] = useState([]);

    // const deleteSplitPayment = (id) => {
    //     setSplitPayments((prev) => prev.filter((payment) => payment.id !== id));
    // };

    return (
        <div className="dark:bg-transparent px-3">
           
                  <div className=" gap-4 rounded-md shadow-cardbox bg-white px-3 p-4 py-4 dark:border-[#191e3a] dark:bg-black">
<h2 className='text-[18px] font-[700]'>Make Collecting payments effortless</h2>

<h2 className='text-[14px] mt-[14px]'>Enter the payment details below and share with your customer to collect this payment.</h2>
           </div>
           
           
            <Tab.Group>
                <div></div>

                <Tab.List className="mt-7 flex flex-wrap gap-6 pb-8 ">
                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <label className={`inline-flex cursor-pointer text-[14px] ${selected ? 'font-bold text-primary' : 'font-[500] text-[#888EA8]'}`}>
                                <input type="radio" name="default_radio" className="form-radio" defaultChecked />
                                <span>Record Payment</span>
                            </label>
                        )}
                    </Tab>
                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <label className={`inline-flex cursor-pointer text-[14px] ${selected ? 'font-bold text-primary' : 'font-[500] text-[#888EA8]'}`}>
                                <input type="radio" name="default_radio" className="form-radio" />
                                <span>Schedule payment</span>
                            </label>
                        )}
                    </Tab>
                </Tab.List>

                <Tab.Panels>
                    <Tab.Panel>
                        <CollectMultiplePayment_Of_Invoice inv_id={inv_id} form_obj={form_obj} rc_payments={rc_payments} setRc_payments={setRc_payments} balance={balance} />
                    </Tab.Panel>
                    <Tab.Panel>
                        <Shedule_payments_of_invoice inv_id={inv_id} form_obj={form_obj} />
                    </Tab.Panel>
                </Tab.Panels>
            </Tab.Group>
        </div>
    );
}
