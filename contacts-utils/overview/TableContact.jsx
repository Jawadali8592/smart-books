'use client';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';

const TableContact = ({ contactInfo }) => {
    const rowData = [
        {
            currency: `${contactInfo?.organizationCurrency}`,
            recievables: `${getCurrencySymbol(contactInfo?.organizationCurrency) || ''} ${contactInfo?.OutstandingRecievables || 0}`,
            credits: `${getCurrencySymbol(contactInfo?.organizationCurrency) || ''} ${
                Number(contactInfo?.customerCredits?.total_remaining_credits_amount || 0) + Number(contactInfo?.customerCredits?.total_over_payments_amount || 0)
            }`,
        },
    ];
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const initialRecords = rowData.slice(0, pageSize);
    const [recordsData, setRecordsData] = useState(initialRecords);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(rowData.slice(from, to));
    }, [page, pageSize]);

    return (
        <div className=" mt-6">
            <h5 className="mb-5 text-lg font-semibold dark:text-white-light ">Receivables</h5>
            <div className="datatables">
                <DataTable
                    noRecordsText="No results match your search query"
                    highlightOnHover
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    columns={[{ accessor: 'currency' }, { accessor: 'recievables',title:'Outstanding Receivables' }, { accessor: 'credits',title:'Unused Credits' }]}
                    // totalRecords={rowData.length}
                    // recordsPerPage={pageSize}
                    // page={page}
                    // onPageChange={(p) => setPage(p)}
                    // recordsPerPageOptions={PAGE_SIZES}
                    // onRecordsPerPageChange={setPageSize}
                    minHeight={100}
                    // paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
                />
            </div>
            <button type="button" className="btn btn-primary">
                Enter Opening Balance
            </button>
        </div>
    );
};

export default TableContact;
