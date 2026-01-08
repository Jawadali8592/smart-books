'use client';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { apply_credits_api_path, get_credit_notes_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getCreditsAppliedOnInvoice_rq_key, getCreditsNotesOfCustomers_rq_key, getCreditsOfCustomers_rq_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React, { useEffect, useMemo, useState } from 'react';
import { wheel_loader_svg } from '../../global/SVGS/AllSvgs';
import Resource_not_found from '../../global/msg_components/Resource_not_found';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { toast } from 'sonner';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { useRouter } from 'next/navigation';
import Dynamic_btn from '../../global/Dynamic_btn';

const ApplyCreditsToSingleInvoice = ({ InvoiceInfo, onComplete = () => {} }) => {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { customer_id, id: invoice_id, invoice_balance, base_currency } = InvoiceInfo; // Extract invoice_id from InvoiceInfo

    const [appliedCredits, setAppliedCredits] = useState([]); // Stores applied credit objects
    const [inputValues, setInputValues] = useState({}); // Tracks input values per row

    // const [creditNotes, setCreditNotes] = useState([]);

    const { data, isLoading, isError } = useQuery({
        queryKey: [getCreditsNotesOfCustomers_rq_key, customer_id],
        queryFn: async () => {
            let data = await get_api_template(`${process.env.BACKEND_URL}${get_credit_notes_api_path}`, {
                customer_id: customer_id,
                unused_credits: true,
            });
            return data;
        },
        enabled: !!customer_id, // Only fetch if customerId is available
        staleTime: 5 * 1000, // 5 minutes
        cacheTime: 5 * 1000, // 5 minutes
        retry: 2, // Retry twice on failure
        // refetchOnWindowFocus: false, // Prevent auto-refetch
        refetchOnMount: true,
    });

    // **Ensure useMutation is declared before returning anything**
    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: async (data) => {
            queryClient.invalidateQueries({ queryKey: [getCreditsOfCustomers_rq_key] });
            queryClient.invalidateQueries({ queryKey: [getCreditsAppliedOnInvoice_rq_key] });
            router.refresh();
            await revalidate();
            toast.success(data?.msg);
            if (onComplete) onComplete(); // Ensure onComplete is not undefined
        },
    });

    if (isLoading)
        return (
            <div className="flex justify-center py-5">
                <WheelLoaderIcon className="h-8 w-8" />
            </div>
        );
    if (isError) return <Resource_not_found />;

    let creditNotes = data?.payload?.credit_notes || [];

    // Handle input change
    const handleInputChange = (e, creditnote) => {
        let value = e.target.value;
        let maxAmount = parseFloat(creditnote.remaining_credit_amount);

        // Convert to float and validate
        value = value === '' ? 0 : parseFloat(value);
        if (isNaN(value)) value = 0;
        if (value < 0) value = 0; // Prevent negative values
        if (value > maxAmount) value = maxAmount; // Prevent exceeding remaining credit

        // Update input state
        setInputValues((prev) => ({
            ...prev,
            [creditnote.id]: value,
        }));

        // Update applied credits array
        setAppliedCredits((prev) => {
            const existingIndex = prev.findIndex((item) => item.credit_note_id === creditnote.id);

            if (value > 0) {
                if (existingIndex !== -1) {
                    // Update existing entry
                    const updatedCredits = [...prev];
                    updatedCredits[existingIndex].amount = value;
                    return updatedCredits;
                } else {
                    // Add new credit entry
                    return [...prev, { credit_note_id: creditnote.id, amount: value, invoice_id, customer_id: customer_id, currency: creditnote?.base_currency }];
                }
            } else {
                // Remove entry if input is 0
                return prev.filter((item) => item.credit_note_id !== creditnote.id);
            }
        });
    };

    // Compute total credit applied
    const totalAppliedCredit = Object.values(inputValues).reduce((sum, val) => sum + val, 0);

    const submit = () => {
        if (totalAppliedCredit > invoice_balance) {
            toast.error('Credits applied cannot be greater than invoice balance');
            return;
        }

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${apply_credits_api_path}`,
            payload: { credits: appliedCredits },
        });
    };

    return (
        <>
            <div>
                <p className="text-md px-10 py-5 text-right">
                    Invoice Balance:{' '}
                    <strong className="ml-5">
                        {getCurrencySymbol(base_currency) || ''} {invoice_balance || ''}
                    </strong>
                </p>

                <div className="table-responsive mx-auto mb-5 w-[95%]">
                    <table className="table-hover">
                        <thead>
                            <tr>
                                <th>Credit Note#</th>
                                <th>Credit Note Date</th>
                                <th>Credit Amount</th>
                                <th>Credits Available</th>
                                <th className="text-center">Amount to Credit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {creditNotes?.map((data) => {
                                return (
                                    <tr key={data.id}>
                                        <td>
                                            <div className="whitespace-nowrap">{data?.cn_ID || ''}</div>
                                        </td>
                                        <td>{convert_date(data.creditnote_date) || ''}</td>
                                        <td>
                                            {getCurrencySymbol(data?.base_currency) || ''} {data.total_credit_amount || ''}
                                        </td>
                                        <td>
                                            {getCurrencySymbol(data?.base_currency) || ''} {data.remaining_credit_amount || ''}
                                        </td>
                                        <td className="text-center">
                                            <input
                                                type="number"
                                                className="form-input text-left"
                                                value={inputValues[data.id] || ''}
                                                onChange={(e) => handleInputChange(e, data)}
                                                min="0"
                                                max={parseFloat(data.remaining_credit_amount)}
                                            />
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    <p className="text-md px-5 py-4 text-right">
                        Total Credits Applied:{' '}
                        <strong className="ml-5">
                            {getCurrencySymbol(base_currency) || ''} {totalAppliedCredit.toFixed(2)}
                        </strong>
                    </p>
                    <p className="text-md px-5 py-4 text-right">
                        Invoice Balance Due:{' '}
                        <strong className="ml-5">
                            {getCurrencySymbol(base_currency) || ''} {Number(invoice_balance) - Number(totalAppliedCredit)}
                        </strong>
                    </p>
                </div>
                <div className="flex justify-end px-10 pb-5">
                    <Dynamic_btn
                        loading={mutation.isPending}
                        disabled={mutation.isPending}
                        text={'Apply Credits'}
                        onClick={() => {
                            submit();
                        }}
                    />
                </div>
            </div>
        </>
    );
};

export default ApplyCreditsToSingleInvoice;
