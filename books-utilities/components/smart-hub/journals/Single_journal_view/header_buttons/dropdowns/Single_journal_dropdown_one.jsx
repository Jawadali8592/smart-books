'use client';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import { three_dots_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import main_url_hook from '@/books-utilities/context/main_url_states';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { manual_journals_page_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { get_expense_api_path, manual_journals_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Dropdown from '@/components/dropdown';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import IconTrash from '@/components/icon/icon-trash';
import IconTrashLines from '@/components/icon/icon-trash-lines';

const Single_journal_dropdown_one = ({ journal }) => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const router = useRouter();
    const { main_url } = main_url_hook();
    const { start_routing } = custom_router_hook();

    let journal_id = journal?.id;

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            toast.success(`Your journal is deleted`);
            const path = main_url + manual_journals_page_path;
            start_routing(path, 'replace');
            router.refresh();
        },
    });

    const delete_expense = async () => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${manual_journals_api_path}${`/${journal_id}`}`,
        });
    };

 
    return (
        <>
            <div>
                <Dynamic_btn text={'Delete'} icon={<IconTrashLines/>} onClick={() => delete_expense()} loading={mutation.isPending} disabled={mutation.isPending} className="bg-transparent flex items-center gap-2 justify-center h-full" />
            </div>
        </>
    );
};

export default Single_journal_dropdown_one;
