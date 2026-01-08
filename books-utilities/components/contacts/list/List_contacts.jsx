'use client';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import Global_listing_table from '../../global/global_custom_tables/Global_listing_table';
import { contacts_path } from '@/books-utilities/links/ALL_links';
import Image from 'next/image';
import IconEye from '@/components/icon/icon-eye';
import DynamicLinkCover from '../../global/Link_component/DynamicLinkCover';
import DeleteContact from '../delete/DeleteContact';
import NoContactsMsg from './NoContactsMsg';
import useContactModule from '@/store/module-hooks/ContactAccess';
import custom_router_hook from '@/books-utilities/context/custom_router';

const List_contacts = ({ list_contacts, totalCount }) => {
    const searchParams = useSearchParams();
    const { start_routing } = custom_router_hook();

    const current = new URLSearchParams(Array.from(searchParams.entries()));

    const pathname = usePathname();
    const router = useRouter();
    var isDelete = useContactModule('delete_customer');
    var isView = useContactModule('view_customer');
    const { main_url } = main_url_hook();

    const [HeadRowData, setHeadRowData] = useState([
        { accessor: 'name', title: 'Name', sortable: true },
        { accessor: 'cusID', title: 'Contact ID' },
        { accessor: 'email', title: 'Email' },
        {
            accessor: 'status',
            title: 'Status',
            render: (status) => <div className="badge w-fit bg-success shadow-md">Active</div>,
        },
        { accessor: 'countryFlag', title: 'Country' },
        { accessor: 'contact_type', title: 'Type' },
        { accessor: 'actions', title: 'Actions' },
    ]);

    useEffect(() => {
        if (!isDelete && !isView) {
            setHeadRowData((prevData) => prevData.filter((item) => item.accessor !== 'actions'));
        } else {
            setHeadRowData((prevData) => {
                if (!prevData.some((item) => item.accessor === 'actions')) {
                    return [...prevData, { accessor: 'actions', title: 'Actions' }];
                }
                return prevData;
            });
        }
    }, [isDelete, isView]);

    const list = list_contacts || [];

    const table_list = list?.map((obj, index) => {
        obj.name = (
            <>
                <div className="flex items-center ">{obj.name}</div>
            </>
        );
        obj.countryFlag = (
            <>
                <Image id="option" src={`https://hatscripts.github.io/circle-flags/flags/${obj?.country?.toLowerCase()}.svg`} width={'20'} height={'20'} alt="img" />
            </>
        );

        obj.actions = (
            <>
                <div className=" flex w-max items-center gap-4 text-center">
                    {isView && (
                        <DynamicLinkCover link={`${main_url}${contacts_path}/${obj?.id}/overview`} className={'flex hover:text-primary'}>
                            <IconEye />
                        </DynamicLinkCover>
                    )}

                    {isDelete && <DeleteContact contactInfo={obj} />}
                </div>
            </>
        );

        return obj;
    });

    async function onRowClick_fn(obj, index) {
        // if (obj?.id) {
        //     const path = main_url + contacts_path + `/${obj.id}`;
        //     start_routing(path, 'push');
        // }
    }

    const ApplyPagination = useCallback((obj) => {
        // console.log(obj);
        let { page, perPage } = obj;
        current.set('page', page);
        current.set('perPage', perPage);
        const search = current.toString();
        const query = search ? `?${search}` : '';
        let newUrl = `${pathname}${query}`;
        start_routing(newUrl, 'push');
    }, []);

    if (list_contacts?.length == 0) {
        return (
            <>
                <NoContactsMsg />
            </>
        );
    }

    return (
        <>
            <div className="w-full border-slate-300">
                <>
                    <Global_listing_table
                        HeadRowData={HeadRowData}
                        rowData={table_list}
                        initial_sort_by={'name'}
                        onRowClick_fn={onRowClick_fn}
                        ApplyPagination={(obj) => {
                            ApplyPagination(obj);
                        }}
                        totalCount={totalCount}
                    />
                </>
            </div>
        </>
    );
};

export default List_contacts;
