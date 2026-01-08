'use client';
import axios from 'axios';
import Link from 'next/link';
import { toast } from 'sonner';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useState, useCallback, useEffect } from 'react';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { getUserTenants } from '@/console-utilities/hooks/get_tenant';
import TransparentBtn from '../../../components/global/TransparentBtn';
import Loader from '../global/Loder/Loader';
import { create_console_tenant, verify_subdomain } from '@/console-utilities/utils/URLS/BackendEndPoints';
import { subDomainEditIcon, penWritingIcon, pencilIcon, isCheck, Alert, customDomainIcon, starSVG } from '@/books-utilities/components/global/SVGS/AllSvgs';

export default function Customizebussiness({ step, setIsOpen }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [editMode, setEditMode] = useState(false);
    const companyName = searchParams.get('company_name');
    const [isAvailable, setIsAvailable] = useState(true);
    const [isloading, setisLoading] = useState(false);
    const [localTabsState, setLocalTabState] = useState(0);
    const [copyCompanyName, setCopyCompanyName] = useState();
    const [isPremiumUser, setIsPremiumUser] = useState(false);
    const [domainQuery, setDomainQuery] = useState(cleanCompanyName(companyName));
    const org_id = searchParams.get('org_id');

    function cleanCompanyName(companyName) {
        if (!companyName) {
            return '';
        }
        return companyName
            .replace(/\b(limited|ltd)\b/gi, '')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase()
            .replace(/\s+/g, '');
    }

    useEffect(() => {
        if (companyName) {
            setDomainQuery(cleanCompanyName(companyName));
        }
    }, [companyName]);

    const tabs = [
        {
            name: 'Portal URL',
            label: '',
            islabel: false,
        },
        {
            name: 'Custom domains',
            label: 'BETA',
            islabel: true,
        },
    ];

    verify_subdomain;

    const checkDomain = async () => {
        try {
            if (domainQuery.length < 4) {
                return toast.error('Domain name should contain atleast three characters');
            }
            const response = await axios.get(`${process.env.CONSOLE_BACKEND_URL}${verify_subdomain}?sub_domain=${domainQuery}`);
            console.log(response);
            if (response?.data?.success) {
                setIsAvailable(response?.data?.isAvailable);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (!domainQuery) return;
        let timeoutId;
        if (domainQuery) {
            timeoutId = setTimeout(() => {
                checkDomain();
            }, 1000);
        }

        return () => {
            clearTimeout(timeoutId);
        };
    }, [domainQuery]);

    const addSubDomain = async () => {
        try {
            setisLoading(true);
            const sessionUser = await loggeduser();
            const userID = sessionUser?.user?.id || '';

            if (!userID) {
                return toast.error('User ID is required');
            }

            const tenant_id = await getUserTenants()
                .then((tenant) => tenant?.id)
                .catch((error) => {
                    console.error('Error fetching tenant ID:', error);
                    return null;
                });

            if (!tenant_id) {
                return toast.error('Tenant ID not found.');
            }

            const payloadObj = {
                user_id: userID,
                sub_domain: domainQuery,
                tenant_id,
            };

            const response = await axios.post(`${process.env.CONSOLE_BACKEND_URL}${create_console_tenant}`, payloadObj);

            if (response?.data?.success) {
                toast.success('Subdomain assigned!');

                if (response?.data?.payload?.is_subdomain) {
                    window.location.assign(`https://${response?.data?.payload?.sub_domain}.bryxo.one`);

                    // window.location.assign(process.env.Host)
                    // window.location.assign(`https://${response?.data?.payload?.sub_domain}.bryxo.one/books/${org_id}/home`);
                }
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.message);
        } finally {
            setisLoading(false);
        }
    };

    return (
        <div>
            <div className="w-full py-[25px] pb-[40px] md:py-[55px]">
                <div className="mb-4 flex items-center justify-start gap-3 border-b border-b-slate-300 pb-6">
                    {tabs.map((v, index) => (
                        <div onClick={() => setLocalTabState(index)} key={index} className="flex cursor-pointer items-center gap-2">
                            <div className={`${localTabsState === index ? 'bg-[#4361EE] text-white' : ''} flex items-center gap-2 rounded-md px-5 py-2 text-sm transition-all duration-300`}>
                                <span>{v.name}</span>
                                {v.islabel && v.label && (
                                    <span className={`block rounded-md px-3 py-1 ${localTabsState === index ? 'bg-[#4361EE] text-white' : ' bg-slate-200  text-black'}`}>{v.label}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* -------------------------------------------------- */}

                {localTabsState == 0 ? (
                    <div className="mb-20 ">
                        {editMode ? (
                            <div>
                                <div className="mb-4 flex items-center gap-2">
                                    <h4>Edit Profile</h4>
                                    <span className="cursor-pointer">{subDomainEditIcon}</span>
                                </div>

                                <div className="max-w-full md:max-w-[70%]">
                                    <label htmlFor="siteName" className="mb-2 block text-xs">
                                        Site Name
                                    </label>
                                    <div className="flex items-center rounded-lg border border-slate-200 bg-white px-3 py-2">
                                        <input
                                            type="text"
                                            className="w-full border-none text-sm focus:outline-none"
                                            name="domainQuery"
                                            value={domainQuery}
                                            onChange={(e) => setDomainQuery(e.target.value)}
                                            placeholder="eg. subdomain.bryxo.one"
                                        />
                                        <div className="flex items-start gap-1">
                                            <span className="text-xs">.bryxo.one</span>
                                            {!isAvailable ? Alert : isCheck}
                                        </div>
                                    </div>
                                    <div className="flex h-7 items-start gap-2">
                                        {!isAvailable && (
                                            <>
                                                <span className="block">{Alert}</span>
                                                <p className="text-xs">This site name is taken. Try another name.</p>
                                            </>
                                        )}
                                    </div>
                                    <p className="text-xs leading-6 text-slate-400">
                                        The site name must be at least four characters (numerals or lowercase letters only) and cant start or end with a hyphen (-).
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <div>
                                    <h3 className="mb-5 text-center text-lg font-semibold md:text-2xl">Customize your portal</h3>
                                </div>

                                <div className="rounded-lg border border-slate-200 bg-white p-4">
                                    <div className="mb-4 border-b border-b-slate-200 pb-4">
                                        <span className="mb-2 block">Portal URL</span>
                                        <p className="text-xs">Portal URL is used to access Bryxo products. You can update the subdomain (up to 3 times).</p>
                                    </div>

                                    <div className="rounded-lg bg-[#F1F2F3] p-5 ">
                                        <div className="mb-2 flex items-center justify-start gap-3">
                                            <span className="text-md block text-[#2253FF]">{`https://${domainQuery}.bryxo.one`}</span>
                                            <span onClick={() => setEditMode(true)} className="block cursor-pointer ">
                                                {pencilIcon}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-start gap-1">
                                            <span className="block ">{penWritingIcon}</span>
                                            <p className="text-xs">Remember the portal URL. You can only log in here.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="mb-20">
                        <div className="mb-3 flex items-center justify-center gap-2 ">
                            <h3 className="font-semibold text-blue">Custom domains</h3>
                            <span className="bg-pink px-2 py-1">BETA</span>
                        </div>

                        <div className="border border-slate-200 p-6">
                            <div className="mb-4 flex flex-col items-center justify-center ">
                                <span className="block">{customDomainIcon}</span>
                                <span className="text-md text-blue">Promote your company with branded URLs</span>
                            </div>

                            <p className="mb-3 text-center text-xs">
                                Provide branded, easy-to-remember URLs for your users to access your Atlassian products. You’ll need to update your DNS records to verify you own the domain.
                                <span className=" text-[#2253FF]">Tell me more about custom domains</span>
                            </p>

                            {isPremiumUser ? (
                                <div className="p-4 ">
                                    <div className="mb-4 flex items-center gap-3 rounded-md bg-white px-3 py-2">
                                        <span className="text-sm">Setup custom domain for:</span>
                                        <span className="text-xs text-[#2253FF]">{` https://${domainQuery}.bryxo.one`}</span>
                                    </div>

                                    <div className="flex items-center justify-center">
                                        <Link href={'/'} className="block rounded-md bg-[#4361EE] px-4 py-1 text-sm text-white">
                                            Use my own domain
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <div className="rounded-lg  bg-[#F1F2F3]">
                                    <div className="max-w-full rounded-none p-6 md:max-w-[80%]">
                                        <div className="mb-3 flex items-center justify-start gap-2 ">
                                            <span>{starSVG}</span>
                                            <span className="text-md text-blue">Upgrade to unlock custom domains</span>
                                        </div>
                                        <p className="mb-4 text-xs "> Start a free trial of a SmartBooks Standard or Premium plan. Get advanced features and the support you need to scale reliably.</p>

                                        <button className="rounded-md bg-[#4361EE] px-4 py-2 text-xs text-white">Explore plans</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <div className="flex items-start justify-between p-4 ">
                    <div onClick={() => router.back}>
                        <TransparentBtn text={'back'} />
                    </div>

                    {(!isPremiumUser || localTabsState === 0) && (
                        <div>
                            {localTabsState != 1 ? (
                                <>
                                    {isloading ? (
                                        <Loader />
                                      ) : (
                                        <>
                                            <button className="text-md block rounded-md bg-[#4361EE] px-4 py-3 text-white" onClick={addSubDomain}>
                                                {localTabsState === 1 ? 'Next' : 'Customize'}
                                            </button>
                                        </>
                                    )}
                                </>
                            ) : (
                                <Link href={'/'} className="text-md block rounded-md bg-[#4361EE] px-4 py-3 text-white">
                                    Next
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
