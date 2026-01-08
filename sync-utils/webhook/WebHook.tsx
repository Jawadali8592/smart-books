import { DropDownDownArrowwhite } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Dropdown2 from '@/components/dropdown2';
import { PlusIconSvgWhite } from '@/components/GlobalSvg';
import Link from 'next/link';
import React, { useRef } from 'react';
import CopySvg from '../svg/CopySvg';

export default function WebHook() {
    const signatureRef = useRef<HTMLInputElement>(null);

    const copyToClipboard = () => {
        if (signatureRef.current) {
            navigator.clipboard
                .writeText(signatureRef.current.value)

                .catch((err) => console.error('Failed to copy text: ', err));
        }
    };

    const reload = (
        <svg height="21" width="20" fill="none" viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M10.0674 2.60157C6.07243 2.60157 2.7891 5.65407 2.4691 9.54574H1.66826C1.54436 9.54568 1.42323 9.58245 1.32027 9.65138C1.2173 9.72032 1.13715 9.8183 1.09 9.93288C1.04284 10.0475 1.03081 10.1735 1.05543 10.2949C1.08005 10.4164 1.14021 10.5277 1.22826 10.6149L2.62826 12.0032C2.74531 12.1193 2.90345 12.1844 3.06826 12.1844C3.23307 12.1844 3.39122 12.1193 3.50826 12.0032L4.90826 10.6149C4.99632 10.5277 5.05648 10.4164 5.0811 10.2949C5.10572 10.1735 5.09368 10.0475 5.04653 9.93288C4.99937 9.8183 4.91922 9.72032 4.81626 9.65138C4.7133 9.58245 4.59217 9.54568 4.46826 9.54574H3.7241C4.04076 6.35324 6.75576 3.85157 10.0674 3.85157C11.1593 3.84946 12.2334 4.12745 13.1871 4.65896C14.1409 5.19047 14.9424 5.95774 15.5149 6.8874C15.5568 6.95954 15.6127 7.02257 15.6794 7.07276C15.746 7.12295 15.822 7.15929 15.9029 7.17965C15.9838 7.2 16.068 7.20395 16.1504 7.19126C16.2329 7.17858 16.312 7.14952 16.383 7.10579C16.4541 7.06206 16.5156 7.00455 16.5641 6.93665C16.6126 6.86876 16.6469 6.79184 16.6652 6.71044C16.6835 6.62905 16.6853 6.54482 16.6705 6.46272C16.6557 6.38061 16.6246 6.3023 16.5791 6.2324C15.8948 5.12108 14.9369 4.20378 13.7971 3.56813C12.6572 2.93247 11.3726 2.59969 10.0674 2.60157ZM17.3691 9.44907C17.2521 9.33355 17.0943 9.26877 16.9299 9.26877C16.7655 9.26877 16.6077 9.33355 16.4908 9.44907L15.0849 10.8374C14.9966 10.9245 14.9362 11.0359 14.9114 11.1574C14.8866 11.2789 14.8985 11.405 14.9456 11.5197C14.9927 11.6344 15.0728 11.7326 15.1758 11.8016C15.2789 11.8706 15.4001 11.9075 15.5241 11.9074H16.2733C15.9549 15.0991 13.2308 17.6016 9.90326 17.6016C8.80801 17.6044 7.73025 17.3268 6.77262 16.7953C5.81499 16.2637 5.00936 15.4959 4.43243 14.5649C4.38931 14.495 4.33286 14.4343 4.26628 14.3863C4.19971 14.3382 4.12432 14.3038 4.04442 14.2848C3.96452 14.2659 3.88168 14.2629 3.80063 14.276C3.71957 14.2891 3.64189 14.318 3.57201 14.3612C3.4309 14.4482 3.33015 14.5878 3.29194 14.7492C3.25373 14.9105 3.28118 15.0805 3.36826 15.2216C4.05723 16.334 5.01946 17.2516 6.16335 17.887C7.30725 18.5224 8.59474 18.8545 9.90326 18.8516C13.9099 18.8516 17.2074 15.8016 17.5283 11.9074H18.3349C18.4589 11.9075 18.5802 11.8706 18.6832 11.8016C18.7862 11.7326 18.8663 11.6344 18.9134 11.5197C18.9605 11.405 18.9724 11.2789 18.9476 11.1574C18.9228 11.0359 18.8624 10.9245 18.7741 10.8374L17.3691 9.44907Z"
                fill="black"
            />
        </svg>
    );
    return (
        <div className="mt-4 grid w-full grid-cols-1 items-center justify-center gap-5 md:mt-8">
            {/* First Card */}
            <div className="flex w-full flex-wrap items-center  justify-center gap-5 rounded-md border bg-white p-5 text-center dark:border-white dark:bg-black lg:flex-nowrap lg:justify-between lg:text-left">
                <div>
                    <h2 className="text-[16px] font-bold md:text-[18px] ">Merge webhooks</h2>
                    <p className="mt-3 opacity-50">Trigger POST requests to a specified URL when you want to be notified of a change in your integrations</p>
                </div>
                <div className="flex  flex-wrap items-center justify-center gap-4 md:flex-nowrap lg:justify-end">
                    <button className="btn btn-primary w-fit !gap-3 whitespace-nowrap" type="button">
                        Webhooks docs
                    </button>
                    <Dropdown2
                        button={
                            <button className="btn btn-primary w-fit !gap-3 whitespace-nowrap" type="button">
                                ENV: SANDBOX {DropDownDownArrowwhite}
                            </button>
                        }
                    >
                        <ul className="grid gap-2 bg-white p-4 dark:bg-black">
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">
                                <input type="radio" /> Production
                            </div>
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">
                                <input type="radio" /> Sandbox
                            </div>
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">
                                <input type="radio" /> Saanwal
                            </div>
                        </ul>
                    </Dropdown2>
                </div>
            </div>

            {/* Webhooks Card */}
            <div className="w-full rounded-md border bg-white p-5 dark:border-white dark:bg-black">
                <div className="flex flex-wrap items-center justify-center gap-4 xs:flex-nowrap xs:justify-between">
                    <div>
                        <h2 className="text-[16px] font-bold md:text-[18px]">webhooks</h2>
                    </div>
                    <div className="flex items-center justify-end gap-4">
                        <button className="btn btn-primary w-fit !gap-3" type="button">
                            {PlusIconSvgWhite} Webhooks docs
                        </button>
                    </div>
                </div>
                <div className="mt-4 flex h-full min-h-52 items-center justify-center border-t p-5">
                    <p className="text-[20px] font-semibold opacity-50 md:text-[24px]">No webhooks</p>
                </div>
            </div>

            {/* Security Signature Card */}
            <div className="w-full rounded-md border bg-white p-5 dark:border-white dark:bg-black">
                <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-between">
                    <div>
                        <h2 className="text-[16px] font-bold md:text-[18px]">Security signature</h2>
                    </div>
                    <div className="flex items-center justify-end gap-4">
                        <Link href="#" className="text-[16px] font-semibold text-primary md:text-[18px]">
                            Learn about webhook security
                        </Link>
                    </div>
                </div>
                <div className="mt-4 h-full border-t p-5">
                    <p className="text-[16px] font-semibold md:text-[18px]">
                        Important: <span className="opacity-50"> Your API should verify incoming POST requests with this signature for authenticity</span>
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-4 rounded-md border bg-white p-2 opacity-50 dark:bg-black lg:w-[70%]">
                        <input ref={signatureRef} type="text" value="g0mRko9plSooN4j4tdBZiPOX_4NSwXrTnZAEFIcElcE9IFeutETJHi_6FEA" disabled className="w-full bg-none outline-none" />
                        <div className="flex items-center gap-3">
                            <div onClick={copyToClipboard}>
                                <CopySvg className="cursor-pointer" />
                            </div>
                            {reload}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
