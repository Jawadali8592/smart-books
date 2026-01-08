'use client';
import axios from 'axios';
import { toast } from 'sonner';
import { useState } from 'react';
import React, { useEffect } from 'react';
import Dropdown from '@/components/dropdown';
import MailBox from '../console-icons/mail-box';
import KeyIcon from '../console-icons/key-icon';
import GearIcon from '../console-icons/gear-icon';
import EmailConfigModal from './EmailConfigModal';
import EditPenMail from '../console-icons/icon-edit';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { generatePassword } from '@/console-utilities/utils/GeneratePassword';
import { update_mailbox_prefix, update_mailbox_password } from '@/console-utilities/utils/URLS/BackendEndPoints';

const FallBackEmail = ({ IsOpen, setIsOpen, tenantInfo, tenantEmail }) => {
    console.log(tenantEmail);
    const [password, setPassword] = useState('');
    const [lastChanged, setLastChanged] = useState('');
    const [isloading, setisLoading] = useState(false);
    const [mailboxData, setMailboxData] = useState({
        prefix: tenantEmail?.default_email?.split('@')[0],
        oldMailBox: tenantEmail?.default_email || '',
        subdomain: tenantInfo?.sub_domain || '',
        tenant_id: tenantInfo?.tenant_id || '',
    });

    useEffect(() => {
        if (tenantInfo) {
            setMailboxData((prev) => ({
                ...prev,
                oldMailBox: tenantEmail?.default_email,
                subdomain: tenantInfo.sub_domain,
                tenant_id: tenantInfo.tenant_id,
            }));
        }
    }, [tenantInfo, tenantEmail]);

    // Handle post function to trigger the mutation
    const handlePost = async () => {
        try {
            setisLoading(true);
            const response = await axios.put(`${process.env.CONSOLE_BACKEND_URL}${update_mailbox_prefix}`, mailboxData);

            console.log(response);

            if (response?.data?.success && response?.data?.msg) {
                toast.success(response?.data?.msg);
                setIsOpen({ ...IsOpen, isFallBackMode: false });
                await revalidate();
            }
        } catch (error) {
            console.log(error);
            throw new Error('Error updating mailbox prefix');
        } finally {
            setisLoading(false);
        }
    };

    const handleUpdatePassword = async () => {
        try {
            setisLoading(true);
            const payload = {
                subdomain: tenantInfo?.sub_domain,
                tenant_id: tenantInfo?.tenant_id,
                newPassword: password,
            };

            const response = await axios.put(`${process.env.CONSOLE_BACKEND_URL}${update_mailbox_password}`, payload);

            if (response?.data?.success && response?.data?.msg) {
                toast.success(response?.data?.msg);
                await revalidate();
            }
        } catch (error) {
            console.log(error);
            throw new Error('Error updating mailbox prefix');
        } finally {
            setisLoading(false);
        }
    };

    const tableHead = [
        {
            lable: 'From',
            cols: 'col-span-1',
        },
        {
            lable: 'Organisation',
            cols: 'col-span-1',
        },
        {
            lable: 'Products',
            cols: 'col-span-1',
        },
        {
            lable: 'Email address',
            cols: 'col-span-2',
        },
        {
            lable: 'Password',
            cols: 'col-span-2',
        },
        {
            lable: 'Usage',
            cols: 'col-span-1',
        },
        {
            lable: 'Status',
            cols: 'col-span-1',
        },
        {
            lable: 'Manage',
            cols: 'col-span-1',
        },
    ];

    const manageDropdown = [
        {
            label: 'Webmail',
            icon: <MailBox />,
        },
        {
            label: 'Account Setup',
            icon: <GearIcon />,
        },
        {
            label: 'Edit Mailbox Name',
            icon: <EditPenMail />,
            func: () => setIsOpen({ ...IsOpen, isFallBackMode: true }),
        },
    ];

    return (
        <div>
            <EmailConfigModal IsOpen={IsOpen} setIsOpen={setIsOpen} tenantInfo={tenantInfo} isloading={isloading} mailboxData={mailboxData} setMailboxData={setMailboxData} handlePost={handlePost} />
            <div className="mb-4 border-b border-b-slate-300 dark:bg-black">
                <span className="block w-fit border-b border-[#4361EE] px-6 py-3">Email address</span>
            </div>

            <div className="mb-5 rounded-md bg-white px-7 py-10 dark:bg-black">
                <h2 className="mb-4 text-center text-xl font-bold lg:text-start">Bryxo fallback email</h2>
                <p className="text-center lg:text-start">
                    This default Bryxo address was automatically created for you when you first set up your account, making it easier to configure workflows and automation.
                </p>

                {/* Add the overflow-x-auto class here */}
                <div className="overflow-x-scroll md:overflow-auto">
                    <div className="mt-8 grid min-w-[1400px]  grid-cols-10 gap-3 border-b border-t border-b-slate-100 border-t-slate-100 px-4 py-2 lg:min-w-[100%]">
                        {tableHead?.map((items, index) => (
                            <div className={`${items.cols}`} key={index}>
                                <span>{items.lable}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 grid min-w-[1400px] grid-cols-10 gap-3 px-4 py-2 lg:min-w-[100%] ">
                        <div className="col-span-1">
                            <span>Saanwal</span>
                        </div>

                        <div className="col-span-1">
                            <span className="mb-3 block">Accountanx</span>
                            <p className="text-sm text-slate-400">https://accountax.bryxo.net</p>
                        </div>

                        <div className="col-span-1">
                            <span>Books</span>
                        </div>

                        <div className="col-span-2">
                            <span className="mb-1 block text-[#4361EE]">{tenantEmail?.default_email}</span>
                            <p className="w-full text-slate-500 md:w-[80%]">
                                Forward receipts, bills and documents. We'll scan these receipts, so that you can review and convert them into Bills or Expenses.
                            </p>
                        </div>

                        <div className="col-span-2">
                            <div className="flex w-full max-w-[250px] flex-col text-gray-800">
                                <div className="flex items-center rounded-md border border-slate-200 bg-white">
                                    <input type="text" value={password ? password : tenantEmail?.password} placeholder="New Password" readOnly className="w-full p-2 text-sm outline-none" />
                                    <button
                                        onClick={() => generatePassword(setPassword, setLastChanged)}
                                        className="flex items-center justify-center bg-gray-200 px-2 py-2 text-gray-600 hover:bg-gray-300"
                                    >
                                        <KeyIcon />
                                    </button>
                                    <button disabled={isloading} onClick={handleUpdatePassword} className="rounded-r-md bg-teal-500 px-4 py-2 text-white hover:bg-teal-600">
                                        {isloading ? '....' : ' Save '}
                                    </button>
                                </div>
                                <div className="mt-2 text-sm text-gray-600">
                                    {password && <p className="text-xs font-semibold text-teal-500">✓ Perfect</p>}
                                    <p className="text-xs text-gray-500">Last Changed: {lastChanged ? lastChanged : new Date(tenantEmail?.updated_at).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-span-1"></div>

                        <div className="col-span-1 flex justify-start">
                            <label className="relative h-6 w-12">
                                <input
                                    checked={tenantEmail?.is_default_email || false}
                                    type="checkbox"
                                    className="custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0"
                                    id="custom_switch_checkbox1"
                                />
                                <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-teal-600 peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                            </label>
                        </div>

                        <div className="col-span-1 flex justify-start ">
                            <span className="cursor-pointer" onClick={() => setIsOpen({ ...IsOpen, isFallBackMode: true })}></span>
                            <Dropdown
                                placement={`bottom-start`}
                                btnClassName="dropdown-toggle mb-3  h-fit"
                                button={
                                    <>
                                        <GearIcon />
                                    </>
                                }
                            >
                                <ul className="rounded-lg border border-slate-200 bg-white px-3 py-2 ">
                                    {manageDropdown.map((items, index) => (
                                        <div onClick={items.func} key={index} className="flex cursor-pointer items-center justify-start gap-4 py-2">
                                            <span className="block">{items.icon}</span>
                                            <span className="block text-xs">{items.label}</span>
                                        </div>
                                    ))}
                                </ul>
                            </Dropdown>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FallBackEmail;
