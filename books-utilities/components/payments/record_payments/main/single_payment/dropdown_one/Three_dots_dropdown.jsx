'use client';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import { three_dots_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { record_payments_path } from '@/books-utilities/links/ALL_links';
import main_url_hook from '@/books-utilities/context/main_url_states';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { delete_single_record_payment } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React, { useRef, useState } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';
import { toast } from 'sonner';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';

const Three_dots_dropdown = ({ payment }) => {
    const { start_routing } = custom_router_hook();
    const [open, setopen] = useState(false);
    var divref = useRef(null);
    const router = useRouter();
    const { main_url } = main_url_hook();

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            router.refresh();
            toast.success(`Your payment is deleted`);
            const path = main_url + record_payments_path;
            start_routing(path, 'push');

            // replace(`/app/${data?.company_id}/home`);
        },
    });
    const pay_id = payment?.id || undefined;
    // const pay_id = "12345678";
    async function delete_payment() {
        // console.log(pay_id)
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${delete_single_record_payment}${`/${pay_id}`}`,
        });
    }

    return (
        <>
            <div className="m-1 mx-1 flex cursor-pointer items-center justify-start p-1">
                <div ref={divref} className="relative">
                    <i
                        onClick={() => {
                            setopen(!open);
                        }}
                        className="mr-1 flex w-[30px] cursor-pointer dark:text-dark-light justify-center p-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="4" height="16" fill="none" viewBox="0 0 4 16">
                            <path fill="currentColor" d="M1.652 3.195a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"></path>
                        </svg>
                    </i>
                    <div
                        // id={index}
                        className={`absolute right-0 z-10 overflow-hidden shadow-md ${open ? 'max-h-52' : 'max-h-0'}`}
                    >
                        <div
                            //   id={index}
                            className=" right-0 top-7 grid w-32 gap-2.5 rounded-[6px] dark:bg-dark bg-white p-2"
                        >
                            <Dynamic_btn
                                loading={mutation.isPending}
                                disabled={mutation.isPending}
                                onClick={() => {
                                    delete_payment();
                                }}
                                className={'group flex w-[100%]  rounded-[7px]     p-2.5 px-3  text-start   hover:bg-primary hover:text-white'}
                                text={'Delete'}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <OutsideClickHandler
                onOutsideClick={(event) => {
                    if (
                        open == true &&
                        // searchref.current != event.target &&
                        // divref2.current != event.target &&
                        // event.target.id != "option" &&
                        !divref.current.contains(event.target)
                    ) {
                        setopen(false);
                    }
                }}
            ></OutsideClickHandler>
        </>
    );
};

export default Three_dots_dropdown;
