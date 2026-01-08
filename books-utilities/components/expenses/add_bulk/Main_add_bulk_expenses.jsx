'use client';
import React, { useState, useEffect } from 'react';
import Bulk_expenses_list from './child_components/Bulk_expenses_list';

import { toast } from 'sonner';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { add_bulk_expense_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { Loader } from '@mantine/core';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { useRouter } from 'next/navigation';
import { expenses_path } from '@/books-utilities/links/ALL_links';
import current_company_hook from '@/books-utilities/context/current_company_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import custom_router_hook from '@/books-utilities/context/custom_router';
import DynamicLinkCover from '../../global/Link_component/DynamicLinkCover';

const Main_add_bulk_expenses = () => {
    const { start_routing } = custom_router_hook();
    const router = useRouter();
    function createEmptyRow() {
        return {
            date: '',
            account_id: null,
            account_name: '',
            paid_through_account_id: null,
            paid_through_account_name: '',
            customer_id: null,
            customer_name: '',
            supplier_id: null,
            supplier_name: null,
            tax_id: null,
            tax_value: 0,
            amount: 0,
        };
    }
    const [rows, setRows] = useState([createEmptyRow()]);
    const [subTotal, setSubTotal] = useState(0);
    const [totalTax, setTotalTax] = useState(0);

    const { main_url } = main_url_hook();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            toast.success(`${data?.payload?.msg}`);
            await revalidate();
            const path = main_url + expenses_path;
            start_routing(path, 'replace');
            router.refresh();
        },
    });

    // console.log(rows);
    const { current_company } = current_company_hook();
    // console.log(current_company);

    async function add_expenses(params) {
        let alter_rows = rows.map((obj) => {
            let obj_to_pass = obj;
            obj_to_pass.currency = current_company?.base_currency;
            const total_tax = (obj.amount * obj.tax_value) / 100;
            const total_amount = obj.amount + total_tax;
            obj_to_pass.total_tax = total_tax;
            obj_to_pass.total_amount = total_amount;
            return obj_to_pass;
        });
        // console.log(alter_rows);
        let data = { list: alter_rows };

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${add_bulk_expense_api_path}`,
            payload: data,
        });
    }

    return (
        <>
            <div className="m-3 flex min-h-screen flex-col justify-between">
                <Bulk_expenses_list rows={rows} setRows={setRows} subTotal={subTotal} setSubTotal={setSubTotal} totalTax={totalTax} setTotalTax={setTotalTax} createEmptyRow={createEmptyRow} />
            </div>
            <div className="sticky bottom-0  bg-light_bg_grey p-2 pb-4 dark:bg-black">
                <div className="w-[95%] mx-auto flex justify-between py-2">
                    
                      <DynamicLinkCover applybaseurl={true} link={``} className={''}>
                    <button type="button" className="btn btn-sm lg:btn-normal btn-danger">
                        Cancel
                    </button>
                      </DynamicLinkCover>

                    {mutation?.isPending ? (
                        <Loader />
                    ) : (
                        <button type="button" onClick={add_expenses} className="btn btn-sm lg:btn-normal btn-primary">
                            Save
                        </button>
                    )}
                </div>
            </div>
        </>
    );
};

export default Main_add_bulk_expenses;
