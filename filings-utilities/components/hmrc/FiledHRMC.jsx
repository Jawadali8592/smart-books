'use client';
import IconSearch from '@/components/icon/icon-search';
import IconXCircle from '@/components/icon/icon-x-circle';
import LinkGoToSvg from '@/components/icon/LinkGoToSvg';
// import GoToProfile from '@/sync-utils/svg/GoToProfile';
import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import SortSvg from './svg/SortSvg';
import PauseSvg from './svg/PauseSvg';
import FilterSvg from './svg/FilterSvg';

import List_vat_returns from './VatFilings/vat_returns/list_vat_returns/List_vat_returns';

const FiledHRMC = () => {
    return (
        <div className='bg-white shadow-sm dark:bg-black p-4'>
            <List_vat_returns query_filters={{ filed: true }} />
        </div>
    );
};

export default FiledHRMC;
