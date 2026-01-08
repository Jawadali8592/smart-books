import React from 'react';
import EditDraftSvg from './svg/EditDraftSvg';
import RecordPaymentSvg from './svg/RecordPaymentSvg';
import PdfSvg from './svg/PdfSvg';
import IconCaretDown from '@/components/icon/icon-caret-down';
import CreatSvg from './svg/CreatSvg';
import ShareSvg from './svg/ShareSvg';
import ActivitySvg from './svg/ActivitySvg';
import DelSvg from './svg/DelSvg';
import ThreeDotsSvg from '../../all/list_invoice_one/svg/ThreeDotsSvg';
import JournalSvg from './svg/JournalSvg';
import Link from 'next/link';
import Delete_invoice from './child_components/Delete_invoice';
import PrintInvoice from './child_components/PrintInvoice';

export default function InvoiceiewHeader({ invoice }) {
    const buttons = [
        {
            text: 'Edit Draft',
            isDown: false,
            svg: <EditDraftSvg />,
        },
        {
            text: 'Send Invoice',
            isDown: true,
        },
        {
            text: 'Record Payment',
            isDown: false,
            svg: <RecordPaymentSvg />,
        },
        {
            text: 'PDF / Print',
            isDown: true,
            svg: <PdfSvg />,
        },
    ];

    const buttons2 = [
        {
            svg: <CreatSvg />,
            text: 'Create New',
        },
        {
            svg: <ShareSvg />,
            text: 'Share',
        },
        {
            text: 'Journal',
            svg: <JournalSvg />,
        },
        {
            svg: <ActivitySvg />,
            text: 'Activity',
        },
        {
            svg: <DelSvg />,
            text: 'Delete',
            isDel: true,
        },
    ];
    return (
        <div className="rounded-md bg-white p-2 shadow-sm dark:bg-dark md:p-4">
            <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-between">
                <div className="flex w-full items-center justify-center gap-2 overflow-x-auto whitespace-nowrap md:justify-start">
                    {/* <Link className="mx-1" href={`${invoice?.id}/edit`}>
                        <button type="button" className={`btn btn-sm btn-primary gap-1.5`}>
                            <EditDraftSvg /> <p>Edit Draft</p>
                        </button>
                    </Link>
                    <Link className="mx-1" href={`${invoice?.id}/payment`}>
                        <button type="button" className={`btn btn-sm btn-primary gap-1.5`}>
                            <RecordPaymentSvg /> <p>Record Payment</p>
                        </button>
                    </Link>
                    <PrintInvoice/> */}


                    {/* {buttons.map((item, i) => (
                        <button key={i} type="button" className={`btn btn-sm gap-1.5 ${i === 0 ? 'btn-primary' : 'btn-outline-primary'}`}>
                            {item?.svg} <p>{item.text}</p> {item?.isDown ? <IconCaretDown /> : ''}
                        </button>
                    ))} */}
                </div>
                <div className="flex w-full items-center justify-center gap-2 overflow-x-auto whitespace-nowrap md:justify-end">
                    {/* {buttons2.map((item, i) => (
                        <button key={i} type="button" className={`btn btn-sm gap-1.5 ${item?.isDel ? 'btn-outline-danger' : 'btn-outline-primary'}`}>
                            {item?.svg} <p>{item.text}</p>
                        </button>
                    ))} */}

                    <Delete_invoice invoice={invoice} />

                    {/* <button>
                        <ThreeDotsSvg />
                    </button> */}
                </div>
            </div>
        </div>
    );
}
