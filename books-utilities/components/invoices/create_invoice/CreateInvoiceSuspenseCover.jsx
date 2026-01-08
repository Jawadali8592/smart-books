'use client';
import { Loader } from '@mantine/core';
import dynamic from 'next/dynamic';
import React, { Suspense } from 'react';

const Main_form = dynamic(() => import('./Main_form'), {
    ssr: false,
});

const CreateInvoiceSuspenseCover = ({ invoice_to_edit }) => {
    return (
        <>
            <Suspense
                fallback={
                    <>
                        <div className="flex w-screen items-center justify-center">
                            <Loader />
                        </div>
                    </>
                }
            >
                <Main_form invoice_to_edit_SSR={invoice_to_edit || undefined} />
            </Suspense>
        </>
    );
};

export default CreateInvoiceSuspenseCover;
