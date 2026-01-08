'use client';
import { DropDownDownArrowwhite } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Dropdown2 from '@/components/dropdown2';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import CopySvg from '../svg/CopySvg';
import DetailsSvg from '../svg/DetailsSvg';
import CrossSvg from '../svg/CrossSvg';

export default function Connections() {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

    // Initialize sort status with default column and direction
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'name',
        direction: 'asc',
    });

    const list = [
        {
            logo: '/books/assets/images/sync/synclogo1.webp',
            name: 'Twilio',
            para: 'Smartbooks is an accounting software package developed and marketed by Intuit. ',
            filters: ['HR'],
            isrecent: true,
            ispopular: true,
            intigration: ['API Key'],
            slug: 'twilio',
        },

        {
            logo: '/books/assets/images/sync/synclogo2.webp',
            name: 'Adfin',
            para: 'BigCommerce is a leading e-commerce software platform that provides startups and established companies',
            filters: ['Featured', 'Marketing', 'CRM', 'HR'],
            isrecent: true,
            ispopular: false,
            intigration: ['API Key'],
            slug: 'adfin',
        },
        {
            logo: '/books/assets/images/sync/synclogo3.webp',
            name: 'Yay',
            para: "Make smarter, faster decisions using the world's most deployed cloud ERP solution.",
            isrecent: false,
            ispopular: true,
            intigration: ['OAuth 2'],
            slug: 'yay',
        },
        {
            logo: '/books/assets/images/sync/synclogo4.webp',
            name: 'ycloud',
            para: "Make smarter, faster decisions using the world's most deployed cloud ERP solution.",
            filters: ['HR'],
            isrecent: true,
            ispopular: true,
            intigration: ['OAuth 2'],
            slug: 'ycloud',
        },
    ];

    // Apply sorting based on sortStatus whenever it changes
    const sortedData = sortBy(list, sortStatus.columnAccessor);
    const sortedAndPagedData = sortStatus.direction === 'desc' ? sortedData.reverse() : sortedData;

    // Reset to page 1 on page size change
    useEffect(() => {
        setPage(1);
    }, [pageSize]);
    return (
        <div className="w-full">
            <div className="flex w-full items-center justify-between rounded-md border bg-white  p-5 dark:border-white dark:bg-black">
                <div>
                    <h2 className="text-[16px] font-bold md:text-[18px]">Connections</h2>
                    <p className="mt-3 opacity-50">Integrations between your users' accounts and third-party platforms</p>
                </div>
                <div className="flex items-center justify-end gap-4">
                    <Dropdown2
                        button={
                            <button className="btn btn-primary w-fit !gap-3" type="button">
                                Action {DropDownDownArrowwhite}
                            </button>
                        }
                    >
                        <ul className="grid gap-2 bg-white p-4 dark:bg-black">
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">Embed Authorization Component</div>
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">Activate all</div>
                            <div className="flex cursor-pointer items-center justify-start gap-2 p-2 hover:bg-primary hover:bg-opacity-10">
                                Copy active to Production environment <CopySvg />{' '}
                            </div>
                            <div className="flex cursor-pointer items-center justify-start gap-2 p-2 hover:bg-primary hover:bg-opacity-10">
                                Copy active to saanwal environment <CopySvg />{' '}
                            </div>
                        </ul>
                    </Dropdown2>
                    <Dropdown2
                        button={
                            <button className="btn btn-primary w-fit !gap-3" type="button">
                                ENV: SANDBOX {DropDownDownArrowwhite}
                            </button>
                        }
                    >
                        <ul className="grid gap-2 bg-white p-4 dark:bg-black">
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">
                                {' '}
                                <input type="radio" /> Production
                            </div>
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">
                                {' '}
                                <input type="radio" /> Sandbox
                            </div>
                            <div className="cursor-pointer p-2 hover:bg-primary hover:bg-opacity-10">
                                {' '}
                                <input type="radio" /> Saanwal
                            </div>
                        </ul>
                    </Dropdown2>
                </div>
            </div>
            <div className="my-3 md:my-6">
                <input type="text" placeholder="Search ID, Integration, Categories, Created, External ID..." className="w-full rounded-md border bg-white p-2 px-4 dark:bg-black" />
            </div>
            <div className="datatables">
                <DataTable
                    highlightOnHover
                    className="table-hover whitespace-nowrap"
                    records={sortedAndPagedData}
                    columns={[
                        {
                            accessor: 'id',
                            title: 'ID:',
                            sortable: true,
                            render: () => '671bc89155c8979bbf0c0c',
                        },
                        {
                            accessor: 'name',
                            title: 'Integration',
                            sortable: true,
                            render: ({ name, logo }) => (
                                <div className="flex w-max items-center">
                                    <img className="h-9 w-9 rounded-full object-cover ltr:mr-2 rtl:ml-2" src={logo} alt={`${name} logo`} />
                                    <div>{name}</div>
                                </div>
                            ),
                        },
                        {
                            accessor: 'filters',
                            title: 'Status',
                            render: ({ filters }) =>
                                filters && filters.length > 0 ? filters[0] === 'Featured' && <div className="w-fit rounded-md bg-primary bg-opacity-10 p-2 text-primary">{filters[0]}</div> : '',
                        },
                        {
                            accessor: 'filters',
                            title: 'Category',
                            render: ({ filters }) =>
                                filters && filters.length > 0 ? (
                                    <div className="flex items-center gap-2">
                                        {filters.map((item) => (
                                            <div className="w-fit rounded-md bg-primary bg-opacity-10 p-2 text-primary">{item}</div>
                                        ))}
                                    </div>
                                ) : (
                                    ''
                                ),
                        },

                        {
                            accessor: 'created',
                            title: 'Created',
                            render: () => 'Oct 22, 2024',
                        },
                        {
                            accessor: 'externalid',
                            title: 'External ID',
                            render: () => '-',
                        },
                        {
                            accessor: 'action',
                            title: '',
                            render: () => (
                                <div className="flex items-center justify-center gap-3 text-black dark:text-gray-500">
                                    <CrossSvg /> <DetailsSvg />
                                </div>
                            ),
                        },
                    ]}
                    totalRecords={sortedAndPagedData.length}
                    recordsPerPage={pageSize}
                    page={page}
                    onPageChange={(p) => setPage(p)}
                    recordsPerPageOptions={PAGE_SIZES}
                    onRecordsPerPageChange={setPageSize}
                    sortStatus={sortStatus}
                    onSortStatusChange={setSortStatus}
                    minHeight={200}
                    paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                />
            </div>
        </div>
    );
}
