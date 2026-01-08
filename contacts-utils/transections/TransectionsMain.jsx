import IconCaretDown from '@/components/icon/icon-caret-down';
import React, { Suspense } from 'react';

import dynamic from 'next/dynamic';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';

const InvoicesTable = dynamic(() => import('./InvoicesTable'), {
    ssr: true,
});
const CustomerPaymentTable = dynamic(() => import('./CustomerPaymentTable'), {
    ssr: true,
});
const CreditNotesOfContact = dynamic(() => import('./CreditNotesOfContact'), {
    ssr: true,
});
const ExpensesOfContacts = dynamic(() => import('./ExpensesOfContacts'), {
    ssr: true,
});
export default async function TransectionsMain({ contactId }) {
    return (
        <div>
            <div className="flex items-center gap-2">
                <p className="font-bold text-primary">Go to transactions</p>
                <IconCaretDown className="h-3 w-3" />
            </div>
            <div className="mt-5">
                {contactId && (
                    <>
                        <InvoicesTable contactId={contactId} />
                    </>
                )}
                {contactId && (
                    <>
                        <CustomerPaymentTable contactId={contactId} />
                    </>
                )}
                {contactId && (
                    <>
                        <CreditNotesOfContact contactId={contactId} />
                    </>
                )}
                {contactId && (
                    <>
                        <ExpensesOfContacts contactId={contactId} />
                    </>
                )}
            </div>
        </div>
    );
}
