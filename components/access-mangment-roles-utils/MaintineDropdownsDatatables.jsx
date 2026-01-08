'use client';

import axios from 'axios';
import { global_roles_endpoint } from '@/books-utilities/utils/paths/Backend_paths';
import IconEdit from '@/components/icon/icon-edit';
import IconEye from '@/components/icon/icon-eye';
import IconPlus from '@/components/icon/icon-plus';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { useMutation } from '@tanstack/react-query';
import { DataTable } from 'mantine-datatable';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useState } from 'react';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { useSelector } from 'react-redux';

const MaintineDropdownsDatatables = ({ roles, org_id }) => {
    const router = useRouter();
    const pathname = usePathname();
    const [currentRemovedRoleIndex, setCurrentRemovedRoleIndex] = useState(null);
    const currentRole = useSelector((state) => state.rbac.role);
    var isOwner = currentRole === 'owner';
    const deleteRole = async (roleid) => {
        try {
            const fullUrl = `${process.env.IDENTITY_BASE_HOST}${global_roles_endpoint}/${roleid}?org_id=${org_id}`;
            const response = await axios.delete(fullUrl);

            return response.data;
        } catch (error) {
            if (error?.response?.data?.msg) {
                toast.error(error?.response?.data?.msg);
            }
        }
    };
    const mutation = useMutation({
        mutationFn: deleteRole,
        onSuccess: async (data) => {
            var { message, success } = data;

            if (success && message) {
                toast.success(message);
                setCurrentRemovedRoleIndex(null);
                await revalidate();
            }
        },
    });

    const deleteRow = (roleid, index) => {
        const confirm = window.confirm('Are you sure, you want to delete?');

        if (confirm) {
            setCurrentRemovedRoleIndex(index);
            mutation.mutate(roleid);
        }
    };

    function handleRoleBasedRendering() {
        const rolesToRender = roles?.filter((item) => {
            if (isOwner) {
                return true;
            }
            return item?.name === currentRole;
        });

        return rolesToRender;
    }

    return (
        <div className="">
            <div className="invoice-table">
                <div className="datatables pagination-padding">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={handleRoleBasedRendering()}
                        columns={[
                            {
                                accessor: 'id',
                                title: 'ID',
                                sortable: true,
                                render: ({ id }) => (
                                    <div>
                                        <div className="cursor-pointer font-semibold text-primary underline hover:no-underline">{`${id?.split('-')[0]}`}</div>
                                    </div>
                                ),
                            },
                            {
                                accessor: 'name',
                                title: 'Role',
                                sortable: true,
                                render: ({ name }) => (
                                    <div className="flex items-center font-semibold">
                                        <div>{name.charAt(0).toUpperCase() + name.slice(1)}</div>
                                    </div>
                                ),
                            },
                            {
                                accessor: 'is_flagged',
                                sortable: true,
                                render: ({ is_flagged }) => <span className={`badge ${is_flagged ? 'badge-outline-danger' : 'badge-outline-success'}`}>{is_flagged ? 'Deactivated' : 'Active'}</span>,
                            },

                            {
                                accessor: 'created_at',
                                title: 'Created at',
                                sortable: true,
                                render: ({ created_at }) => (
                                    <div className="flex items-center font-semibold">
                                        <div>{new Date(created_at).toLocaleString()}</div>
                                    </div>
                                ),
                            },

                            {
                                accessor: 'org_role',
                                title: 'Organization',
                                sortable: true,
                                titleClassName: 'text-right',
                                render: ({ org_role }) => <div className="text-[14px] font-semibold">{org_role ? 'Yes' : 'No'}</div>,
                            },
                            {
                                accessor: 'action',
                                title: 'Actions',
                                sortable: false,
                                textAlignment: 'center',
                                render: ({ id, name, org_id, org_role }, index) => (
                                    <div className="mx-auto flex w-max items-center gap-4">
                                        <button disabled className="flex cursor-not-allowed hover:text-info">
                                            <IconEdit className="h-4.5 w-4.5" />
                                        </button>
                                        <button className="flex  cursor-pointer hover:text-primary" onClick={() => router.push(`${pathname}/${name}`)}>
                                            <IconEye />
                                        </button>
                                        <button
                                            disabled={!(org_role && org_id === org_id)}
                                            className="relative z-50 flex hover:text-danger disabled:cursor-not-allowed disabled:text-slate-400"
                                            onClick={(e) => deleteRow(id, index)}
                                        >
                                            {mutation.isPending && currentRemovedRoleIndex === index ? (
                                                <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-primary  border-l-transparent align-middle"></span>
                                            ) : (
                                                <IconTrashLines />
                                            )}
                                        </button>
                                    </div>
                                ),
                            },
                        ]}
                        highlightOnHover
                    />
                </div>
            </div>
        </div>
    );
};

export default MaintineDropdownsDatatables;
