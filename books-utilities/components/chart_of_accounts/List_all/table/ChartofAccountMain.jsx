'use client';

import React, { useState } from 'react';
import All_chart_of_account_header from '../header/All_chart_of_account_header';
import ListChartOfAccountsTable from './ListChartOfAccountsTable';

export default function ChartofAccountMain({ chartofaccounts }) {
    const [selectedFilter, setSelectedFilter] = useState('All Accounts');
    const [searchTerm, setSearchTerm] = useState('');

    // Filter function
    const getFilteredAccounts = () => {
        let filtered = chartofaccounts;

        // Apply category filter
        if (selectedFilter !== 'All Accounts') {
            filtered = filtered.filter((account) => {
                const accountType = account?.main_account?.name?.toLowerCase() || '';
                const filterType = selectedFilter.toLowerCase();

                // Map filter names to account types
                switch (filterType) {
                    case 'assets':
                        return accountType.includes('asset');
                    case 'liabilities':
                        return accountType.includes('liability');
                    case 'equity':
                        return accountType.includes('equity');
                    case 'expenses':
                        return accountType.includes('expense');
                    case 'revenue':
                        return accountType.includes('revenue') || accountType.includes('income');

                    default:
                        return true;
                }
            });
        }

        // Apply search filter of charts of accounts
        if (searchTerm) {
            filtered = filtered.filter(
                (account) => account?.account_name?.toLowerCase().includes(searchTerm.toLowerCase()) || account?.main_account?.name?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return filtered;
    };

    const filteredAccounts = getFilteredAccounts();

    return (
        <div>
            <All_chart_of_account_header
                chartofaccounts={chartofaccounts}
                selectedFilter={selectedFilter}
                setSelectedFilter={setSelectedFilter}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
            />
            <div className="h-full">
                <ListChartOfAccountsTable chartofaccounts={filteredAccounts} />
            </div>
        </div>
    );
}
