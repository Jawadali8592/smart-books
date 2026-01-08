'use client';
import Logout_component from '@/components/auth/logout/Logout_component';
import {
    ArrowProfileSvg,
    ArrowProfileSvgblack,
    ArrowProfileSvgwhite,
    BuildingSvg,
    BuildingSvgblue,
    CollegeBuildingSvg,
    CollegeBuildingSvgblue,
    EuroSvg,
    EuroSvgblue,
    GoToSvgblue,
    MailSvg,
    PersonSvg,
    PersonSvgblue,
    PersonTickSvg,
    PersonTickSvgblue,
    PhoneSvg,
    ProfileSettingSvg,
    ProfileSettingSvgwhite,
} from '@/components/GlobalSvg';
// import IconLogout from '@/components/icon/icon-logout';
import Link from 'next/link';
import React, { useState } from 'react';
import ProfileSettingsSvg from '../svgs/ProfileSettingsSvg';
import ProfileUpgradeSvg from '../svgs/ProfileUpgradeSvg';
import ProfileAppsSvg from '../svgs/ProfileAppsSvg';
import ProfileManageUserSvg from '../svgs/ProfileManageUserSvg';
import IconSearch from '@/components/icon/icon-search';
import ProfilePlusSvg from '../svgs/ProfilePlusSvg';
import IconX from '@/components/icon/icon-x';
import Dynamic_link from '@/insightsutils/components/Links/Dynamic_link';
import { console_create_orgs_page_path, manage_orgs_page_path } from '@/books-utilities/links/ALL_links';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import settings_sidebar_hook from '@/books-utilities/context/settings_sidebar_hooks';

