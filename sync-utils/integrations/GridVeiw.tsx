'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useContext, useEffect, useState } from 'react';
import { arrowright, connected, settings } from './Allsvgs';
import current_company_hook from '@/books-utilities/context/current_company_states';
import { usePathname } from 'next/navigation';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';

export default function GridVeiw({ sortedList, activeStatus }) {
    var pathname = usePathname();
    const { current_company } = current_company_hook();
    var [currentOrgId, setCurrentOrgId] = useState(null);

    useEffect(() => {
        current_company?.id && setCurrentOrgId(current_company?.id);
    }, [current_company?.id]);

    const plug = (
        <svg height="21" width="21" fill="none" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M15.8464 5.46224C14.1797 3.79557 11.888 4.83724 11.263 5.46224L10.013 6.71224L14.5964 11.2956L15.8464 10.0456C16.4714 9.42057 17.513 7.12891 15.8464 5.46224ZM15.8464 5.46224L17.9297 3.37891M5.01302 16.2956C6.67969 17.9622 8.97135 16.9206 9.59635 16.2956L10.8464 15.0456L6.26302 10.4622L5.01302 11.7122C4.38802 12.3372 3.34635 14.6289 5.01302 16.2956ZM5.01302 16.2956L2.92969 18.3789M10.013 14.2122L11.6797 12.5456M7.09635 11.2956L8.76302 9.62891"
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
    const auth = (
        <svg height="21" width="21" fill="none" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M10.6627 6.03849V7.70516M10.6611 1.87183C8.1544 1.87183 6.5294 3.55433 4.60774 4.16766C3.82607 4.41766 3.43524 4.54183 3.2769 4.71766C3.11857 4.89266 3.07274 5.15016 2.98024 5.66349C1.98857 11.1602 4.15524 16.2418 9.3219 18.2202C9.87607 18.4327 10.1536 18.5385 10.6636 18.5385C11.1736 18.5385 11.4519 18.4318 12.0069 18.2193C17.1727 16.2418 19.3369 11.1602 18.3452 5.66349C18.2527 5.15016 18.2061 4.89266 18.0477 4.71683C17.8894 4.54099 17.4994 4.41683 16.7177 4.16766C14.7952 3.55433 13.1677 1.87183 10.6611 1.87183Z"
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
            />
        </svg>
    );

    return (
        <div className="grid items-center justify-center gap-6 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-4">
            {sortedList?.map((item: any, i: any) => (
                <DynamicLinkCover
                    link={ `/${currentOrgId}/integrations/${item.slug}`}
                    key={i}
                    className="flex min-h-[210px] cursor-pointer flex-col justify-between gap-4 rounded-md bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-1 dark:bg-black md:p-5"
                >
                    <div className="flex items-center justify-start gap-4">
                        <Image src={item.logo} alt="Image" width={53} height={53} className="max-h-[52px] object-contain" />
                        <p className="text-[16px] font-medium dark:text-dark-light md:text-[18px]">{item.name}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-start gap-2">
                        <h2 className="text-[14px] text-[#71717A] dark:text-dark-light">{item.para}</h2>

                        <div className="flex flex-wrap gap-2">
                            {/* {activeStatus?.billers_access  ? (
                                <div className={`btn btn-dark mt-1 gap-2 px-2  `}>
                                    Connected
                                    {settings}
                                </div>
                            ) : ( */}
                                <div className="btn mt-1 gap-2 dark:text-dark-light shadow-none">
                                    Connect
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path
                                            d="M15.4999 8C15.5031 9.19074 15.1168 10.3498 14.3999 11.3006C14.3605 11.3532 14.311 11.3974 14.2545 11.4308C14.1979 11.4642 14.1353 11.4862 14.0702 11.4954C14.0052 11.5046 13.9389 11.501 13.8753 11.4846C13.8116 11.4682 13.7518 11.4395 13.6993 11.4C13.6468 11.3605 13.6026 11.3111 13.5691 11.2545C13.5357 11.1979 13.5138 11.1353 13.5045 11.0703C13.4953 11.0052 13.499 10.939 13.5153 10.8753C13.5317 10.8117 13.5605 10.7519 13.5999 10.6994C14.1867 9.92203 14.5028 8.97394 14.4999 8C14.4999 6.80653 14.0258 5.66194 13.1819 4.81802C12.338 3.97411 11.1934 3.5 9.99994 3.5C8.80647 3.5 7.66188 3.97411 6.81796 4.81802C5.97405 5.66194 5.49994 6.80653 5.49994 8C5.49994 8.13261 5.44726 8.25979 5.3535 8.35356C5.25973 8.44733 5.13255 8.5 4.99994 8.5C4.86733 8.5 4.74016 8.44733 4.64639 8.35356C4.55262 8.25979 4.49994 8.13261 4.49994 8C4.4997 7.49543 4.56889 6.99322 4.70557 6.5075C4.63744 6.5 4.56869 6.5 4.49994 6.5C3.70429 6.5 2.94123 6.81607 2.37862 7.37868C1.81601 7.94129 1.49994 8.70435 1.49994 9.5C1.49994 10.2957 1.81601 11.0587 2.37862 11.6213C2.94123 12.1839 3.70429 12.5 4.49994 12.5H5.99994C6.13255 12.5 6.25973 12.5527 6.3535 12.6465C6.44726 12.7402 6.49994 12.8674 6.49994 13C6.49994 13.1326 6.44726 13.2598 6.3535 13.3536C6.25973 13.4473 6.13255 13.5 5.99994 13.5H4.49994C3.95005 13.5001 3.40604 13.3869 2.90189 13.1673C2.39773 12.9478 1.94426 12.6266 1.5698 12.2239C1.19534 11.8212 0.907927 11.3456 0.725516 10.8269C0.543105 10.3081 0.469613 9.75735 0.509629 9.20891C0.549646 8.66048 0.702312 8.12619 0.958093 7.63941C1.21387 7.15263 1.56727 6.72381 1.99622 6.37975C2.42517 6.03568 2.92046 5.78375 3.45114 5.6397C3.98183 5.49564 4.53652 5.46256 5.08057 5.5425C5.63457 4.43448 6.54641 3.54592 7.66839 3.02077C8.79038 2.49562 10.0568 2.36463 11.2625 2.64901C12.4682 2.93339 13.5427 3.61649 14.3117 4.58766C15.0808 5.55883 15.4995 6.7612 15.4999 8ZM9.85369 7.64625C9.80726 7.59976 9.75211 7.56289 9.69141 7.53772C9.63071 7.51256 9.56565 7.49961 9.49994 7.49961C9.43423 7.49961 9.36917 7.51256 9.30847 7.53772C9.24777 7.56289 9.19263 7.59976 9.14619 7.64625L7.14619 9.64625C7.09974 9.69271 7.06289 9.74786 7.03775 9.80856C7.0126 9.86925 6.99966 9.93431 6.99966 10C6.99966 10.0657 7.0126 10.1308 7.03775 10.1915C7.06289 10.2521 7.09974 10.3073 7.14619 10.3538C7.24001 10.4476 7.36726 10.5003 7.49994 10.5003C7.56564 10.5003 7.63069 10.4873 7.69139 10.4622C7.75209 10.4371 7.80724 10.4002 7.85369 10.3538L8.99994 9.20688V13C8.99994 13.1326 9.05262 13.2598 9.14639 13.3536C9.24016 13.4473 9.36733 13.5 9.49994 13.5C9.63255 13.5 9.75973 13.4473 9.8535 13.3536C9.94726 13.2598 9.99994 13.1326 9.99994 13V9.20688L11.1462 10.3538C11.1926 10.4002 11.2478 10.4371 11.3085 10.4622C11.3692 10.4873 11.4342 10.5003 11.4999 10.5003C11.5656 10.5003 11.6307 10.4873 11.6914 10.4622C11.7521 10.4371 11.8072 10.4002 11.8537 10.3538C11.9001 10.3073 11.937 10.2521 11.9621 10.1915C11.9873 10.1308 12.0002 10.0657 12.0002 10C12.0002 9.93431 11.9873 9.86925 11.9621 9.80856C11.937 9.74786 11.9001 9.69271 11.8537 9.64625L9.85369 7.64625Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                </div>
                            {/* )} */}

                            <div className="mt-1 flex items-center gap-1 whitespace-nowrap ">
                                Integrations details
                                {arrowright}
                            </div>
                        </div>
                    </div>
                </DynamicLinkCover>
            ))}
        </div>
    );
}
