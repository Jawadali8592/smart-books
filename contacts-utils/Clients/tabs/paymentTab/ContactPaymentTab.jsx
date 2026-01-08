'use client';
import React, { useState } from 'react';
import PayementAndBankDetails from './PayementAndBankDetails';
import ContactEditPopUp from '../../contactedit-utils/ContactEditPopUp';
import useContactModule from '@/store/module-hooks/ContactAccess';

const ContactPaymentTab = ({ customerPayload }) => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    var isEdit = useContactModule('edit_customer');
    return (
        <>
            <div className="h-full">
                {isEdit && (
                    <div onClick={() => setIsPopupOpen(true)} className="btn btn-primary float-right cursor-pointer">
                        Edit
                    </div>
                )}

                <div className="h-[80%]">
                    <PayementAndBankDetails customerPayload={customerPayload} disablemode={true} setIsPopupOpen={setIsPopupOpen} />
                </div>

                {isPopupOpen && (
                    <>
                        <ContactEditPopUp setIsPopupOpen={setIsPopupOpen}>
                            <PayementAndBankDetails customerPayload={customerPayload} disablemode={false} setIsPopupOpen={setIsPopupOpen} />
                        </ContactEditPopUp>
                    </>
                )}

                <div className="mt-[24px] flex items-center justify-between">
                    <button type="button" className="btn btn-outline-primary">
                        Back
                    </button>
                    <button type="submit" className="btn btn-primary">
                        Continue
                    </button>
                </div>
            </div>
        </>
    );
};

export default ContactPaymentTab;
