import React, { useState } from 'react';

export default function Reports_names_hook() {
    const reports_data = [
        {
            id: '1',
            category: 'Business Overview',
            reports: [
                { name: 'Profit and Loss', description: 'Profit and Loss', type: 'System Generated', link: '/profitandloss' },
                { name: 'Cash Flow Statement', description: 'Cash Flow Statement', type: 'System Generated', link: '/cashflow' },
                { name: 'Balance Sheet', description: 'Balance Sheet', type: 'System Generated', link: '/balancesheet' },
                // { name: 'Business Performance Ratios', description: 'Business Performance Ratios', type: 'System Generated', link: '#' },
                // { name: 'Movement of Equity', description: 'Movement of Equity', type: 'System Generated', link: '#' },
            ],
        },
        // {
        //     id: '2',
        //     category: 'Sales',
        //     reports: [
        //         { name: 'Sales by Customer', description: 'Sales by Customer', type: 'System Generated', link: '#' },
        //         { name: 'Sales by Item', description: 'Sales by Item', type: 'System Generated', link: '#' },
        //         { name: 'Sales by Sales Person', description: 'Sales by Sales Person', type: 'System Generated', link: '#' },
        //     ],
        // },
        // {
        //     id: '3',
        //     category: 'Receivables',
        //     reports: [
        //         { name: 'Customer Balances', description: 'Customer Balances', type: 'System Generated', link: '#' },
        //         { name: 'AR Aging Summary', description: 'AR Aging Summary', type: 'System Generated', link: '#' },
        //         { name: 'AR Aging Details', description: 'AR Aging Details', type: 'System Generated', link: '#' },
        //         { name: 'Invoice Details', description: 'Invoice Details', type: 'System Generated', link: '#' },
        //         { name: 'Quote Details', description: 'Quote Details', type: 'System Generated', link: '#' },
        //         { name: 'Customer Balance Summary', description: 'Customer Balance Summary', type: 'System Generated', link: '#' },
        //         { name: 'Receivable Summary', description: 'Receivable Summary', type: 'System Generated', link: '#' },
        //         { name: 'Receivable Details', description: 'Receivable Details', type: 'System Generated', link: '#' },
        //     ],
        // },
        // {
        //     id: '4',
        //     category: 'Payment Received',
        //     reports: [
        //         { name: 'Payments Received', description: 'Payments Received', type: 'System Generated', link: '#' },
        //         { name: 'Time to Get Paid', description: 'Time to Get Paid', type: 'System Generated', link: '#' },
        //         { name: 'Credit Note Details', description: 'Credit Note Details', type: 'System Generated', link: '#' },
        //         { name: 'Refund History', description: 'Refund History', type: 'System Generated', link: '#' },
        //     ],
        // },
        // {
        //     id: '5',
        //     category: 'Recurring Invoice',
        //     reports: [{ name: 'Recurring Invoice Details', description: 'Refund History', type: 'System Generated', link: '#' }],
        // },
        // {
        //     id: '6',
        //     category: 'Payables',
        //     reports: [
        //         { name: 'Vendor Balance Summary', description: 'Vendor Balance Summary', type: 'System Generated', link: '#' },
        //         { name: 'Payable Summary', description: 'Payable Summary', type: 'System Generated', link: '#' },
        //         { name: 'Payable Details', description: 'Payable Details', type: 'System Generated', link: '#' },
        //     ],
        // },
        {
            id: '7',
            category: 'Purchases & Expenses',
            reports: [
                { name: 'Expense Details', description: 'Expense Details', type: 'System Generated', link: '/expensedetails' },
                // { name: 'Expenses by Category', description: 'Expenses by Category', type: 'System Generated', link: '#' },
                // { name: 'Expenses by Customer', description: 'Expenses by Customer', type: 'System Generated', link: '#' },
                // { name: 'Expenses by Employee', description: 'Expenses by Employee', type: 'System Generated', link: '#' },
                // { name: 'Billable Expense Details', description: 'Billable Expense Details', type: 'System Generated', link: '#' },
            ],
        },
        {
            id: '8',
            category: 'Tax',
            reports: [{ name: 'VAT Calculation Summary', description: 'VAT Calculation Summary', type: 'System Generated', link: '/vatcalculationsummary' }],
        },
        // {
        //     id: '9',
        //     category: 'Banking',
        //     reports: [{ name: 'Reconciliation Status', description: 'Reconciliation Status', type: 'System Generated', link: '#' }],
        // },
        {
            id: '10',
            category: 'Accountant',
            reports: [
                // { name: 'Account Transactions', description: 'Account Transactions', type: 'System Generated', link: '#' },
                // { name: 'Account Type Summary', description: 'Account Type Summary', type: 'System Generated', link: '#' },
                // { name: 'General Ledger', description: 'General Ledger', type: 'System Generated', link: '#' },
                // { name: 'Detailed General Ledger', description: 'Detailed General Ledger', type: 'System Generated', link: '#' },
                // { name: 'Journal Report', description: 'Journal Report', type: 'System Generated', link: '#' },
                { name: 'Trial Balance', description: 'Trial Balance', type: 'System Generated', link: '/trialbalance' },
            ],
        },
        // {
        //     id: '11',
        //     category: 'Currency',
        //     reports: [
        //         { name: 'Realised Gain or Loss', description: 'Realised Gain or Loss', type: 'System Generated', link: '#' },
        //         { name: 'Unrealised Gain or Loss', description: 'Unrealised Gain or Loss', type: 'System Generated', link: '#' },
        //     ],
        // },
        // {
        //     id: '12',
        //     category: 'Activity',
        //     reports: [
        //         { name: 'System Mails', description: 'System Mails', type: 'System Generated', link: '#' },
        //         { name: 'Activity Logs & Audit Trail', description: 'Activity Logs & Audit Trail', type: 'System Generated', link: '#' },
        //         { name: 'Exception Report', description: 'Exception Report', type: 'System Generated', link: '#' },
        //         { name: 'Portal Activities', description: 'Portal Activities', type: 'System Generated', link: '#' },
        //         { name: 'Client Reviews', description: 'Client Reviews', type: 'System Generated', link: '#' },
        //         { name: 'API Usage', description: 'API Usage', type: 'System Generated', link: '#' },
        //     ],
        // },
        // {
        //     id: '13',
        //     category: 'Automation',
        //     reports: [
        //         { name: 'Scheduled Date Based Workflow Rules', description: 'Scheduled Date Based Workflow Rules', type: 'System Generated', link: '#' },
        //         { name: 'Scheduled Time Based Workflow Actions', description: 'Scheduled Time Based Workflow Actions', type: 'System Generated', link: '#' },
        //     ],
        // },
    ];

    const [reportsData, setReportsData] = useState(() => reports_data);

    return { reportsData };
}
