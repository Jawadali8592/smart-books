export const VAT = [
    {
        name: 'Not registered for VAT',
        key: 'not_vat',
    },
    {
        name: 'Registered for VAT with HMRC',
        key: 'vat_hmrc',
    },
];
export const cash = [
    {
        name: 'Accrual basis',
        key: 'accural',
    },
    {
        name: 'Cash basis',
        key: 'cash',
    },
];

export const c_types = [
    {
        name: 'Limited Company',
        key: 'lc',
    },
    {
        name: 'Sole Trader',
        key: 'st',
    },
    {
        name: 'Partnership',
        key: 'partner',
    },
    {
        name: 'Limited Liability Partnership (LLP)',
        key: 'llp',
    },
    {
        name: 'Charity',
        key: 'charity',
    },
];

export const net_array = [
    { name: 'Due on Receipt', key: 'due_on_receipt' },
    { name: 'Net 15', key: 'net_15' },
    { name: 'Net 30', key: 'net_30' },
    { name: 'Net 45', key: 'net_45' },
    { name: 'Net 60', key: 'net_60' },
    { name: 'Due end of the month', key: 'due_end_of_the_month' },
    { name: 'Due end of Next month', key: 'due_end_of_next_month' },
    { name: 'Custom', key: 'custom' },
];

export const vat_treatments = [
    { name: 'United kingdom', key: 'uk' },
    { name: 'Overseas', key: 'overseas' },
    { name: 'EU-VAT Registered', key: 'eu_vat_registered' },
];
export const transaction_types = [
    { name: 'Sales', key: 'sales' },
    { name: 'Purchases', key: 'purchases' },
    { name: 'Not Applicable', key: 'not-applicable' },
];

export const Due_date = ['Today', 'Tomorrow', '7 days', '14 days', 'Due in 30 days', '45 days', '60 days', '90 days', 'Custom'];
export const pay_methods = ['Cheque', 'Cash', 'Bank Transfer', 'Credit Card', 'Bank Remittance'];
export const deposit_methods = ['Petty Cash', 'Undeposited Funds', 'Employee Reimbursements', 'Opening Balance Adjustments'];

export const deposit_main_accounts = ['Bank', 'Cash', 'Other Current Liability'];
export const expense_main_accounts = ['Cost of Goods Sold', 'Expense', 'Other Current Liability', 'Fixed Asset', 'Other Current Asset'];
export const paid_through_main_accounts = ['Bank', 'Cash', 'Other Current Asset', 'Fixed Asset', 'Other Current Liability', 'Equity'];
export const sales_through_main_accounts = ['Income', 'Fixed Asset', 'Other Current Asset'];
export const journal_main_accounts = [
    'Income',
    'Fixed Asset',
    'Other Current Asset',
    'Cash',
    'Bank',
    'Other Current Liability',
    'Accounts Payable',
    'Equity',
    'Expense',
    'Cost of Goods Sold',
    'Other Expense',
];

export const taxes = [
    {
        id: '1xzx23oiou45678',
        name: 'VAT Exempt',
        value: 0,
        type: '%',
        symbol: 'E',
    },
    {
        id: '1xzx23zxxzxc45678',
        name: 'Out of Scope',
        value: 0,
        type: '%',
        symbol: 'O',
    },
    {
        id: '1xzx23bnm45678',
        name: 'Standard Rate (20%)',
        value: 20,
        type: '%',
        symbol: '20%',
    },
    {
        id: '1xzxqweqweq2345678',
        name: 'Reduced Rate (5%)',
        value: 5,
        type: '%',
        symbol: '5%',
    },
    {
        id: '1xzx2asdfsdfc345678',
        name: 'Zero Rate (0%)',
        value: 0,
        type: '%',
        symbol: '0%',
    },
];

export const product_units = [
    'Pieces',
    'hours',
    'days',
    'months',
    'grams',
    'Milligrams',
    'kilograms',
    'Pounds',
    'liters',
    'Inches',
    'Feet',
    'meters',
    'centimeters',
    'millimeters',
    'm²',
    'm³',
    'miles',
    'Kilometer',
    'MB',
    'tons',
    'words',
    'years',
    'weeks',
    'Box',
];
export const fuel_types = ['Petrol', 'LPG', 'Diesel', 'Electric'];
export const vehicle_types = ['car', 'van', 'motorcycle', 'bike'];

export const engine_capacities = ['Less than 1400cc', 'Between 1401cc and 1600cc', 'Between 1601cc and 2000cc', 'More than 2000cc'];

export const product_accounts = ['Discount', 'General Income', 'Interest Income', 'Late Fee Income', 'Other Charges', 'Sales', 'Shipping Charge'];

export const product_categories = ['Electronics', 'Household', 'Medical', 'Service', 'Groceries', 'Clothing ', 'Furniture', 'Tools & Hardware ', 'Makeups and Kits', 'Other'];

export const user_roles = [
    { title: 'Owner', key: 'owner' },
    { title: 'Executive Team', key: 'executive_team' },
    { title: 'Manager', key: 'manager' },
    { title: 'Employee', key: 'employee' },
    { title: 'Student/Intern', key: 'student_or_intern' },
    { title: 'Freelancer', key: 'freelancer' },
];

export const OrgDemotypes = [
    { title: 'Yes, schedule a demo', key: true },
    { title: 'No, I’ll explore on my own', key: false },
];
export const team_sizes = [
    { title: 'Just me', key: [0, 1] },
    { title: '2 to 5', key: [2, 5] },
    { title: '6 to 10', key: [6, 10] },
    { title: '11 to 25', key: [11, 25] },
    { title: '26 to 50', key: [26, 50] },
    { title: '51 to 200', key: [51, 200] },
    { title: '201 to 1,000', key: [201, 1000] },
    { title: '1,001 to 10,000', key: [1001, 10000] },
];

export const businessNeeds = ['Manage customers', 'Streamline operations', 'Improve team collaboration', 'Track finances', 'Other'];

export const softwarePlatforms = ['HubSpot', 'Salesforce', 'Dynamics'];

export const marketingChannels = ['Friend', 'Google', 'Event', 'Social Media'];

export const businessDuration = ['Less than a year', '1-3 years', '3-5 years', 'Over 5 years'];
