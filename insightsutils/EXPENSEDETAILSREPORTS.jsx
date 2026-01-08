import React from 'react';
import DynamicTable from './table/DynamicTable';

export default function EXPENSEDETAILSREPORTS({ report }) {
    // const head = [{ text: 'Status' }, { text: 'Transaction Type' }, { text: 'Category' }, { text: 'Customer Name' }, { text: 'Amount' }, { text: 'Amount with Tax' }];
    // const expenses = report;

    return (
        <div className="max-w-full p-4">
            <DynamicTable
                headers={['Status', 'Date', 'Transaction Type', 'Customer Name', 'Supplier Name', 'Category', 'Amount']}
                data={report?.map((expense) => ({
                    Status: expense?.is_billable ? 'Billable' : 'Non-Billable',
                    Date: new Date(expense?.date).toLocaleDateString(),
                    'Transaction Type': 'Expense',
                    'Customer Name': `${expense?.customer?.name || '-'}`,
                    'Supplier Name': `${expense?.supplier?.name || '-'}`,
                    Category: `${expense?.type}`,
                    Amount: `${expense?.currency} ${expense?.total_amount?.toFixed(2)}`,
                }))}
            />
        </div>
    );
}
