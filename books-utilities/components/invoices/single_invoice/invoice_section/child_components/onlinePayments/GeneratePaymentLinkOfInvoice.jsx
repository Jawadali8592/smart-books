import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import get_current_company from '@/books-utilities/utils/actions/current_company';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { generate_payment_url, update_payment_url } from '@/books-utilities/utils/paths/Backend_paths';
import IconClock from '@/components/icon/icon-clock';
import IconLink from '@/components/icon/icon-link';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState, useTransition } from 'react';
import { toast } from 'sonner';

const GeneratePaymentLinkOfInvoice = ({ invoice }) => {
    const [Loading, setLoading] = useState(false);
    // console.log('Invoice data', invoice);

    const mutation = useMutation({
        mutationFn: ({ url, payload, method }) => upload_api_template_fn({ url, payload, method }),
        onError: (error, variables, context) => {
            // I will fire first
            setLoading(false);
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            setLoading(false);
            console.log('success response in mutation function ', data);

            if (data?.success) {
                toast.success(data?.message);
                await revalidate();
            }
        },
    });

    const handleCreatePaymentLink = async (invoice) => {
        setLoading(true);
        const currentOrg = await get_current_company();

        // console.log(currentOrg)
        const tenantId = currentOrg?.tenantid_from_console || null;
        var customerPayload = {
            id: invoice?.contact?.id,
            user_id: invoice?.user_id,
            tenantId: tenantId,
            firstname: invoice?.contact?.firstname,
            lastname: invoice?.contact?.lastname,
            email: invoice?.contact?.email,
            phone: invoice?.contact?.phone || '',
            shipping_city: invoice?.contact?.shipping_city || '',
            shipping_post_code: invoice?.contact?.shipping_post_code || '',
            country: invoice?.contact?.country || '',
            shipping_address_1: invoice?.contact?.shipping_address_1 || '',
        };
        var invoicePayload = {
            id: invoice?.id,
            inv_ID: invoice?.inv_ID,
            user_id: invoice?.user_id,
            tenantId: tenantId,
            customer_id: invoice?.contact?.id,
            invoice_balance: invoice?.invoice_balance,
            base_currency: invoice?.base_currency,
            due_date: invoice?.due_date,
            createdAt: invoice?.createdAt,
            invoiceItemsBackup: invoice?.invoice_items,
        };

        const fullUrl = `${process.env.BACKEND_URL}${generate_payment_url}`;
        mutation.mutate({
            url: fullUrl,
            payload: { customerPayload, invoicePayload },
        });
    };

    const updatePaymentLink = async (invoice) => {
        const currentOrg = await get_current_company();

        // console.log(currentOrg)
        const tenantId = currentOrg?.tenantid_from_console || null;
        const obj = { tenantId, invoice_id: invoice?.id };

        const fullUrl = `${process.env.BACKEND_URL}${update_payment_url}`;
        mutation.mutate({
            url: fullUrl,
            payload: obj,
            method: 'PUT',
        });
    };

    return (
        <>
            {invoice?.payment_link ? (
                <li className="">
                    <Dynamic_btn
                        onClick={() => updatePaymentLink(invoice)}
                        loading={mutation.isPending}
                        disabled={mutation.isPending}
                        text={'Update Payment Link'}
                        icon={<IconLink className='w-6 h-6'/>}
                        className={'mt-3 flex  cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:bg-primary hover:text-white'}
                    />
                </li>
            ) : (
                <>
                    <li className="">
                        <Dynamic_btn
                            onClick={() => handleCreatePaymentLink(invoice)}
                            loading={mutation.isPending}
                            disabled={mutation.isPending}
                            text={'Generate Payment Link'}
                            icon={<IconLink  className='w-6 h-6'/>}
                            className={'mt-3 flex  cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:bg-primary hover:text-white'}
                        />
                    </li>
                </>
            )}
        </>
    );
};

export default GeneratePaymentLinkOfInvoice;
