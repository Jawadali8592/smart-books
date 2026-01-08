'use client';
import Link from 'next/link';
import { useState } from 'react';
import Swal from 'sweetalert2';
import IconPlus from '@/components/icon/icon-plus';
import IconBuilding from '@/components/icon/icon-building';
import IconFoldedPaper from '@/components/icon/icon-folded-paper';
import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';
import { three_dots_svg } from '../global/SVGS/AllSvgs';
import { change_default_company } from '@/books-utilities/utils/paths/Backend_paths';
import axios from 'axios';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { useRouter } from 'next/navigation';

const ManageHome = ({ tenantSmartbookOrgs }) => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    var { push, refresh } = useRouter();

    const [onDropdownSelect, setOnDropdown] = useState({
        currentState: false,
        currentIndex: null,
    });

    const showAlert = async () => {
        Swal.fire({
            icon: 'warning',
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            showCancelButton: true,
            confirmButtonText: 'Delete',
            padding: '2em',
            customClass: {
                popup: 'sweet-alerts',
            },
        }).then((result) => {
            if (result.value) {
                Swal.fire({ title: 'Deleted!', text: 'Your file has been deleted.', icon: 'success', customClass: 'sweet-alerts' });
            }
        });
    };

    const changeDefaultCompany = async ({ userId, orgId }) => {
        try {
            const response = await axios.patch(`${process.env.BACKEND_URL}${change_default_company}`, {
                user_id: userId,
                org_id: orgId,
            });

            return response.data;
        } catch (error) {
            console.log(error);
        }
    };

    const mutation = useMutation({
        mutationFn: changeDefaultCompany,
        onSuccess: async (data) => {
            var { success, message } = data;

            if (success && message) {
                Swal.fire({ title: 'Marked!', text: message, icon: 'success', customClass: 'sweet-alerts' });
                await revalidate();
            }
        },
        onError: (error) => {
            toast.error('Something went wrong!');
        },
    });

    const handleMarkAsDefault = ({ orgId, userId }) => {
        Swal.fire({
            title: 'Are you sure?',
            text: 'Do you want to mark this organization as default?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, mark as default',
            cancelButtonText: 'No, cancel',
            customClass: {
                popup: 'sweet-alerts',
            },
        }).then((result) => {
            if (result.isConfirmed) {
                mutation.mutate({
                    userId,
                    orgId,
                });
            }
        });
    };

    const switchOrg = (org) => {
        window.location.assign(`/books/${org?.id}/home`);
        // await revalidate();
        // push(`/${org?.id}/home`);
        // refresh();
    };

    return (
        <div>
            <div className="global-container">
                <div className="mb-8 flex flex-col items-center justify-between gap-9 rounded-lg bg-white px-2 py-9 shadow-sm md:flex-row md:gap-0 md:px-6">
                    <h2 className="text-2xl font-bold">My Organisations</h2>
                    <Link className={'btn flex items-center bg-primary text-white'} href={'/org/create'}>
                        <IconPlus className="mr-2 fill-white" />
                        Add New
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 bg-white px-2 py-9 shadow-sm  md:px-6 lg:grid-cols-2  xl:grid-cols-3">
                    {tenantSmartbookOrgs?.length > 0 &&
                        tenantSmartbookOrgs?.map((items, index) => (
                            <div
                                key={index}
                                className=" relative cursor-pointer overflow-hidden rounded-lg border border-slate-300 px-3 py-6  transition-all duration-500   hover:border-primary md:px-5 md:py-10"
                            >
                                {onDropdownSelect.currentState && onDropdownSelect.currentIndex === index && (
                                    <div onClick={() => setOnDropdown({ ...onDropdownSelect, currentState: false, currentIndex: null })} className="absolute inset-0 z-10 backdrop-blur-sm"></div>
                                )}

                                {items?.is_default && <span className="absolute right-0 top-0 z-0 rounded-md bg-primary px-3 py-1 text-white">Default</span>}
                                <div className="mb-2 flex items-center justify-center">
                                    <IconBuilding />
                                </div>

                                <div className="absolute right-8 top-12 z-20">
                                    <div
                                        className="dropdown"
                                        onClick={() =>
                                            setOnDropdown({
                                                ...onDropdownSelect,
                                                currentState: !onDropdownSelect.currentState,
                                                currentIndex: index,
                                            })
                                        }
                                    >
                                        <Dropdown placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`} btnClassName="p-3" button={<div>{three_dots_svg}</div>}>
                                            <ul className="!min-w-[170px]">
                                                {!items?.is_default && (
                                                    <li onClick={() => handleMarkAsDefault({ orgId: items?.id, userId: items?.user?.id })}>
                                                        <button type="button">Mark as default</button>
                                                    </li>
                                                )}

                                                <li>
                                                    {/* <Link href={`/${items?.id}/home`}>Switch Organization</Link> */}
                                                    <button
                                                        onClick={() => {
                                                            switchOrg(items);
                                                        }}
                                                    >
                                                        Switch Organization
                                                    </button>
                                                </li>

                                                {items?.role === 'owner' && (
                                                    <li onClick={() => showAlert()}>
                                                        <button type="button">Delete</button>
                                                    </li>
                                                )}
                                            </ul>
                                        </Dropdown>
                                    </div>
                                </div>
                                <h3 className="mb-5 text-center text-lg font-semibold md:text-2xl">{items.name}</h3>

                                <div className="m-auto  grid max-w-[80%] grid-cols-2 items-center justify-center gap-4">
                                    <div className=" text-md font-bold">BID:</div>
                                    <div className=" text-md">{items?.id?.split('-')[0]}</div>
                                    <div className=" text-md font-bold">Location:</div>
                                    <div className=" text-md">
                                        {items?.city}-{items?.country}
                                    </div>
                                    <div className=" text-md font-bold">Created:</div>
                                    <div className=" text-md">{new Date(items?.createdAt).toDateString()}</div>
                                    <div className=" text-md font-bold">Plan:</div>
                                    <div className=" text-md">{items?.plan || 'Free'}</div>
                                    <div className=" text-md font-bold">You are:</div>
                                    <div className=" text-md">{items?.role || 'User'}</div>
                                </div>
                            </div>
                        ))}

                    <div className=" rounded-lg border  border-slate-300 px-3   py-6 md:px-5 md:py-10">
                        <div className="flex items-center justify-center ">
                            {[1, 1, 1].map((items, index) => (
                                <div key={index}>
                                    <IconFoldedPaper className={`w-full ${index === 1 && 'mb-8'}`} />
                                </div>
                            ))}
                        </div>
                        <div>
                            <Link href={'/org/create'} className={'btn m-auto mb-4 block w-fit bg-primary text-white'}>
                                <IconPlus className="mr-2 fill-white" />
                            </Link>
                            <h2 className="text-center text-xl font-semibold">Create Organisation</h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageHome;
