'use client';
import PopUp from '@/components/PopUp';
import React, { Suspense, useState } from 'react';
import { Loader } from '@mantine/core';
import dynamic from 'next/dynamic';

const ApplyCreditsToSingleInvoice = dynamic(() => import('./ApplyCreditsToSingleInvoice'), {
    ssr: false,
});

const ApplyCreditsToSingleInvoiceBtn = ({ invoiceInfo }) => {
    let { inv_ID } = invoiceInfo;
    const [modal, setModal] = useState(false);

    return (
        <>
            <span
                className="btn btn-outline-primary ml-2 h-[30px] w-[45px] text-[12px]"
                onClick={() => {
                    setModal(!modal);
                }}
            >
                Apply
            </span>

            <PopUp modal={modal} setModal={setModal} maxWidth={'max-w-5xl'} modalTitle={`Apply credits for ${inv_ID}`}>
                {modal ? (
                    <Suspense
                        fallback={
                            <div className="flex justify-center">
                                <Loader />
                            </div>
                        }
                    >
                        <ApplyCreditsToSingleInvoice
                            InvoiceInfo={invoiceInfo}
                            onComplete={() => {
                                setModal(false);
                            }}
                        />
                    </Suspense>
                ) : null}
            </PopUp>
        </>
    );
};

export default ApplyCreditsToSingleInvoiceBtn;
