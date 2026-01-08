'use client';
// import AuthSvg from '@/sync-utils/svg/AuthSvg';
// import PartnerShipSvg from '@/sync-utils/svg/PartnerShipSvg';
import Image from 'next/image';
// import Link from 'next/link';
import React from 'react';
import { connected, flowarrow } from '../Allsvgs';
import { usePathname, useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { adfin_client_credentials } from '@/console-utilities/utils/URLS/BackendEndPoints';
import { toast } from 'sonner';
import { wheel_loader_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import axios from 'axios';

const AdfinConfigure = ({ tab, filteredList, tenantId }) => {
    const data = filteredList[0];
    const { push, replace } = useRouter();
    const path = usePathname();
    const tabdata = [
        {
            name: 'Integration Overview',
            param: `auth`,
            // svg: <AuthSvg />,
        },
        {
            name: 'Configuration',
            param: `partnership`,
            // svg: <PartnerShipSvg />,
        },
        // {
        //     name: 'About Smartbooks',
        //     param: `about`,
        //     // svg: <PartnerShipSvg />,
        // },
    ];

    const config = [
        'Get Smartbooks bills and Invoice',
        'Get Smartbooks bills and Invoice',
        'Get Smartbooks bills and Invoice',
        'Get Smartbooks bills and Invoice',
        'Get Smartbooks bills and Invoice',
        'Get Smartbooks bills and Invoice',
    ];

    const info = (
        <svg height="49" width="49" fill="none" viewBox="0 0 49 49" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M23.1562 33.6436H25.1562V22.6436H23.1562V33.6436ZM24.1562 19.7976C24.5056 19.7976 24.7983 19.6796 25.0343 19.4436C25.2703 19.2076 25.3876 18.9149 25.3862 18.5656C25.3849 18.2162 25.2669 17.9242 25.0322 17.6896C24.7976 17.4549 24.5056 17.3369 24.1562 17.3356C23.8069 17.3342 23.5149 17.4522 23.2803 17.6896C23.0456 17.9269 22.9276 18.2196 22.9263 18.5676C22.9249 18.9156 23.0429 19.2076 23.2803 19.4436C23.5176 19.6796 23.8096 19.7976 24.1562 19.7976ZM24.1623 42.6436C21.6729 42.6436 19.3329 42.1716 17.1423 41.2276C14.9516 40.2822 13.0456 38.9996 11.4242 37.3796C9.80292 35.7596 8.51958 33.8556 7.57425 31.6676C6.62892 29.4796 6.15625 27.1402 6.15625 24.6496C6.15625 22.1589 6.62892 19.8189 7.57425 17.6296C8.51825 15.4389 9.79892 13.5329 11.4163 11.9116C13.0336 10.2902 14.9383 9.00689 17.1303 8.06155C19.3223 7.11622 21.6622 6.64355 24.1502 6.64355C26.6382 6.64355 28.9783 7.11622 31.1702 8.06155C33.3609 9.00555 35.2669 10.2869 36.8882 11.9056C38.5096 13.5242 39.7929 15.4289 40.7383 17.6196C41.6836 19.8102 42.1562 22.1496 42.1562 24.6376C42.1562 27.1256 41.6842 29.4656 40.7402 31.6576C39.7962 33.8496 38.5136 35.7556 36.8923 37.3756C35.2709 38.9956 33.3669 40.2789 31.1803 41.2256C28.9936 42.1722 26.6543 42.6449 24.1623 42.6436ZM24.1562 40.6436C28.6229 40.6436 32.4062 39.0936 35.5062 35.9936C38.6062 32.8936 40.1562 29.1102 40.1562 24.6436C40.1562 20.1769 38.6062 16.3936 35.5062 13.2936C32.4062 10.1936 28.6229 8.64355 24.1562 8.64355C19.6896 8.64355 15.9062 10.1936 12.8062 13.2936C9.70625 16.3936 8.15625 20.1769 8.15625 24.6436C8.15625 29.1102 9.70625 32.8936 12.8062 35.9936C15.9062 39.0936 19.6896 40.6436 24.1562 40.6436Z"
                fill="#4361EE"
            />
        </svg>
    );

    async function handleGetClientAccess(tenantId) {
        try {
            // const response = await axios.post(`${process.env.PAY_BACKEND_URL}${adfin_client_credentials}/${userId}`);
            const response = await axios.post(`${process.env.NEXT_PUBLIC_PAY_BACKEND_URL}${adfin_client_credentials}/${tenantId}`);

            if (response.data?.success) {
                replace(
                    `https://staging.adfin.com/auth/login?&client_id=${process.env.PAY_CLIENT_ID}&scope=invoices%20customers&redirect_uri=https://console.bryxo.com/books/setup/adfin&state=random_state_value`
                );
            }

            throw new Error('No data received from server');
        } catch (error) {
            if (error.response) {
                console.error('Server responded with error status:', error.response.status);
                console.error('Error data:', error.response.data);
                throw new Error(error.response.data.message || 'Request failed with server error');
            } else if (error.request) {
                console.error('No response received:', error.request);
                throw new Error('No response received from server');
            } else {
                console.error('Request setup error:', error.message);
                throw new Error('Failed to setup request');
            }
        }
    }

    const mutation = useMutation({
        mutationFn: handleGetClientAccess,
    });

    function handleGetAccessForAdfin(tenantId) {
        mutation.mutate(tenantId);
    }

    return (
        <div>
            <div>
                <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-2">
                        <Image src={data.logo} alt="Image" width={46} height={46} className="max-h-[53px] object-contain" />
                        <h1 className="font-helvatica text-[16px] font-bold md:text-[18px] dark:text-dark-light">Integrations / {data.name}</h1>
                    </div>

                    <div onClick={() => handleGetAccessForAdfin(tenantId)} className="btn cursor-pointer gap-2">
                        {mutation.isPending && <>{wheel_loader_svg}</>}
                        {mutation.isPending ? 'Connecting' : 'Connect'}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path
                                d="M15.4999 8C15.5031 9.19074 15.1168 10.3498 14.3999 11.3006C14.3605 11.3532 14.311 11.3974 14.2545 11.4308C14.1979 11.4642 14.1353 11.4862 14.0702 11.4954C14.0052 11.5046 13.9389 11.501 13.8753 11.4846C13.8116 11.4682 13.7518 11.4395 13.6993 11.4C13.6468 11.3605 13.6026 11.3111 13.5691 11.2545C13.5357 11.1979 13.5138 11.1353 13.5045 11.0703C13.4953 11.0052 13.499 10.939 13.5153 10.8753C13.5317 10.8117 13.5605 10.7519 13.5999 10.6994C14.1867 9.92203 14.5028 8.97394 14.4999 8C14.4999 6.80653 14.0258 5.66194 13.1819 4.81802C12.338 3.97411 11.1934 3.5 9.99994 3.5C8.80647 3.5 7.66188 3.97411 6.81796 4.81802C5.97405 5.66194 5.49994 6.80653 5.49994 8C5.49994 8.13261 5.44726 8.25979 5.3535 8.35356C5.25973 8.44733 5.13255 8.5 4.99994 8.5C4.86733 8.5 4.74016 8.44733 4.64639 8.35356C4.55262 8.25979 4.49994 8.13261 4.49994 8C4.4997 7.49543 4.56889 6.99322 4.70557 6.5075C4.63744 6.5 4.56869 6.5 4.49994 6.5C3.70429 6.5 2.94123 6.81607 2.37862 7.37868C1.81601 7.94129 1.49994 8.70435 1.49994 9.5C1.49994 10.2957 1.81601 11.0587 2.37862 11.6213C2.94123 12.1839 3.70429 12.5 4.49994 12.5H5.99994C6.13255 12.5 6.25973 12.5527 6.3535 12.6465C6.44726 12.7402 6.49994 12.8674 6.49994 13C6.49994 13.1326 6.44726 13.2598 6.3535 13.3536C6.25973 13.4473 6.13255 13.5 5.99994 13.5H4.49994C3.95005 13.5001 3.40604 13.3869 2.90189 13.1673C2.39773 12.9478 1.94426 12.6266 1.5698 12.2239C1.19534 11.8212 0.907927 11.3456 0.725516 10.8269C0.543105 10.3081 0.469613 9.75735 0.509629 9.20891C0.549646 8.66048 0.702312 8.12619 0.958093 7.63941C1.21387 7.15263 1.56727 6.72381 1.99622 6.37975C2.42517 6.03568 2.92046 5.78375 3.45114 5.6397C3.98183 5.49564 4.53652 5.46256 5.08057 5.5425C5.63457 4.43448 6.54641 3.54592 7.66839 3.02077C8.79038 2.49562 10.0568 2.36463 11.2625 2.64901C12.4682 2.93339 13.5427 3.61649 14.3117 4.58766C15.0808 5.55883 15.4995 6.7612 15.4999 8ZM9.85369 7.64625C9.80726 7.59976 9.75211 7.56289 9.69141 7.53772C9.63071 7.51256 9.56565 7.49961 9.49994 7.49961C9.43423 7.49961 9.36917 7.51256 9.30847 7.53772C9.24777 7.56289 9.19263 7.59976 9.14619 7.64625L7.14619 9.64625C7.09974 9.69271 7.06289 9.74786 7.03775 9.80856C7.0126 9.86925 6.99966 9.93431 6.99966 10C6.99966 10.0657 7.0126 10.1308 7.03775 10.1915C7.06289 10.2521 7.09974 10.3073 7.14619 10.3538C7.24001 10.4476 7.36726 10.5003 7.49994 10.5003C7.56564 10.5003 7.63069 10.4873 7.69139 10.4622C7.75209 10.4371 7.80724 10.4002 7.85369 10.3538L8.99994 9.20688V13C8.99994 13.1326 9.05262 13.2598 9.14639 13.3536C9.24016 13.4473 9.36733 13.5 9.49994 13.5C9.63255 13.5 9.75973 13.4473 9.8535 13.3536C9.94726 13.2598 9.99994 13.1326 9.99994 13V9.20688L11.1462 10.3538C11.1926 10.4002 11.2478 10.4371 11.3085 10.4622C11.3692 10.4873 11.4342 10.5003 11.4999 10.5003C11.5656 10.5003 11.6307 10.4873 11.6914 10.4622C11.7521 10.4371 11.8072 10.4002 11.8537 10.3538C11.9001 10.3073 11.937 10.2521 11.9621 10.1915C11.9873 10.1308 12.0002 10.0657 12.0002 10C12.0002 9.93431 11.9873 9.86925 11.9621 9.80856C11.937 9.74786 11.9001 9.69271 11.8537 9.64625L9.85369 7.64625Z"
                                fill="currentColor"
                            />
                        </svg>
                    </div>
                </div>

                <div className="mt-6 rounded-[16px] bg-white p-4 shadow-md dark:bg-black">
                    <div className=" flex w-full border-b  ">
                        {tabdata.map((item, i) => (
                            <button
                                type="button"
                                key={i}
                                onClick={() => {
                                    push(`${path}?tab=${item.param}`);
                                }}
                                className={`flex translate-y-0.5 gap-2 border-b p-3 hover:border-primary hover:text-primary ${tab === item.param && 'border-primary text-primary'}`}
                            >
                                {/* {item.svg} */}
                                <p>{item.name}</p>
                            </button>
                        ))}
                    </div>
                    {tab === 'auth' && (
                        <div className="mt-4 md:mt-8 ">
                            <h2 className="text-[20px] dark:text-dark-light">Get Smartbooks bills and Invoices</h2>
                            <p className="mt-2 max-w-[600px]  text-[#71717A]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>

                            <h2 className="mt-10 text-[20px] dark:text-dark-light">Export Smartbooks bills and Invoices</h2>
                            <p className="mt-2 max-w-[600px]  text-[#71717A]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>

                            <h2 className="mt-10 text-[20px] dark:text-dark-light">Bring Smartbooks data to your app</h2>
                            <p className="mt-2 max-w-[600px]  text-[#71717A]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                        </div>
                    )}
                    {tab === 'partnership' && (
                        <div className="mt-4 grid gap-5 px-4 md:mt-8">
                            <h2 className="text-[20px]">Workflows</h2>

                            {config.map((item, i) => (
                                <div className="flex items-center justify-between rounded-[6px] border p-2" key={i}>
                                    <div className="flex gap-2">
                                        {flowarrow}

                                        <h2 className="font-semibold">{item}</h2>
                                    </div>

                                    <label className="relative mt-1 h-6 w-12">
                                        <input type="checkbox" className="custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0" id="custom_switch_checkbox1" />
                                        <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                                    </label>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdfinConfigure;
