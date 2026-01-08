import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useRouter } from 'next/navigation';

const ListView = ({ sortedList }) => {
    const { push } = useRouter();
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

    // Initialize sort status with default column and direction
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'name',
        direction: 'asc',
    });

    // Apply sorting based on sortStatus whenever it changes
    const sortedData = sortBy(sortedList, sortStatus.columnAccessor);
    const sortedAndPagedData = sortStatus.direction === 'desc' ? sortedData.reverse() : sortedData;

    // Reset to page 1 on page size change
    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <div className="panel mt-6">
            <div className="datatables">
                <DataTable
                    highlightOnHover
                    className="table-hover whitespace-nowrap"
                    records={sortedAndPagedData}
                    columns={[
                        {
                            accessor: 'name',
                            title: 'Name',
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
                            accessor: 'intigration',
                            title: 'Authentication',
                            render: ({ intigration }) =>
                                intigration && intigration.length > 0 ? (
                                    <div className="flex items-center gap-2">
                                        {intigration.map((item) => (
                                            <div className="w-fit rounded-md bg-primary bg-opacity-10 p-2 text-primary">{item}</div>
                                        ))}
                                    </div>
                                ) : (
                                    'N/A'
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
                    onRowClick={(record) => push(`/sync/integrations/${record.slug}`)}
                />
            </div>
        </div>
    );
};

export default ListView;
