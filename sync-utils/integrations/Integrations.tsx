import React from 'react';
import GridVeiw from './GridVeiw';
import ListView from './ListView';

export default function Integrations({ selectedOptions,  activeStatus, selectedLayout, selectedSort, selectedFilter }) {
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

    const filteredList = list.filter((item) => {
        const matchesCategory = selectedOptions === 'All' || item.filters?.includes(selectedOptions);
        const matchesFilters = selectedFilter.length === 0 || selectedFilter.every((filter) => item.filters?.includes(filter));
        return matchesCategory && matchesFilters;
    });

    const sortedList = [...filteredList].sort((a, b) => {
        if (selectedSort === 'Name') {
            return a.name.localeCompare(b.name);
        } else if (selectedSort === 'Recent') {
            return b.isrecent === a.isrecent ? 0 : b.isrecent ? 1 : -1;
        } else if (selectedSort === 'Popularity') {
            return b.ispopular === a.ispopular ? 0 : b.ispopular ? 1 : -1;
        }
        return 0;
    });

    return <div className="mt-6">{selectedLayout === 'Grid' ? <GridVeiw sortedList={sortedList} activeStatus={activeStatus} /> : <ListView sortedList={sortedList} />}</div>;
}
