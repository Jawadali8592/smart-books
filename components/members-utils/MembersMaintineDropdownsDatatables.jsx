'use client';
import { DataTable } from 'mantine-datatable';
import IconEdit from '../icon/icon-edit';
import EditMemberPopup from './EditMemberPopup';
import DeleteMember from './DeleteMember';
import { useEffect, useMemo, useState, useRef } from 'react';
import { useSelector } from 'react-redux';


const MembersMaintineDropdownsDatatables = ({ members, orgId }) => {
    var [modal, setModal] = useState(false);
    var [RoleToEdit, setRoleToEdit] = useState({});

    const initialRenderRef = useRef(true);
    const [stableIsOwner, setStableIsOwner] = useState(false);

    const currentRole = useSelector((state) => state.rbac.role);
    // console.log(currentRole)

    useEffect(() => {
        if (initialRenderRef.current) {
            setStableIsOwner(currentRole === 'owner');
            initialRenderRef.current = false;
            // console.log('Setting initial owner status:', currentRole === 'owner');
        }
    }, [currentRole]);

    useEffect(() => {
        console.log('Current Redux role:', currentRole);
        console.log('Is owner from Redux:', currentRole === 'owner');
        console.log('Stable is owner:', stableIsOwner);
    }, [currentRole, stableIsOwner]);

    const columns = useMemo(() => {
        const baseColumns = [
            {
                accessor: 'user.name',
                title: 'Name',
                sortable: true,
                render: ({ user, id }) => {
                    const initials = user?.name?.slice(0, 2).toUpperCase() || 'NA';

                    const colorPalette = ['#3E5A80', '#F59E0B', '#10B981', '#EF4444', '#6366F1', '#EC4899', '#8B5CF6', '#0EA5E9', '#F43F5E', '#22C55E'];
                    const colorIndex = id?.length ? id.charCodeAt(0) % colorPalette.length : 0;
                    const backgroundColor = colorPalette[colorIndex];

                    return (
                        <div className="flex items-center font-semibold">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold text-white ltr:mr-2 rtl:ml-2" style={{ backgroundColor }}>
                                {initials}
                            </div>
                            <div className="text-[14px] font-medium">{user?.name || 'No Name'}</div>
                        </div>
                    );
                },
            },

            {
                accessor: 'email',
                sortable: true,
                render: ({ user }) => user?.email || 'No Email',
            },
            {
                accessor: 'role',
                title: 'Role',
                sortable: true,
                render: ({ role }) => <div className="text-start text-[14px] font-medium">{role || 'No Role'}</div>,
            },
            {
                accessor: 'updatedAt',
                title: 'Start Date',
                sortable: true,
                titleClassName: 'text-right',
                render: ({ updatedAt }) => {
                    const formattedDate = new Date(updatedAt).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                    });

                    return <div className="text-start font-semibold">{formattedDate}</div>;
                },
            },
            {
                accessor: 'approved',
                sortable: true,
                render: ({ approved }) => <span className={`badge ${approved ? 'badge-outline-success' : 'badge-outline-danger'}`}>{approved ? 'Approved' : 'Invited'}</span>,
            },
            {
                accessor: 'Status',
                sortable: true,
                render: ({ active }) => <span className={`badge ${active ? 'badge-outline-success' : 'badge-outline-danger'}`}>{active ? 'Active' : 'InActive'}</span>,
            },
            // {
            //     accessor: 'Actions',
            //     sortable: true,
            //     render: (row) => (
            //         <div className="mx-auto flex w-max items-center gap-4">
            //             <button
            //                 className="flex hover:text-info"
            //                 onClick={() => {
            //                     setRoleToEdit({
            //                         role: row?.role,
            //                         active: row?.active,
            //                         approved: row?.approved,
            //                         org_id: row?.org_id,
            //                         user_id: row?.user_id,
            //                     });
            //                     setModal(true);
            //                 }}
            //             >
            //                 <IconEdit className="h-4.5 w-4.5" />
            //             </button>
            //         </div>
            //     ),
            // },
        ];

        if (stableIsOwner) {
            return [
                ...baseColumns,
                {
                    accessor: 'Actions',
                    sortable: true,
                    textAlignment: 'center',
                    render: (row) => (
                        <div className="mx-auto flex w-max items-center gap-4">
                            <button
                                className="flex hover:text-info"
                                onClick={() => {
                                    setRoleToEdit(row);
                                    setModal(true);
                                }}
                            >
                                <IconEdit className="h-4.5 w-4.5" />
                            </button>
                            <DeleteMember member={row}/>
                        </div>
                    ),
                },
            ];
        }
        return baseColumns;
    }, [stableIsOwner]);

    return (
        <div>
            {stableIsOwner && <EditMemberPopup modal={modal} setModal={setModal} orgId={orgId} payload={RoleToEdit} setRoleToEdit={setRoleToEdit} />}

            <div className=" ">
                <div className="">
                    <div className="datatables pagination-padding">
                        <DataTable className=" whitespace-nowrap" records={members} columns={columns} highlightOnHover />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MembersMaintineDropdownsDatatables;
