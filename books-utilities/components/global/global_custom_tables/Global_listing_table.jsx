'use client';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import sortBy from 'lodash/sortBy';
import SelectedRows_states from '@/books-utilities/context/SelectedRows_states';
import IconFile from '@/components/icon/icon-file';
import IconPrinter from '@/components/icon/icon-printer';
import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';
import { ToggleExportListings } from '@/store/themeConfigSlice';
import { useDispatch } from 'react-redux';

import listingsData_global_state from '@/books-utilities/context/ListingsDataHook';

const Global_listing_table = ({ HeadRowData, rowData, initial_sort_by, onRowClick_fn, hideSelectCheckbox, ApplyPagination, totalCount, multiSelect = false }) => {
    // Ref to track first render
    const dispatch = useDispatch();
    const { setListingsData } = listingsData_global_state();
    const isFirstRender = useRef(true);
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const isExportListings = useSelector((state) => state.themeConfig.exportListings);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, initial_sort_by));
    const [recordsData, setRecordsData] = useState(initialRecords);

    const [selectedRecords, setSelectedRecords] = useState([]);
    const { selectedRows, setSelectedRows } = SelectedRows_states();

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState({
        columnAccessor: initial_sort_by,
        direction: 'asc',
    });

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        setInitialRecords(sortBy(rowData, initial_sort_by));
    }, [rowData]);

    useMemo(() => {
        if (multiSelect) {
            const array = [...selectedRecords];
            const ids = array.map((obj) => obj?.id);
            setSelectedRows(ids);
        }
    }, [selectedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        if (ApplyPagination) {
            setRecordsData([...initialRecords]);
        } else {
            setRecordsData([...initialRecords.slice(from, to)]);
        }
    }, [page, pageSize, initialRecords]);

    // if page changes /////////////////////////
    const pageChangefn = (page) => {
        setPage(page);
        if (ApplyPagination) {
            let obj = { page: page, perPage: pageSize };
            ApplyPagination(obj);
        }
    };

    const pageChangeSizefn = (size) => {
        setPageSize(size);
        if (ApplyPagination) {
            let obj = { page: 1, perPage: size };
            ApplyPagination(obj);
        }
    };

    // useEffect(() => {
    //     setInitialRecords(() => {
    //         return rowData.filter((item) => {
    //             return (
    //                 item.id.toString().includes(search.toLowerCase()) ||
    //                 item.firstName.toLowerCase().includes(search.toLowerCase()) ||
    //                 item.lastName.toLowerCase().includes(search.toLowerCase()) ||
    //                 item.email.toLowerCase().includes(search.toLowerCase()) ||
    //                 item.phone.toLowerCase().includes(search.toLowerCase())
    //             );
    //         });
    //     });
    // }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
    }, [sortStatus]);

    // console.log(HeadRowData);

    useEffect(() => {
        if (recordsData && recordsData?.length > 0 && HeadRowData) {
            let payload = { HeadRowData, recordsData };
            setListingsData(payload);
        }
    }, [recordsData]);

    return (
        <div className="relative mt-2">
            <div className="datatables">
                <DataTable
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    onRowClick={(obj, index) => {
                        onRowClick_fn(obj, index);
                    }}
                    columns={HeadRowData}
                    highlightOnHover
                    totalRecords={totalCount || initialRecords.length}
                    recordsPerPage={pageSize}
                    page={page}
                    onPageChange={(p) => pageChangefn(p)}
                    recordsPerPageOptions={PAGE_SIZES}
                    onRecordsPerPageChange={(size) => pageChangeSizefn(size)}
                    sortStatus={sortStatus}
                    onSortStatusChange={setSortStatus}
                    selectedRecords={hideSelectCheckbox ? null : selectedRecords}
                    onSelectedRecordsChange={hideSelectCheckbox ? null : setSelectedRecords}
                    minHeight={200}
                    paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
                />
            </div>
        </div>
    );
};

export default Global_listing_table;
