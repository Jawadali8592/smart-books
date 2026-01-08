'use client';
import { DropDownDownArrowwhite } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Dropdown from '@/components/dropdown';
import IconSearch from '@/components/icon/icon-search';
import IconXCircle from '@/components/icon/icon-x-circle';
import React, { useState } from 'react';
import Integrations from './Integrations';

export const all = [
    'All',
    'Accounting',
    'ATS',
    'Authentication',
    'Call Center',
    'Commerce',
    'CRM',
    'Enrichment',
    'GenAI',
    'HR',
    'KMS',
    'Marketing',
    'Messaging',
    'Passthrough',
    'Payment',
    'Storage',
    'Tasks',
    'Ticketing',
];

export const filters = ['New', 'Active', 'Inactive', 'Featured', 'Tested Recently', 'OAuth 2', 'API Key/Token'];
export const sort = ['Name', 'Recent', 'Popularity'];
export const layout = ['Grid', 'List'];

export default function Filters({
    activeStatus
}) {
    const [selectedOptions, setSelectedOptions] = useState<string>('All'); // Default selection
    const [selectedFilter, setSelectedFilter] = useState<string[]>([]);
    const [selectedSort, setSelectedSort] = useState<string>('Name'); // Default sorting option
    const [selectedLayout, setSelectedLayout] = useState<string>('Grid'); // Default layout option

 

    return (
        <>
        
            <Integrations activeStatus={activeStatus} selectedLayout={selectedLayout} selectedSort={selectedSort} selectedFilter={selectedFilter} selectedOptions={selectedOptions} />
        </>
    );
}
