'use client';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import current_company_hook from '@/books-utilities/context/current_company_states';
import company_taxes_hook from '@/books-utilities/utils/hooks/company_taxes';
import Global_listing_table from '@/books-utilities/components/global/global_custom_tables/Global_listing_table';
import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';
import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';
import IconEdit from '@/components/icon/icon-edit';
import IconTrash from '@/components/icon/icon-trash';
import IconNotesEdit from '@/components/icon/icon-notes-edit';
import IconPencilPaper from '@/components/icon/icon-pencil-paper';
import IconInfoCircle from '@/components/icon/icon-info-circle';
import DeleteTax from '@/books-utilities/components/tax/delete/DeleteTax';

const VATRates = () => {
    const taxes = company_taxes_hook();
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const HeadRowData = [
        { accessor: 'name', title: 'VAT Name', sortable: true },
        { accessor: 'value', title: 'Rate%' },
        { accessor: 'action', title: 'Action' },
    ];

    console.log(taxes)

    if (!taxes || taxes?.length == 0) {
        return null;
    }

    const table_list = taxes?.map((obj) => {
        obj.action = (
            <div className="dropdown" onClick={(e) => e.stopPropagation()}>
                <Dropdown
                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                    btnClassName="btn p-0 rounded-none border-0 shadow-none dropdown-toggle text-black dark:text-white-dark hover:text-primary dark:hover:text-primary"
                    button={<IconHorizontalDots className="h-6 w-6 rotate-90" />}
                >
                    <ul className="!min-w-[170px]">
                        <li>
                            <DeleteTax taxinfo={obj} />
                        </li>
                        <li>
                            <button type="button">
                                <IconInfoCircle className="mr-2" />
                                Mark as inactive
                            </button>
                        </li>
                        {/* <li>
                            <button type="button ">
                                <IconEdit className="mr-2" /> Edit
                            </button>
                        </li> */}
                    </ul>
                </Dropdown>
            </div>
        );

        return obj;
    });

    return (
        <div className="p-3">
            <Global_listing_table
                HeadRowData={HeadRowData}
                rowData={table_list}
                initial_sort_by={'date'}
                onRowClick_fn={() => {
                    console.log('row click');
                }}
                hideSelectCheckbox={true}
            />
        </div>
    );
};

export default VATRates;
