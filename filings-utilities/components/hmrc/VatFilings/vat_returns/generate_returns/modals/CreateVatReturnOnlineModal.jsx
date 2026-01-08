import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import current_company_hook from '@/books-utilities/context/current_company_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import fphHeaders from '@/books-utilities/utils/helper_functions/IpFunctions/fraudPreventionHeaders/FphHeaders';
import { create_vat_return_api_path, create_vat_return_online_hmrc_api_path, get_org_vat_periods_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_obligations, rq_get_tax_filing_settings_key, rq_get_vat_returns } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { Loader } from '@mantine/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const CreateVatReturnOnlineModal = ({ open, onClose }) => {
    const { current_company } = current_company_hook();
    const router = useRouter();

    const queryClient = useQueryClient();

    const get_obligations = async () => {
        const headers = await fphHeaders();
        let others = { headers };
        const data = await get_api_template(`${get_org_vat_periods_api_path}`, { vat_reg_no: current_company?.vat_registration_number || '' }, others);
        return data;
    }

    const { isPending, isError, error, data } = useQuery({
        queryKey: [rq_get_obligations, open], // Use your query key
        queryFn: async () => {
            const data = await get_obligations();
            return data;
        },
        staleTime: 5 * 1000,
        cacheTime: 5 * 1000,
        retry: 2,
    });

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [rq_get_vat_returns] });
            queryClient.invalidateQueries({ queryKey: [rq_get_tax_filing_settings_key] });
            await revalidate();
            router.refresh();
            toast.success(`Your Vat Return is created hang on...`);
            onClose();
        },
    });

    console.log(error);

    if (isPending) {
        return (
            <>
                <div className="my-20 flex justify-center">
                    <Loader />
                </div>
            </>
        );
    }
    if (isError) {
        return (
            <>
                <div className="m-2 flex items-center rounded bg-danger-light p-3.5 text-danger dark:bg-danger-dark-light">
                    <span className="ltr:pr-2 rtl:pl-2">
                        <strong className="ltr:mr-1 rtl:ml-1">Danger!</strong>Chould'nt Fetch Obligations.
                    </span>
                </div>
            </>
        );
    }

    // const obligations = data?.payload?.obligations || [];
    const obligations = data?.payload?.obligations || [];

    const GenerateReturn = () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_vat_return_online_hmrc_api_path}`,
            payload: { obligations: obligations },
        });
    };

    return (
        <>
            <div className="table-responsive m-5 p-5">
                <h1 className="mb-1 font-semibold"> Current Obligations </h1>
                <table>
                    <thead>
                        <tr>
                            <th>key</th>
                            <th>StartDate</th>
                            <th>EndDate</th>
                            <th>Status</th>
                            <th>DueDate</th>
                        </tr>
                    </thead>
                    <tbody>
                        {obligations?.map((data) => {
                            return (
                                <tr key={data?.periodKey || ''}>
                                    <td>{data?.periodKey || ''}</td>
                                    <td>
                                        <div className="whitespace-nowrap">{convert_date(data?.start) || ''}</div>
                                    </td>
                                    <td>{convert_date(data?.end) || ''}</td>
                                    <td>
                                        <span className={`badge badge-outline-success whitespace-nowrap`}>{data?.status || ''}</span>
                                    </td>
                                    <td className="text-center">{convert_date(data?.due) || ''}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="mx-auto my-10 flex justify-center">
                <Dynamic_btn
                    loading={mutation.isPending}
                    disabled={mutation.isPending}
                    text={'File Online'}
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={() => {
                        GenerateReturn();
                    }}
                />
            </div>
        </>
    );
};

export default CreateVatReturnOnlineModal;
