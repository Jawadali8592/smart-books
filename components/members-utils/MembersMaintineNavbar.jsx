'use client';
import { useEffect, useState } from 'react';
import PopUp from '../PopUp';
import IconSearch from '../icon/icon-search';
import IconCaretDown from '../icon/icon-caret-down';
import { usePathname, useRouter } from 'next/navigation';
import { members } from './MaintineSvgs';
import axios from 'axios';
import current_company_hook from '@/books-utilities/context/current_company_states';
import { toast } from 'sonner';
import { allUsers, org_members_create, roles_books_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { useSelector } from 'react-redux';
import { useMutation } from '@tanstack/react-query';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import WheelLoaderIcon from '../icon/WheelLoaderIcon';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import GlobalDopdown_ultra from '../global/GlobalDopdown_ultra';
import { useForm } from 'react-hook-form';

export default function MembersMaintineNavbar({ orgId }) {
    const {
        register,
        handleSubmit,
        watch,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const router = useRouter();
    const pathname = usePathname();
    const { current_company } = current_company_hook();
    const [modal, setModal] = useState(false);
    const [keyword, setKeyword] = useState('');
    const [all_users, setAll_users] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);
    const currentRole = useSelector((state) => state.rbac.role);
    var isOwner = currentRole === 'owner';

    const [Roles, setRoles] = useState([]);
    const selectedRole = watch('role');

    const getRoles = async () => {
        const result = await get_api_template(`${process.env.BACKEND_URL}${roles_books_api_path}`, {});
        setRoles(result?.payload);
    };

    useEffect(() => {
        getRoles();
        
    }, []);
    useEffect(() => {
        if(!modal){
            reset();
            setSelectedMember(null);
            setKeyword('');
            setAll_users([]);
            setLoading(false);
        }
    }, [modal]);



    const handleOnSearchUsers = (e) => {
        const { value } = e.target;
        setKeyword(value);
    };

    const fetchData = async (keyword) => {
        const all_Users_endpoint = `${process.env.IDENTITY_BASE_HOST}${allUsers}?keyword=${keyword || ''} `; // Make sure `allUsers` is defined
        const response_users = await axios.get(all_Users_endpoint);
        // const response_users = await get_api_template(all_Users_endpoint);
        return response_users?.data?.data;
    };

    const handleOnSubmit = async () => {
        if (keyword) {
            setLoading(true);

            const data = await fetchData(keyword);
            setAll_users(data);
            setLoading(false);
        } else {
            setAll_users([]);
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleOnSubmit();
        }
    };

    const handleMemberClick = (user) => {
        setSelectedMember(user);
    };

    const mutation = useMutation({
        mutationFn: ({ url, payload, method }) => upload_api_template_fn({ url, payload, method }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            toast.success(data?.message);
            setModal(false);
            setSelectedMember(null);
        },
    });

    const sendinvitationhandler = async () => {
        if (!selectedMember) {
            return toast.success('Select a user to invite!');
        }
        if (!selectedRole) {
            return toast.success('Select a role to invite!');
        }
        // setLoading(true);

        const tempdata = {
            org_id: `${orgId}`,
            user: selectedMember,
            role: selectedRole,
        };

        const endpoint = `${process.env.BACKEND_URL}${org_members_create}${current_company?.owner_id}`;

        mutation.mutate({
            url: endpoint,
            payload: tempdata,
        });
    };

    return (
        <div>
            <div className="mt-6 rounded-md bg-white p-3 shadow-sm dark:bg-black md:p-6 lg:p-6">
                <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap lg:justify-between">
                    <div className="flex items-center gap-2 dark:text-dark-light">
                        {members}
                        <h3 className="text-[18px] font-bold">Members</h3>
                    </div>
                    {isOwner && (
                        <div onClick={() => setModal(true)} className="flex items-center gap-2">
                            <div className="btn btn-primary flex cursor-pointer gap-2">
                                <svg height="20" width="21" fill="none" viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15.3267 10H10.3267M10.3267 10H5.32666M10.3267 10V5M10.3267 10V15" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.9375" />
                                </svg>
                                Invite
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <PopUp modal={modal} setModal={setModal} modalTitle="Invite members" maxWidth="max-w-[600px]">
                <div className="h-[570px]">
                    <h3 className="-mt-3 ml-4 text-[14px] text-[#837E86]">Search members</h3>

                    <div className="mx-6">
                        <div className="form-input ml-auto mt-4 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1 text-white-dark">
                                <IconSearch className="h-4.5 w-4.5" />
                                <span>|</span>
                                <IconCaretDown className="h-4 w-4" />
                            </div>
                            <input onChange={(e) => handleOnSearchUsers(e)} onKeyDown={handleKeyDown} type="text" className="w-full bg-transparent outline-none" placeholder="Search users" />
                            <div className="flex items-center gap-1 text-xs">
                                <button onClick={handleOnSubmit} className="rounded-md bg-primary bg-opacity-10 p-1.5">
                                    Search
                                </button>
                            </div>
                        </div>

                        <div className="mt-4 h-[360px] overflow-y-auto rounded-[6px] border shadow-sm">
                            <div className="my-4 space-y-2 ">
                                {loading ? (
                                    <>
                                        <div className="flex items-center justify-center">
                                            <WheelLoaderIcon />
                                        </div>
                                    </>
                                ) : null}
                                {all_users?.length > 0 ? (
                                    all_users.map((user) => {
                                        const firstLetter = user.firstname?.charAt(0).toUpperCase() || '';
                                        const lastLetter = user.lastname?.charAt(0).toUpperCase() || '';
                                        const userName = user.firstname && user.lastname ? `${user.firstname} ${user.lastname}` : user.email || 'Not Available';
                                        const email = user.email || 'Not Available';

                                        return (
                                            <div
                                                key={user.id}
                                                className={`ml-4 mr-4 flex cursor-pointer items-center space-x-3 rounded-md border border-white bg-[#F9F9F9] p-4 hover:border hover:border-primary dark:bg-black  ${
                                                    selectedMember && selectedMember.id === user.id ? 'border border-primary' : 'border border-white'
                                                }   `}
                                                onClick={() => handleMemberClick(user)} // Set selected member on click
                                            >
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-[14px] text-white">
                                                    {firstLetter || 'N'}
                                                    {lastLetter || 'A'}
                                                </div>

                                                <div>
                                                    <p className="text-[14px] font-semibold dark:text-dark-light">{userName}</p>
                                                    <p className="text-sm text-gray-500">{email}</p>
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <p className="text-center text-lg text-gray-500">Member Not Available</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {selectedMember && (
                    <div className="mx-10 h-[570px]">
                        <GlobalDopdown_ultra
                            name="role"
                            label="Role"
                            options={Roles}
                            errors={errors}
                            register={register}
                            setValue={setValue}
                            defaultOption={selectedRole || null}
                            field_to_show="name"
                            disabled={false}
                        />

                        <button onClick={sendinvitationhandler} className={`btn ${mutation.isPending ? 'btn-primary' : 'btn-primary'} mx-auto my-9 w-fit`} disabled={mutation.isPending}>
                            {mutation.isPending ? (
                                <div className="flex items-center gap-1">
                                    <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-l-transparent align-middle ltr:mr-4 rtl:ml-4"></span>
                                    <h2>Inviting...</h2>
                                </div>
                            ) : (
                                'Invite'
                            )}
                        </button>
                    </div>
                )}
            </PopUp>
        </div>
    );
}
