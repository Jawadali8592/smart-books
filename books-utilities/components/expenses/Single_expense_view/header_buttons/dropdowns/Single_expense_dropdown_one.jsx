'use client';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import { three_dots_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { expenses_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { get_expense_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Dropdown from '@/components/dropdown';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';

const Single_expense_dropdown_one = ({ expense }) => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const router = useRouter();
    const { start_routing } = custom_router_hook();
    const { main_url } = main_url_hook();

    let expense_id = expense?.id;

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            toast.success(`Your expense is deleted`);
            const path = main_url + expenses_path;
            start_routing(path, 'replace');
            router.refresh();
        },
    });

    const delete_expense = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${get_expense_api_path}${`/${expense_id}`}`,
        });
    };

    const buttons_list = [
        {
            name: 'Delete',
            fn: () => delete_expense(),
        },
    ];
    return (
        <>
            {mutation.isPending ? (
                <WheelLoaderIcon />
            ) : (
                <div className="dropdown">
                    <Dropdown
                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                        btnClassName="btn px-2 rounded-none border-0 dark:text-dark-light shadow-none dropdown-toggle text-black dark:text-white-dark hover:text-primary dark:hover:text-primary"
                        button={ <svg xmlns="http://www.w3.org/2000/svg" width="4" height="16" fill="none" viewBox="0 0 4 16">
        <path fill="currentColor" d="M1.652 3.195a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"></path>
    </svg>}
                    >
                        <ul className="!min-w-[170px]">
                            {buttons_list?.map((obj) => {
                                return (
                                    <>
                                    <li className='rounded-[6px] group  hover:bg-primary'>
                                            <button className=' group-hover:text-white dark:text-dark-light' onClick={obj.fn} type="button">
                                                {obj.name}
                                            </button>
                                        </li>
                                    </>
                                );
                            })}
                        </ul>
                    </Dropdown>
                </div>
            )}
        </>
    );
};

export default Single_expense_dropdown_one;
