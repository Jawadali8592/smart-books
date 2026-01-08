'use client';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import Logout_component from '@/components/auth/logout/Logout_component';
import IconLockDots from '@/components/icon/icon-lock-dots';
import IconMail from '@/components/icon/icon-mail';
import IconUser from '@/components/icon/icon-user';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import ClickAwayListener from 'react-click-away-listener';

const UserProfileDropdown_sm = () => {
    const [IsprofileOpen, setIsprofileOpen] = useState(false);
    const [user, setUser] = useState(null);

    const getUser = async () => {
        const userSession = await loggeduser();
        setUser(() => userSession?.user);
    };

    useEffect(() => {
        getUser();
    }, []);

    return (
        <>
            <div className="relative">
                <button
                    onClick={() => {
                        setIsprofileOpen(!IsprofileOpen);
                    }}
                >
                   
                    {user?.avatar ? (
                            <>
                                {' '}
                                <img className="h-9 w-9 rounded-md object-cover" src={user?.avatar} alt="userProfile" />
                            </>
                        ) : (
                            <>
                                <img className="h-9 w-9 rounded-md object-cover" src={`https://cloud.appwrite.io/v1/avatars/initials?name=${user?.firstname}&background=2D2D63`} alt="userProfile" />
                            </>
                        )}
                </button>

                {IsprofileOpen && (
                    <>
                        <ClickAwayListener onClickAway={(event) => setIsprofileOpen(false)}>
                            <div className="absolute right-0 top-[100%] z-10 rounded-md border bg-white shadow-sm dark:bg-black">
                                <ul className="w-[230px] !py-0 font-semibold text-dark dark:text-white-dark dark:text-white-light/90">
                                    <li>
                                        <div className="flex items-center px-4 py-4">
                                            {user?.avatar ? (
                                                <>
                                                    {' '}
                                                    <img className="h-9 w-9 rounded-md object-cover" src={user?.avatar} alt="userProfile" />
                                                </>
                                            ) : (
                                                <>
                                                    <img
                                                        className="h-9 w-9 rounded-md object-cover"
                                                        src={`https://cloud.appwrite.io/v1/avatars/initials?name=${user?.firstname}&background=2D2D63`}
                                                        alt="userProfile"
                                                    />
                                                </>
                                            )}
                                            <div className="truncate ltr:pl-4 rtl:pr-4">
                                                <h4 className="text-base capitalize">
                                                    {user?.firstname || ''}
                                                    <span className="rounded bg-success-light px-1 text-xs text-success ltr:ml-2 rtl:ml-2">Pro</span>
                                                </h4>
                                                <button
                                                    type="button"
                                                    className="w-[150px] overflow-hidden text-ellipsis text-black/60 hover:text-primary dark:text-dark-light/60 dark:hover:text-white"
                                                >
                                                    {user?.email || ''}
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <Link href="#" className="flex gap-1 p-2 dark:hover:text-white">
                                            <IconUser className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                            <span>Profile</span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="flex gap-1 p-2 dark:hover:text-white">
                                            <IconMail className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />

                                            <span>Inbox</span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="flex gap-1 p-2 dark:hover:text-white">
                                            <IconLockDots className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                            <span>Lock Screen</span>
                                        </Link>
                                    </li>
                                    <li className="border-t border-white-light p-2 dark:border-white-light/10">
                                        <Logout_component />
                                    </li>
                                </ul>
                            </div>
                        </ClickAwayListener>
                    </>
                )}
            </div>
        </>
    );
};

export default UserProfileDropdown_sm;