const User_profile_dropdown = ({ org, user, isOpen, setIsOpen, toggleAccordion, isOpen2, setIsOpen2, toggleAccordion2 }) => {
    const { set_toggle_settings_sidebar } = settings_sidebar_hook();
    // console.log(org);
    // console.log(user);
    const [isSearch, setIsSearch] = useState(false);
    return (
        <>
            <ul className="w-[300px] border bg-white !py-0 font-semibold text-dark dark:bg-black dark:text-white-dark dark:border-dark dark:text-white-light/90">
                <li>
                    <div className="flex items-center px-4 py-4">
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

                        <div className="truncate ltr:pl-4 dark:text-dark-light rtl:pr-4">
                            <h4 className="flex items-center gap-3 text-[12px] font-bold capitalize md:text-[14px]">
                                {user?.firstname || ''} {user?.lastname || ''}
                                {/* <span className="px-1 text-xs rounded bg-success-light text-success ltr:ml-2 rtl:ml-2">Pro</span> */}
                                {/* <span className="cursor-pointer">
                                    <div className="cursor-pointer pr-2 dark:hidden"> {ProfileSettingSvg}</div>
                                    <div className="hidden cursor-pointer pr-2 dark:block">{ProfileSettingSvgwhite}</div>
                                </span> */}
                            </h4>
                            <div className="flex items-center gap-1.5 text-[12px] text-black/60 hover:text-primary dark:text-dark-light/60 dark:hover:text-white">
                                <p className="text-white-dark dark:text-dark-light">101801</p>

                                <div className="rounded-full bg-white-dark p-1" />
                                <p className="font-bold text-white-dark dark:text-dark-light">Free Plan</p>
                                {/* {ArrowProfileSvg} */}
                            </div>
                            {/* <button type="button" className="text-[10px] text-black/60 hover:text-primary dark:text-dark-light/60 dark:hover:text-white">
                                BiD: RYC-01
                            </button> */}
                        </div>
                    </div>
                </li>
                {/* <li>
                    <div className="flex w-full flex-wrap items-center gap-2 px-3">
                        <button
                            type="button"
                            className="flex w-full items-center justify-center gap-1 rounded-md border border-primary p-1 text-[12px] text-primary transition-all hover:-translate-y-1 dark:text-white  dark:hover:text-white"
                        >
                            {MailSvg} <p>{user?.email || ''}</p>
                        </button>
                        {user?.phone ? (
                            <>
                                {' '}
                                <button
                                    type="button"
                                    className="flex w-full items-center justify-center gap-1 rounded-md border border-primary p-1 text-[12px] text-primary transition-all hover:-translate-y-1 dark:text-white  dark:hover:text-white"
                                >
                                    {PhoneSvg} <p>{user?.phone || ''}</p>
                                </button>
                            </>
                        ) : (
                            <></>
                        )}
                    </div>
                </li> */}

                <li className="px-3">
                    <button
                        onClick={() => {
                            set_toggle_settings_sidebar(true);
                        }}
                        type="button"
                        className="group  flex w-full items-center gap-2 rounded-md p-2  text-white-dark hover:bg-primary hover:bg-opacity-10 hover:text-primary"
                    >
                        <ProfileSettingsSvg />
                        <p className="text-[12px]">Settings</p>
                    </button>
                    <button type="button" className="group  flex w-full items-center gap-2 rounded-md p-2  text-white-dark hover:bg-primary hover:bg-opacity-10 hover:text-primary">
                        <ProfileUpgradeSvg />
                        <p className="text-[12px]">Upgrade</p>
                    </button>
                    <button type="button" className="group  flex w-full items-center gap-2 rounded-md p-2  text-white-dark hover:bg-primary hover:bg-opacity-10 hover:text-primary">
                        <ProfileAppsSvg />
                        <p className="text-[12px]">Apps</p>
                    </button>
                    <button type="button" className="group mb-2 flex w-full items-center gap-2 rounded-md p-2  text-white-dark hover:bg-primary hover:bg-opacity-10 hover:text-primary">
                        <ProfileManageUserSvg />
                        <p className="text-[12px]">Manage users</p>
                    </button>

                    <DynamicLinkCover link={manage_orgs_page_path}>
                        <button type="button" className="group  flex w-full items-center gap-2 rounded-md p-2  text-white-dark hover:bg-primary hover:bg-opacity-10 hover:text-primary">
                            <ProfileSettingsSvg />
                            <p className="text-[12px]">Manage Organizations</p>
                        </button>
                    </DynamicLinkCover>

                    {/* Dropdown content */}
                    {/* {isOpen && (
                        <div className="mt-4" onClick={toggleAccordion}>
                            <div className="px-6 text-[14px] font-bold text-[#174060]">All Organisations</div>
                            <div className="mt-2 flex flex-col border-t px-4 text-[12px] font-semibold text-black/60 dark:text-dark-light/60  ">
                                <div className="mt-4 flex justify-between rounded-[6px] p-2  hover:bg-gray-200 hover:text-[#174060]">
                                    <h2>Bryxo Products:</h2> <h2>143233778</h2>
                                </div>
                                <div className="flex justify-between rounded-[6px] p-2  hover:bg-gray-200 hover:text-[#174060]">
                                    <h2>Bryxo Support:</h2> <h2>143233778</h2>
                                </div>
                                <div className="flex justify-between rounded-[6px] p-2  hover:bg-gray-200 hover:text-[#174060]">
                                    <h2>RR Accountants Payroll:</h2> <h2>143233778</h2>
                                </div>
                                <div className="flex justify-between rounded-[6px] p-2  hover:bg-gray-200 hover:text-[#174060]">
                                    <h2>RR Accountants Sale:</h2> <h2>143233778</h2>
                                </div>
                            </div>
                        </div>
                    )} */}
                </li>
                {/* <li className="group border-t p-3">
                    <div onClick={toggleAccordion2} className="flex w-full cursor-pointer items-center justify-between gap-3 text-black/60 hover:text-primary">
                        <div className=" flex w-full items-start gap-2 text-[12px]  dark:text-dark-light/60 dark:hover:text-white ">
                            <div className="mt-1 group-hover:hidden">{PersonTickSvg}</div>
                            <div className="mt-1 hidden group-hover:flex">{PersonTickSvgblue}</div>
                            <div>
                                <p>Roles Assigned to you</p>{' '}
                                <div className="flex w-full items-center justify-between gap-4">
                                    <p>Accountax:</p>
                                    <p>Owner</p>
                                </div>
                            </div>
                        </div>
                        <div className="dark:hidden">{ArrowProfileSvgblack}</div>
                        <div className="hidden dark:flex">{ArrowProfileSvgwhite}</div>
                    </div>

                    {isOpen2 && (
                        <div className="mt-4" onClick={toggleAccordion2}>
                            <div className="px-6 text-[14px] font-bold text-[#174060]">All Organisations</div>
                            <div className="mt-2 flex flex-col border-t px-4 text-[12px] font-semibold text-black/60 dark:text-dark-light/60  ">
                                <div className="mt-4 flex justify-between rounded-[6px] p-2  hover:bg-gray-200 hover:text-[#174060]">
                                    <h2>Bryxo Products:</h2> <h2>143233778</h2>
                                </div>
                                <div className="flex justify-between rounded-[6px] p-2  hover:bg-gray-200 hover:text-[#174060]">
                                    <h2>Bryxo Support:</h2> <h2>143233778</h2>
                                </div>
                                <div className="flex justify-between rounded-[6px] p-2  hover:bg-gray-200 hover:text-[#174060]">
                                    <h2>RR Accountants Payroll:</h2> <h2>143233778</h2>
                                </div>
                                <div className="flex justify-between rounded-[6px] p-2  hover:bg-gray-200 hover:text-[#174060]">
                                    <h2>RR Accountants Sale:</h2> <h2>143233778</h2>
                                </div>
                            </div>
                        </div>
                    )}
                </li> */}
                <li className="border-t p-3">
                    {isSearch ? (
                        <div className="rounded-md border bg-white dark:bg-black p-2">
                            <div className="form-input flex items-center gap-2">
                                <IconSearch />
                                <input type="text" className="w-full dark:bg-transparent outline-none" placeholder="Search Organaisation" />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsSearch(false);
                                    }}
                                >
                                    <IconX className="h-3 w-3 text-danger" />
                                </button>
                            </div>
                            <div>
                                <div className="my-2 flex items-center rounded-md px-2 hover:bg-primary hover:bg-opacity-10">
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
                                        <h4 className="flex items-center gap-3 text-[12px] font-bold capitalize md:text-[14px]">
                                            {user?.firstname || ''} {user?.lastname || ''}
                                        </h4>
                                        <div className="flex items-center gap-1.5 text-[12px] text-black/60 hover:text-primary dark:text-dark-light/60 dark:hover:text-white">
                                            <p className="text-white-dark ">101802</p>

                                            <div className="rounded-full bg-white-dark p-1" />
                                            <p className="font-bold text-white-dark">Premium Plan</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button type="button" className="btn btn-primary mt-4 gap-2">
                                <ProfilePlusSvg />
                                <p>New Organisation</p>
                            </button>
                        </div>
                    ) : (
                        <div>
                            <div className="mx-2 flex items-center justify-between gap-3">
                                <p className="text-[12px] font-bold">Switch Organasation</p>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsSearch(true);
                                    }}
                                >
                                    <IconSearch />
                                </button>
                            </div>
                            <div>
                                <Dynamic_link path={manage_orgs_page_path}>
                                    <button type="button" className="group  flex w-full items-center gap-2 rounded-md p-2  text-white-dark hover:bg-primary hover:bg-opacity-10 hover:text-primary">
                                        <ProfileSettingsSvg />
                                        <p className="text-[12px]">Manage Organizations</p>
                                    </button>
                                </Dynamic_link>
                            
                            </div>

                            <DynamicLinkCover id="option" className="btn btn-primary mt-4 flex justify-start gap-2 w-fit text-left" link={console_create_orgs_page_path}>
                                <ProfilePlusSvg />
                                <p>New Organisation</p>
                            </DynamicLinkCover>
                        </div>
                    )}
                </li>

                {/* <li className="border-t p-3 ">
                    <div className=" flex w-full items-center gap-2 text-[12px]  dark:text-dark-light/60 dark:hover:text-white">
                        <div className="group-hover:hidden">{EuroSvg}</div> <div className="hidden group-hover:flex">{EuroSvgblue}</div> <p className="text-[#888EA8]">Account & Billing</p>
                    </div>

                    <div className="flex w-full cursor-pointer items-center justify-between gap-3 text-black/60 hover:text-primary">
                        <div className=" flex w-full items-start gap-2 text-[12px]  dark:text-dark-light/60 dark:hover:text-white ">
                            <div className="mt-1 group-hover:hidden">{PersonTickSvg}</div>
                            <div className="mt-1 hidden group-hover:flex">{PersonTickSvgblue}</div>
                            <div>
                                <p>Invite your team</p>
                            </div>
                        </div>
                    </div>

                    <div className="group flex w-full cursor-pointer items-center justify-between gap-3 text-black/60 hover:text-primary">
                        <div className=" flex w-full items-start gap-2 text-[12px]  dark:text-dark-light/60 dark:hover:text-white ">
                            <div className="mt-1 group-hover:hidden">{PersonSvg}</div>
                            <div className="mt-1 hidden group-hover:flex">{PersonSvgblue}</div>
                            <div>
                                <p>Profile & Preferences</p>
                            </div>
                        </div>
                        {GoToSvgblue}
                    </div>
                    <div className="group mt-1 flex w-full cursor-pointer items-center justify-between gap-3 text-black/60 hover:text-primary">
                        <div className=" flex w-full items-start gap-2 text-[12px]  dark:text-dark-light/60 dark:hover:text-white ">
                            <div className="mt-1 group-hover:hidden">{CollegeBuildingSvg}</div>
                            <div className="mt-1 hidden group-hover:flex">{CollegeBuildingSvgblue}</div>
                            <div>
                                <p>Bryxo University</p>
                            </div>
                        </div>
                        {GoToSvgblue}
                    </div>
                    <div className="group mt-1 flex w-full cursor-pointer items-center justify-between gap-3 text-black/60 hover:text-primary">
                        <div className=" flex w-full items-start gap-2 text-[12px]  dark:text-dark-light/60 dark:hover:text-white ">
                            <div className="mt-1 group-hover:hidden">{EuroSvg}</div>
                            <div className="mt-1 hidden group-hover:flex">{EuroSvgblue}</div>
                            <div>
                                <p>Pricing & Features</p>
                            </div>
                        </div>
                        {GoToSvgblue}
                    </div>
                </li> */}
                {/* <li className="flex items-center justify-between border-t border-white-light px-3 py-2 dark:border-white-light/10">
                    <Logout_component />
                    <Link href="/auth/boxed-signin" className="rounded-md !py-3 text-primary">
                        Privacy
                    </Link>
                </li> */}
            </ul>
        </>
    );
};

export default User_profile_dropdown;
