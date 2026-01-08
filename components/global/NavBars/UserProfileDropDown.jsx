'use client';
import React, { useState } from 'react';
import { BryxoOwlIcon, MainArrow, UserReferrals, Usersetting, logoutIcon, profileIcon } from '../../../books-utilities/components/global/SVGS/AllSvgs';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { useSelector } from 'react-redux';
import Dropdown from '@/components/dropdown';
import { useEffect } from 'react';

export default function UserProfileDropDown({ top, left, right }) {
   
    const [user_session, set_user_session] = useState({});
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    async function call() {
        const LoggedInUserData = await loggeduser();
        set_user_session(LoggedInUserData?.user);
    }

    useEffect(() => {
        call();
    }, []);

    // console.log(user_session);

    return (
        <div className="dropdown">
            <Dropdown
                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                btnClassName=" rounded-lg dropdown-toggle"
                button={
                    <>
                        <span>{BryxoOwlIcon}</span>
                    </>
                }
            >
                <ul className="mx-1 !min-w-[170px]">
                    <li>
                        <div className="flex flex-col gap-[3px] overflow-hidden px-5  py-2">
                            <h4 className="text-xs font-[700] text-blue">Smart Books</h4>
                            <span className="text-[12px] font-[400] text-[#908B93]">{user_session?.email}</span>
                            <span className="text-[10px] font-[400] text-[rgba(37,37,37,0.64)] ">User ID: {user_session?.id?.split('-')[1]}</span>
                        </div>
                    </li>

                    <li>
                        <div className=" border-low mb-1 flex cursor-pointer items-center justify-between rounded-lg px-5 py-2 hover:border-none hover:bg-pink hover:shadow-[0_0_0.3px_0.5px_#EAEAFF]">
                            <div className="flex items-center gap-[7px] font-[400] text-[rgba(37,37,37,0.64)]">
                                <span>{profileIcon}</span>
                                <span>Profile</span>
                            </div>
                            <div>{MainArrow}</div>
                        </div>
                    </li>

                    <li>
                        <div className=" border-low mb-1 flex cursor-pointer items-center justify-between rounded-lg px-5 py-2 hover:border-none hover:bg-pink hover:shadow-[0_0_0.3px_0.5px_#EAEAFF]">
                            <div className="flex items-center gap-[7px] font-[400] text-[rgba(37,37,37,0.64)]">
                                <span>{UserReferrals}</span>
                                <span>Referrals</span>
                            </div>
                            <div>{MainArrow}</div>
                        </div>
                    </li>

                    <li>
                        <div className=" border-low mb-1 flex cursor-pointer items-center justify-between rounded-lg px-5 py-2 hover:border-none hover:bg-pink hover:shadow-[0_0_0.3px_0.5px_#EAEAFF]">
                            <div className="flex items-center gap-[7px] font-[400] text-[rgba(37,37,37,0.64)]">
                                <span>{Usersetting}</span>
                                <span>Settings</span>
                            </div>
                            <div>{MainArrow}</div>
                        </div>
                    </li>

                    <li>
                        <div className="mb-1 flex cursor-pointer  items-center  justify-between rounded-lg bg-[rgba(255,0,0,0.11)] px-5 py-2 text-[rgba(215,0,0,0.64)]">
                            <div className="flex items-center gap-[7px] font-[400]">
                                <span>{logoutIcon}</span>
                                <span>Log out</span>
                            </div>
                            <div>{MainArrow}</div>
                        </div>
                    </li>
                </ul>
            </Dropdown>
        </div>
    );
}
