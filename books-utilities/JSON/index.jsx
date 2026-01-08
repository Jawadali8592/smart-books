import {
    create_invoice_path,
    creditnotes_path,
    items_page_path,
    receivables_path,
    record_payments_path,
    contacts_path,
    expenses_path,
    manual_journals_page_path,
    chart_of_accounts_page_path,
    banking_page_path,
    reports_page_path,
    opening_balance_detail_page_path,
    hmrc_filings_page_path,
    filings_settings_page_path,
    reccurring_invoices_path,
    add_expenses_mileage_path,
    add_bulk_expenses_path,
    customers_page_path,
    suppliers_page_path,
} from '../links/ALL_links';
import PAYSVGSIDEBAR from '@/components/icon/subsidebar/PAYSVGSIDEBAR';
import PEOPLESVGSIDEBAR from '@/components/icon/subsidebar/PEOPLESVGSIDEBAR';
import TAXSVGSIDEBAR from '@/components/icon/subsidebar/TAXSVGSIDEBAR';
import COSECSVGSIDEBAR from '@/components/icon/subsidebar/COSECSVGSIDEBAR';
import RECENTSVGSIDEBAR from '@/components/icon/subsidebar/RECENTSVGSIDEBAR';
import MYFILESSVGSIDEBAR from '@/components/icon/subsidebar/MYFILESSVGSIDEBAR';
import FAVOURATESVGSIDEBAR from '@/components/icon/subsidebar/FAVOURATESVGSIDEBAR';
import ALLFILESSVGSIDEBAR from '@/components/icon/subsidebar/ALLFILESSVGSIDEBAR';
import UPLOADSVGSIDEBAR from '@/components/icon/subsidebar/UPLOADSVGSIDEBAR';
import PHOTOSSBGSIDEBAR from '@/components/icon/subsidebar/PHOTOSSBGSIDEBAR';
import LABLESSVGSIDEBAR from '@/components/icon/subsidebar/LABLESSVGSIDEBAR';
import SHAREDSVGSIDEBAR from '@/components/icon/subsidebar/SHAREDSVGSIDEBAR';
import NEWFOLDERSVGSIDEBAR from '@/components/icon/subsidebar/NEWFOLDERSVGSIDEBAR';
import TRASHSVGSIDEBAR from '@/components/icon/subsidebar/TRASHSVGSIDEBAR';
import CLIENTSVGSIDEBAR from '@/components/icon/subsidebar/CLIENTSVGSIDEBAR';
import INSIGHTSSVGSIDEBAR from '@/components/icon/subsidebar/INSIGHTSSVGSIDEBAR';
import TEAMSVGSIDEBAR from '@/components/icon/subsidebar/TEAMSVGSIDEBAR';
import INTEGRATIONSVGSIDEBAR from '@/components/icon/subsidebar/INTEGRATIONSVGSIDEBAR';
import CALENDERSVGSIDEBAR from '@/components/icon/subsidebar/CALENDERSVGSIDEBAR';
import TODOSVGSIDEBAR from '@/components/icon/subsidebar/TODOSVGSIDEBAR';
import WORKFLOWSVGSIDEBAR from '@/components/icon/subsidebar/WORKFLOWSVGSIDEBAR';
import NOTESSVGSIDEBAR from '@/components/icon/subsidebar/NOTESSVGSIDEBAR';
import CRMCONTACTSSIDEBAR from '@/components/icon/subsidebar/CRMCONTACTSSIDEBAR';
import DEALSVGSIDEBAR from '@/components/icon/subsidebar/DEALSVGSIDEBAR';
import COMPANIESSVGSIDEBAR from '@/components/icon/subsidebar/COMPANIESSVGSIDEBAR';
import TICKETSSVGSIDEBAR from '@/components/icon/subsidebar/TICKETSSVGSIDEBAR';
import LISTSVGSIDEBAR from '@/components/icon/subsidebar/LISTSVGSIDEBAR';
import INVOICESVGSIDEBAR from '@/components/icon/subsidebar/INVOICESVGSIDEBAR';
import NEWCONTACTSVGSIDEBAR from '@/components/icon/subsidebar/NEWCONTACTSVGSIDEBAR';
import SETTINGSVDSIDEBAR from '@/components/icon/subsidebar/SETTINGSVDSIDEBAR';
import SHAREITSVGSIDEBAR from '@/components/icon/subsidebar/SHAREITSVGSIDEBAR';
import PAYROLLSVGSIDEBAR from '@/components/icon/subsidebar/PAYROLLSVGSIDEBAR';
import ITSVGSIDEBAR from '@/components/icon/subsidebar/ITSVGSIDEBAR';
import PERSONALSVGSIDEBAR from '@/components/icon/subsidebar/PERSONALSVGSIDEBAR';
import HRSVGSIDEBAR from '@/components/icon/subsidebar/HRSVGSIDEBAR';
import RECRUIMENTSVGSIDEBAR from '@/components/icon/subsidebar/RECRUIMENTSVGSIDEBAR';
import MEMBERSVGSIDEBAR from '@/components/icon/subsidebar/MEMBERSVGSIDEBAR';
import ROLESSVGSIDEBAR from '@/components/icon/subsidebar/ROLESSVGSIDEBAR';
import PERMISSIONSVGSIDEBAR from '@/components/icon/subsidebar/PERMISSIONSVGSIDEBAR';
import PROFESSIONALSSVGSIDEBAR from '@/components/icon/subsidebar/PROFESSIONALSSVGSIDEBAR';
import APPSSVGSIDEBAR from '@/components/icon/subsidebar/APPSSVGSIDEBAR';
import MODULESSVGSIDEBAR from '@/components/icon/subsidebar/MODULESSVGSIDEBAR';
import ACCOUNTANTSVGSIDEBAR from '@/components/icon/subsidebar/ACCOUNTANTSVGSIDEBAR';
import AUDITSVGSIDEBAR from '@/components/icon/subsidebar/AUDITSVGSIDEBAR';
import PROPOSALSSVGSIDEBAR from '@/components/icon/subsidebar/PROPOSALSSVGSIDEBAR';
import CATALOGUESVGSIDEBAR from '@/components/icon/subsidebar/CATALOGUESVGSIDEBAR';
import INVENTORYSVGSIDEBAR from '@/components/icon/subsidebar/INVENTORYSVGSIDEBAR';
import REQUESTSVGSIDEBAR from '@/components/icon/subsidebar/REQUESTSVGSIDEBAR';
import TEMPLATESVGSIDEBAR from '@/components/icon/subsidebar/TEMPLATESVGSIDEBAR';
import CONVERSATINSVGSIDEBAR from '@/components/icon/subsidebar/CONVERSATINSVGSIDEBAR';
import MAILBOXSVGSIDEBAR from '@/components/icon/subsidebar/MAILBOXSVGSIDEBAR';
import CALLSSVGSIDEBAR from '@/components/icon/subsidebar/CALLSSVGSIDEBAR';
import AUTOMATIONSVGSIDEBAR from '@/components/icon/subsidebar/AUTOMATIONSVGSIDEBAR';
import WOWLSVGSIDEBAR from '@/components/icon/subsidebar/WOWLSVGSIDEBAR';
import REQUESTSIGNSVGSIDEBAR from '@/components/icon/subsidebar/REQUESTSIGNSVGSIDEBAR';
import IDSVGSIDEBAR from '@/components/icon/subsidebar/IDSVGSIDEBAR';
import MONITORSVGSIDEBAR from '@/components/icon/subsidebar/MONITORSVGSIDEBAR';
import COMPLAINCESVGSIDEBAR from '@/components/icon/subsidebar/COMPLAINCESVGSIDEBAR';
import EMPLOYMENTSVGSIDEBAR from '@/components/icon/subsidebar/EMPLOYMENTSVGSIDEBAR';
import CREDITSVGSIDEBAR from '@/components/icon/subsidebar/CREDITSVGSIDEBAR';
import NEWSVGSIDEBAR from '@/components/icon/subsidebar/NEWSVGSIDEBAR';
import STAFFSVGSIDEBAR from '@/components/icon/subsidebar/STAFFSVGSIDEBAR';
import LEARNSVGSIDEBAR from '@/components/icon/subsidebar/LEARNSVGSIDEBAR';
import TIMESHEETSVGSIDEBAR from '@/components/icon/subsidebar/TIMESHEETSVGSIDEBAR';
import FILLINGSVGSIDEBAR from '@/components/icon/subsidebar/FILLINGSVGSIDEBAR';
import ACTIVITYSVGSIDEBAR from '@/components/icon/subsidebar/ACTIVITYSVGSIDEBAR';
import HELPSVGSIDEBAR from '@/components/icon/subsidebar/HELPSVGSIDEBAR';
import INTEGSVGSIDEBAR from '@/components/icon/subsidebar/INTEGSVGSIDEBAR';
import CONNECTIONSVGSIDEBAR from '@/components/icon/subsidebar/CONNECTIONSVGSIDEBAR';
import WEBHOOKSSVGSIDEBAR from '@/components/icon/subsidebar/WEBHOOKSSVGSIDEBAR';
import LOGSSVGSIDEBAR from '@/components/icon/subsidebar/LOGSSVGSIDEBAR';
import APIKEYSVGSIDEBAR from '@/components/icon/subsidebar/APIKEYSVGSIDEBAR';
import SVGACTIVITYSIDEBAR from '@/components/icon/subsidebar/SVGACTIVITYSIDEBAR';
import BILLINGSVGSIDEBAR from '@/components/icon/subsidebar/BILLINGSVGSIDEBAR';
import SVGCATALOGSIDEBAR from '@/components/icon/subsidebar/SVGCATALOGSIDEBAR';
import CHECKOUTSVGSIDEBAR from '@/components/icon/subsidebar/CHECKOUTSVGSIDEBAR';
import ANALYTICSSVGSIDEBAR from '@/components/icon/subsidebar/ANALYTICSSVGSIDEBAR';
import SVGLOGSIDEBAR from '@/components/icon/subsidebar/SVGLOGSIDEBAR';
import TRADEMARKSSVGSIDEBAR from '@/components/icon/subsidebar/TRADEMARKSSVGSIDEBAR';
import SVGCLIENTSIDEBAR from '@/components/icon/subsidebar/SVGCLIENTSIDEBAR';
import APPLICATIONSVGSIDEBAR from '@/components/icon/subsidebar/APPLICATIONSVGSIDEBAR';
import MESSAGINGSVGSIDEBAR from '@/components/icon/subsidebar/MESSAGINGSVGSIDEBAR';
import EMAILSVGSIDEBAR from '@/components/icon/subsidebar/EMAILSVGSIDEBAR';
import PHONESVGSIDEBAR from '@/components/icon/subsidebar/PHONESVGSIDEBAR';
import RECORDINGSVGSIDEBAR from '@/components/icon/subsidebar/RECORDINGSVGSIDEBAR';
import SVGREGISTERSIDEBAR from '@/components/icon/subsidebar/SVGREGISTERSIDEBAR';
import ONBOARDINGSVGSIDEBAR from '@/components/icon/subsidebar/ONBOARDINGSVGSIDEBAR';
import AGENTSVGSIDEBAR from '@/components/icon/subsidebar/AGENTSVGSIDEBAR';
import BANKSVGSIDEBAR from '@/components/icon/subsidebar/BANKSVGSIDEBAR';
import EQUITYSVGSIDEBAR from '@/components/icon/subsidebar/EQUITYSVGSIDEBAR';
import REWARDSSVGSIDEBAR from '@/components/icon/subsidebar/REWARDSSVGSIDEBAR';
import REFERSVGSIDEBAR from '@/components/icon/subsidebar/REFERSVGSIDEBAR';
import TENANTSVGSIDEBAR from '@/components/icon/subsidebar/TENANTSVGSIDEBAR';
import ORGANIZATIONSVGSIDEBAR from '@/components/icon/subsidebar/ORGANIZATIONSVGSIDEBAR';
import INVOICESSVGBAR from '@/components/icon/sidebar/INVOICESSVGBAR';
import TRANSACTIONSVGBAR from '@/components/icon/sidebar/TRANSACTIONSVGBAR';
import SUBSCRIPTIONSVGBAR from '@/components/icon/sidebar/SUBSCRIPTIONSVGBAR';
import INCOMESVGSIDEBAR from '@/components/icon/subsidebar/INCOMESVGSIDEBAR';
import INVENTORYSVG from '@/components/icon/subsidebar/INVENTORYSVG';
import TAXESSVGSIDEBAR from '@/components/icon/subsidebar/TAXESSVGSIDEBAR';
import NOTSIDEBARSVG from '@/components/icon/subsidebar/NOTSIDEBARSVG';
import REPORTSSIDEBARSVg from '@/components/icon/subsidebar/REPORTSSIDEBARSVg';
import ALLCONTACTSIDEBARSVG from '@/components/icon/subsidebar/ALLCONTACTSIDEBARSVG';
import CUSTOMERSIDEBARSVG from '@/components/icon/subsidebar/CUSTOMERSIDEBARSVG';
import SUPPLYSVGSIDEBAR from '@/components/icon/subsidebar/SUPPLYSVGSIDEBAR';
import { hmrc_page_path, settings_page_path } from '@/filings-utilities/pages_paths/filings_pages_paths';

export const ReportsDropDown = [
    {
        text: 'Profit and loss report',
        href: '#',
    },
    {
        text: 'General ledger',
        href: '#',
    },
    {
        text: 'Balance sheet report',
        href: '#',
    },
    {
        text: 'VAT returns',
        href: '#',
    },
    {
        text: 'Invoices report',
        href: '#',
    },
    {
        text: 'Aged debtors',
        href: '#',
    },
    {
        text: 'Aged creditors',
        href: '#',
    },
    {
        text: 'Tag report',
        href: '#',
    },
];

export const Nexus = [
    // Main items (Tasks and Notebook)
    {
        text: 'Tasks',
        href: '/todolist',
        svg: null, // Add your icon here
        type: 'main'
    },
    {
        text: 'Notebook',
        href: '/notes',
        svg: null, // Add your icon here
        type: 'main'
    },
    // Spaces section items
    {
        text: 'Everything',
        href: '/everything',
        svg: null, // Add your icon here
        type: 'space'
    },
    {
        text: 'Team Space',
        href: '/team-space',
        svg: null, // Add your icon here
        type: 'space'
    },
    {
        text: 'View all Spaces',
        href: '/view-all-spaces',
        svg: null, // Add your icon here
        type: 'space'
    },
    {
        text: 'Create Space',
        href: '/create-space',
        svg: null, // Add your icon here
        type: 'space'
    }
];


export const SalesDropDown = [
    {
        text: 'Invoices',
        href: receivables_path,
        svg: <INCOMESVGSIDEBAR />,
    },
    {
        text: 'Collect Payment',
        href: record_payments_path,
        svg: <TAXESSVGSIDEBAR />,
    },
    {
        text: 'Credit notes',
        href: creditnotes_path,
        svg: <INVENTORYSVG />,
    },
    {
        text: 'Recurring Invoices',
        href: reccurring_invoices_path,
        svg: <INVENTORYSVG />,
    },
];

export const ExpenseDropDown = [
    {
        text: 'Expenses',
        href: expenses_path,
        svg: <INCOMESVGSIDEBAR />,
    },
    {
        text: 'Record Mileage',
        href: add_expenses_mileage_path,
        svg: <INCOMESVGSIDEBAR />,
    },
    {
        text: 'Bulk Add Expense',
        href: add_bulk_expenses_path,
        svg: <INCOMESVGSIDEBAR />,
    },
    // {
    //     text: 'Payment Made',
    //     href: expenses_path,
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Supplier Credit',
    //     href: expenses_path,
    //     svg: <INCOMESVGSIDEBAR />,
    // },

    // {
    //     text: 'Inventory',
    //     href: items_page_path,
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Taxes',
    //     href: '#',
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Smart Hub',
    //     href: '#',
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Setting',
    //     href: '#',
    //     svg: <INCOMESVGSIDEBAR />,
    // },
];
export const ProductsDropDown = [
    // {
    //     text: 'Inventory',
    //     href: items_page_path,
    //     svg: <EXPENSESSVGSIDEBAR />,
    // },
    // {
    //     text: 'Overview',
    //     href: '#',
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    {
        text: 'Items',
        href: items_page_path,
        svg: <INCOMESVGSIDEBAR />,
    },
    // {
    //     text: 'Bundles',
    //     href: items_page_path,
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Orders',
    //     href: items_page_path,
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Integrations',
    //     href: items_page_path,
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Settings',
    //     href: items_page_path,
    //     svg: <INCOMESVGSIDEBAR />,
    // },

    // {
    //     text: 'Bundles',
    //     href: '#',
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Orders',
    //     href: '#',
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Integrations',
    //     href: '#',
    //     svg: <INCOMESVGSIDEBAR />,
    // },
    // {
    //     text: 'Settings',
    //     href: '#',
    //     svg: <INCOMESVGSIDEBAR />,
    // },
];

export const AccountantDropDown = [
    {
        text: 'Manual Journals',
        href: manual_journals_page_path,
    },
    {
        text: 'Chart of Accounts',
        href: chart_of_accounts_page_path,
    },
    {
        text: 'Banking',
        href: banking_page_path,
    },
    {
        text: 'Opening Balances',
        href: opening_balance_detail_page_path,
    },
];

export const SmartHubDropDown = [
    // {
    //     text: 'Overview',
    //     href: '#',
    // },
    {
        text: 'Banking',
        href: banking_page_path,
    },
    {
        text: 'Manual Journal',
        href: manual_journals_page_path,
    },
    {
        text: 'Chart of accounts',
        href: chart_of_accounts_page_path,
    },

    // {
    //     text: 'Smart Reconciliation',
    //     href: banking_page_path,
    // },
    // {
    //     text: 'SmartVision',
    //     href: manual_journals_page_path,
    // },
    // {
    //     text: 'Rules',
    //     href: chart_of_accounts_page_path,
    // },
    // {
    //     text: 'Schedule Transaction',
    //     href: chart_of_accounts_page_path,
    // },

    // {
    //     text: 'Smart Reconciliation',
    //     href: '#',
    // },
    // {
    //     text: 'SmartVision',
    //     href: '#',
    // },
    // {
    //     text: 'Rules',
    //     href: '#',
    // },
    // {
    //     text: 'Scheduled Transactions',
    //     href: '#',
    // },
];

export const InsighgtsSuBOPtins = [
    // {
    //     text: 'Overview',
    //     href: '#',
    // },
    {
        text: 'Reports',
        href: reports_page_path,
    },
];

export const TaxesOptions = [
    {
        text: 'HMRC',
        href: hmrc_filings_page_path,
    },
    {
        text: 'MTD Settings',
        href: filings_settings_page_path,
    },
    // {
    //     text: 'Companies House',
    //     href: hmrc_filings_page_path,
    // },
    // {
    //     text: 'Members',
    //     href: hmrc_filings_page_path,
    // },
    // {
    //     text: 'Reports',
    //     href: hmrc_filings_page_path,
    // },
];

export const ContactsOptions = [
    // {
    //     text: 'All Contacts',
    //     href: '#',
    // },
    {
        text: 'All Contacts',
        href: contacts_path,
    },
    {
        text: 'Customers',
        href: customers_page_path,
    },
    {
        text: 'Suppliers',
        href: suppliers_page_path,
    },
    // {
    //     text: 'Labels',
    //     href: contacts_path,
    // },
    // {
    //     text: 'Lists',
    //     href: contacts_path,
    // },
];

export const DriveOptions = [
    {
        text: 'Recent Files',
        href: '#',
    },
    {
        text: 'All Files',
        href: '#',
    },
    {
        text: 'Inbox',
        href: '#',
    },
    {
        text: 'Photos',
        href: '#',
    },
    {
        text: 'Labels',
        href: '#',
    },
    {
        text: 'Shared',
        href: '#',
    },
    {
        text: 'Trash',
        href: '#',
    },
];

export const FillingsSuboptions = [
    {
        text: 'HMRC',
        href: hmrc_page_path,
        svg: <TAXSVGSIDEBAR />,
    },

    {
        text: 'Companies House',
        href: '#',
        svg: <COSECSVGSIDEBAR />,
    },

    {
        text: 'Members',
        href: '#',
        svg: <PEOPLESVGSIDEBAR />,
    },

    {
        text: 'Reports',
        href: '#',
        svg: <REPORTSSIDEBARSVg />,
    },
    {
        text: 'Settings',
        href: settings_page_path,
        svg: <SETTINGSVDSIDEBAR />,
    },
];

export const DriveSuboptions = [
    {
        text: 'Recent Files',
        href: '#',
        svg: <RECENTSVGSIDEBAR />,
    },

    {
        text: 'My Files',
        href: '#',
        svg: <MYFILESSVGSIDEBAR />,
    },

    {
        text: 'Favorites',
        href: '#',
        svg: <FAVOURATESVGSIDEBAR />,
    },

    {
        text: 'All Files',
        href: '/drive/all-files',
        svg: <ALLFILESSVGSIDEBAR />,
    },
    {
        text: 'Upload',
        href: '#',
        svg: <UPLOADSVGSIDEBAR />,
    },
    {
        text: 'Photos',
        href: '#',
        svg: <PHOTOSSBGSIDEBAR />,
    },
    {
        text: 'Labels',
        href: '#',
        svg: <LABLESSVGSIDEBAR />,
    },
    {
        text: 'Shared',
        href: '#',
        svg: <SHAREDSVGSIDEBAR />,
    },
    {
        text: 'New Folder',
        href: '#',
        svg: <NEWFOLDERSVGSIDEBAR />,
    },
    {
        text: 'Trash',
        href: '#',
        svg: <TRASHSVGSIDEBAR />,
    },
];

export const contactsSuboptions = [
    {
        text: 'All Contacts',
        href: '#',
        svg: <ALLCONTACTSIDEBARSVG />,
    },
    {
        text: 'Customers',
        href: '#',
        svg: <CUSTOMERSIDEBARSVG />,
    },
    {
        text: 'Supliers',
        href: '#',
        svg: <SUPPLYSVGSIDEBAR />,
    },

    {
        text: 'Favorites',
        href: '#',
        svg: <FAVOURATESVGSIDEBAR />,
    },
    {
        text: 'Labels',
        href: '#',
        svg: <LABLESSVGSIDEBAR />,
    },
    {
        text: 'My Contacts',
        href: '#',
        svg: <ALLCONTACTSIDEBARSVG />,
    },

    {
        text: 'New Contact',
        href: '#',
        svg: <NEWCONTACTSVGSIDEBAR />,
    },
];

export const Visionsuboptions = [
    {
        text: 'Clients',
        href: '#',
        svg: <CLIENTSVGSIDEBAR />,
    },
    {
        text: 'Insights',
        href: '#',
        svg: <INSIGHTSSVGSIDEBAR />,
    },
    {
        text: 'Team',
        href: '#',
        svg: <TEAMSVGSIDEBAR />,
    },

    {
        text: 'Documents',
        href: '#',
        svg: <ALLFILESSVGSIDEBAR />,
    },
    {
        text: 'Review',
        href: '#',
        svg: <FAVOURATESVGSIDEBAR />,
    },
    {
        text: 'Connections',
        href: '#',
        svg: <SHAREITSVGSIDEBAR />,
    },
    {
        text: 'Integrations',
        href: '#',
        svg: <INTEGRATIONSVGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
];

export const crmsuboptions = [
    {
        text: 'Conversations',
        href: '#',
        svg: <CALENDERSVGSIDEBAR />,
    },
    {
        text: 'Mailbox',
        href: '/crm/mailbox?email=received',
        svg: <TODOSVGSIDEBAR />,
    },
    {
        text: 'Calls',
        href: '#',
        svg: <WORKFLOWSVGSIDEBAR />,
    },
    {
        text: 'Tickets',
        href: '#',
        svg: <TICKETSSVGSIDEBAR />,
    },
    {
        text: 'Contacts',
        href: '#',
        svg: <CRMCONTACTSSIDEBAR />,
    },
    {
        text: 'Companies',
        href: '#',
        svg: <COMPANIESSVGSIDEBAR />,
    },
    {
        text: 'Deals',
        href: '#',
        svg: <DEALSVGSIDEBAR />,
    },
    {
        text: 'Lists',
        href: '#',
        svg: <LISTSVGSIDEBAR />,
    },
    {
        text: 'Templates',
        href: '#',
        svg: <NOTESSVGSIDEBAR />,
    },
    {
        text: 'Automation',
        href: '#',
        svg: <NOTESSVGSIDEBAR />,
    },
    {
        text: 'Settings',
        href: '#',
        svg: <INVOICESVGSIDEBAR />,
    },
];

export const Peoplesuboptions = [
    {
        text: 'Personnel',
        href: '/people/all',
        svg: <PERSONALSVGSIDEBAR />,
    },
    {
        text: 'Payroll',
        href: '#',
        svg: <PAYROLLSVGSIDEBAR />,
    },
    {
        text: 'IT / Assets',
        href: '#',
        svg: <ITSVGSIDEBAR />,
    },

    {
        text: 'Reports',
        href: '#',
        svg: <NOTESSVGSIDEBAR />,
    },
    {
        text: 'Integrations',
        href: '#',
        svg: <INTEGRATIONSVGSIDEBAR />,
    },
    {
        text: 'HR',
        href: '#',
        svg: <HRSVGSIDEBAR />,
    },
    {
        text: 'Rota',
        href: '#',
        svg: <NOTESSVGSIDEBAR />,
    },

    {
        text: 'Recruitment',
        href: '#',
        svg: <RECRUIMENTSVGSIDEBAR />,
    },
    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
];

export const Bryxosubiptions = [
    {
        text: 'My Details',
        href: '#',
        svg: <TENANTSVGSIDEBAR />,
    },
    {
        text: 'Security',
        href: '#',
        svg: <ORGANIZATIONSVGSIDEBAR />,
    },
    {
        text: 'Privacy',
        href: '#',
        svg: <TENANTSVGSIDEBAR />,
    },
    {
        text: 'Devices',
        href: '#',
        svg: <ORGANIZATIONSVGSIDEBAR />,
    },
    {
        text: 'Active Sessions',
        href: '#',
        svg: <TENANTSVGSIDEBAR />,
    },
    {
        text: 'Communication ',
        href: '#',
        svg: <ORGANIZATIONSVGSIDEBAR />,
    },
];

export const Paymentsuboption = [
    {
        text: 'My invoices',
        href: '#',
        svg: <INVOICESSVGBAR />,
    },
    {
        text: 'Payment Options',
        href: '#',
        svg: <PAYSVGSIDEBAR />,
    },
    {
        text: 'Billing Details',
        href: '#',
        svg: <BILLINGSVGSIDEBAR />,
    },
    {
        text: 'Transactions history',
        href: '#',
        svg: <TRANSACTIONSVGBAR />,
    },
    {
        text: 'Subscription Balance',
        href: '#',
        svg: <SUBSCRIPTIONSVGBAR />,
    },
];

export const Accesssuboptions = [
    {
        text: 'Members',
        href: '#',
        svg: <MEMBERSVGSIDEBAR />,
    },
    {
        text: 'Roles',
        href: '#',
        svg: <ROLESSVGSIDEBAR />,
    },
    {
        text: 'Permissions',
        href: '#',
        svg: <PERMISSIONSVGSIDEBAR />,
    },

    {
        text: 'Professionals',
        href: '#',
        svg: <PROFESSIONALSSVGSIDEBAR />,
    },
    {
        text: 'Apps',
        href: '#',
        svg: <APPSSVGSIDEBAR />,
    },
    {
        text: 'Modules',
        href: '#',
        svg: <MODULESSVGSIDEBAR />,
    },
    {
        text: 'Accountant',
        href: '#',
        svg: <ACCOUNTANTSVGSIDEBAR />,
    },

    {
        text: 'Audit Logs',
        href: '#',
        svg: <AUDITSVGSIDEBAR />,
    },
];

export const TenantSettings = [
    {
        text: 'Profile',
        href: '#',
        svg: <PROPOSALSSVGSIDEBAR />,
    },
    {
        text: 'Branding',
        href: '#',
        svg: <HRSVGSIDEBAR />,
    },

    {
        text: 'Domains',
        href: '#',
        svg: <CATALOGUESVGSIDEBAR />,
    },
    {
        text: 'Emails',
        href: '/settings/email',
        svg: <CATALOGUESVGSIDEBAR />,
    },
    {
        text: 'Branches',
        href: '#',
        svg: <CATALOGUESVGSIDEBAR />,
    },
    {
        text: 'Currencies',
        href: '#',
        svg: <CATALOGUESVGSIDEBAR />,
    },
    {
        text: 'Approvals',
        href: '#',
        svg: <CATALOGUESVGSIDEBAR />,
    },
    {
        text: 'Opening Balances',
        href: '#',
        svg: <CATALOGUESVGSIDEBAR />,
    },
];

export const Signsuboptions = [
    {
        text: 'Proposals',
        href: '#',
        svg: <PROPOSALSSVGSIDEBAR />,
    },
    {
        text: 'Customers',
        href: '#',
        svg: <HRSVGSIDEBAR />,
    },

    {
        text: 'Catalogue',
        href: '#',
        svg: <CATALOGUESVGSIDEBAR />,
    },
    {
        text: 'Inventory',
        href: '#',
        svg: <INVENTORYSVGSIDEBAR />,
    },
    {
        text: 'Request Signature',
        href: '#',
        svg: <REQUESTSVGSIDEBAR />,
    },
    {
        text: 'Templates',
        href: '#',
        svg: <TEMPLATESVGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
];

export const Assistsuboptions = [
    {
        text: 'Conversations',
        href: '#',
        svg: <CONVERSATINSVGSIDEBAR />,
    },
    {
        text: 'Mailbox',
        href: '#',
        svg: <MAILBOXSVGSIDEBAR />,
    },

    {
        text: 'Calls',
        href: '#',
        svg: <CALLSSVGSIDEBAR />,
    },
    {
        text: 'Tickets',
        href: '#',
        svg: <NOTESSVGSIDEBAR />,
    },
    {
        text: 'Automation',
        href: '#',
        svg: <AUTOMATIONSVGSIDEBAR />,
    },
    {
        text: 'Wowl AI',
        href: '#',
        svg: <WOWLSVGSIDEBAR />,
    },
    {
        text: 'Request Signature',
        href: '#',
        svg: <REQUESTSIGNSVGSIDEBAR />,
    },
    {
        text: 'Templates',
        href: '#',
        svg: <TEMPLATESVGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
];

export const Assuresuboptions = [
    {
        text: 'ID Verifications',
        href: '#',
        svg: <IDSVGSIDEBAR />,
    },
    {
        text: 'Clients',
        href: '#',
        svg: <CLIENTSVGSIDEBAR />,
    },

    {
        text: 'Contacts',
        href: '#',
        svg: <MYFILESSVGSIDEBAR />,
    },

    {
        text: 'Monitoring',
        href: '#',
        svg: <MONITORSVGSIDEBAR />,
    },
    {
        text: 'Compliance',
        href: '#',
        svg: <COMPLAINCESVGSIDEBAR />,
    },
    {
        text: 'Employment',
        href: '#',
        svg: <EMPLOYMENTSVGSIDEBAR />,
    },
    {
        text: 'Credit Reports',
        href: '#',
        svg: <CREDITSVGSIDEBAR />,
    },

    {
        text: 'New Check',
        href: '#',
        svg: <NEWSVGSIDEBAR />,
    },
    {
        text: 'Staff',
        href: '#',
        svg: <STAFFSVGSIDEBAR />,
    },
    {
        text: 'Learn',
        href: '#',
        svg: <LEARNSVGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
];

export const Practicesuboptions = [
    {
        text: 'Insights',
        href: '#',
        svg: <INSIGHTSSVGSIDEBAR />,
    },
    {
        text: 'Clients',
        href: '#',
        svg: <CLIENTSVGSIDEBAR />,
    },

    {
        text: 'Calendar',
        href: '#',
        svg: <CALENDERSVGSIDEBAR />,
    },

    {
        text: 'Reports',
        href: '#',
        svg: <NOTESSVGSIDEBAR />,
    },
    {
        text: 'Integrations',
        href: '#',
        svg: <INTEGRATIONSVGSIDEBAR />,
    },
    {
        text: 'Invoicing',
        href: '#',
        svg: <INVOICESVGSIDEBAR />,
    },
    {
        text: 'Timesheets',
        href: '#',
        svg: <TIMESHEETSVGSIDEBAR />,
    },

    {
        text: 'Filings',
        href: '#',
        svg: <FILLINGSVGSIDEBAR />,
    },
    {
        text: 'Activity Feed',
        href: '#',
        svg: <ACTIVITYSVGSIDEBAR />,
    },
    {
        text: 'Help',
        href: '#',
        svg: <HELPSVGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
];

export const Syncsuboptions = [
    {
        text: 'Activity Feed',
        href: '#',
        svg: <SVGACTIVITYSIDEBAR />,
    },
    {
        text: 'Integrations',
        href: '#',
        svg: <INTEGSVGSIDEBAR />,
    },

    {
        text: 'Connections',
        href: '#',
        svg: <CONNECTIONSVGSIDEBAR />,
    },

    {
        text: 'Webhooks',
        href: '#',
        svg: <WEBHOOKSSVGSIDEBAR />,
    },
    {
        text: 'Logs',
        href: '#',
        svg: <LOGSSVGSIDEBAR />,
    },
    {
        text: 'API keys',
        href: '#',
        svg: <APIKEYSVGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
    {
        text: 'Help',
        href: '#',
        svg: <HELPSVGSIDEBAR />,
    },
];

export const SUBOPTNOTIFY = [
    {
        text: 'Overview',
        href: '#',
        svg: <SVGACTIVITYSIDEBAR />,
    },
    {
        text: 'Integrations',
        href: '#',
        svg: <INTEGSVGSIDEBAR />,
    },

    {
        text: 'Connections',
        href: '#',
        svg: <CONNECTIONSVGSIDEBAR />,
    },

    {
        text: 'Webhooks',
        href: '#',
        svg: <WEBHOOKSSVGSIDEBAR />,
    },
    {
        text: 'Logs',
        href: '#',
        svg: <LOGSSVGSIDEBAR />,
    },
    {
        text: 'Embedded </br> Components',
        href: '#',
        svg: <APIKEYSVGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
    {
        text: 'Help',
        href: '#',
        svg: <HELPSVGSIDEBAR />,
    },
];

export const Paysuboptions = [
    {
        text: 'Billing',
        href: '#',
        svg: <BILLINGSVGSIDEBAR />,
    },
    {
        text: 'Catalog',
        href: '#',
        svg: <SVGCATALOGSIDEBAR />,
    },

    {
        text: 'Checkout',
        href: '#',
        svg: <CHECKOUTSVGSIDEBAR />,
    },

    {
        text: 'Analytics',
        href: '#',
        svg: <ANALYTICSSVGSIDEBAR />,
    },
    {
        text: 'Logs',
        href: '#',
        svg: <SVGLOGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
    {
        text: 'Guide',
        href: '#',
        svg: <NOTESSVGSIDEBAR />,
    },
];

export const Protectsuboptions = [
    {
        text: 'Trademarks',
        href: '#',
        svg: <TRADEMARKSSVGSIDEBAR />,
    },
    {
        text: 'Clients',
        href: '#',
        svg: <SVGCLIENTSIDEBAR />,
    },

    {
        text: 'Monitoring',
        href: '#',
        svg: <MONITORSVGSIDEBAR />,
    },

    {
        text: 'Applications',
        href: '#',
        svg: <APPLICATIONSVGSIDEBAR />,
    },
    {
        text: 'Help',
        href: '#',
        svg: <HELPSVGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
];

export const Connectsuboptions = [
    {
        text: 'Messaging',
        href: '#',
        svg: <MESSAGINGSVGSIDEBAR />,
    },
    {
        text: 'Calling',
        href: '#',
        svg: <CALLSSVGSIDEBAR />,
    },

    {
        text: 'Email',
        href: '#',
        svg: <EMAILSVGSIDEBAR />,
    },

    {
        text: 'Phone Numbers',
        href: '#',
        svg: <PHONESVGSIDEBAR />,
    },
    {
        text: 'Integrations',
        href: '#',
        svg: <HELPSVGSIDEBAR />,
    },
    {
        text: 'Recordings',
        href: '#',
        svg: <RECORDINGSVGSIDEBAR />,
    },

    {
        text: 'Settings',
        href: '#',
        svg: <SETTINGSVDSIDEBAR />,
    },
];

export const launchsuboptions = [
    {
        text: 'Register a Business',
        href: '#',
        svg: <SVGREGISTERSIDEBAR />,
    },
    {
        text: 'Onboard Existing Company',
        href: '#',
        svg: <ONBOARDINGSVGSIDEBAR />,
    },
    {
        text: 'Agent',
        href: '#',
        svg: <AGENTSVGSIDEBAR />,
    },

    {
        text: 'Mailroom',
        href: '#',
        svg: <EMAILSVGSIDEBAR />,
    },

    {
        text: 'Accounting',
        href: '#',
        svg: <ACCOUNTANTSVGSIDEBAR />,
    },
    {
        text: 'Banking',
        href: '#',
        svg: <BANKSVGSIDEBAR />,
    },
    {
        text: 'Equity',
        href: '#',
        svg: <EQUITYSVGSIDEBAR />,
    },

    {
        text: 'Rewards',
        href: '#',
        svg: <REWARDSSVGSIDEBAR />,
    },
    {
        text: 'Refer and Earn',
        href: '#',
        svg: <REFERSVGSIDEBAR />,
    },
];

export const InventoryDropDown = [
    {
        text: 'Products',
        href: '#',
    },
    {
        text: 'Price List',
        href: '#',
    },
    {
        text: 'Place holder',
        href: '#',
    },
];
export const PeopleDropDown = [
    {
        text: 'Time Tracking',
        href: '#',
    },
    {
        text: 'Create expense Claim',
        href: '#',
    },
    {
        text: 'Mileage Tracker',
        href: '#',
    },
];

export const createCompanyDetail = [
    {
        title: 'Record',
        data: 'Without Receipt',
        link: '#',
    },
    {
        title: 'Import',
        data: 'bank Feed',
        link: '#',
    },
    {
        title: 'Create',
        data: 'Invoice',
        link: create_invoice_path,
    },
];

export const contacts = [
    {
        text: 'null',
        href: '#',
    },
];

export const Transaction = [
    {
        text: 'null',
        href: '#',
    },
];

export const Documents = [
    {
        text: 'null',
        href: '#',
    },
];

export const Fillings = [
    {
        text: 'VAT Returns',
        href: '#',
    },
];

export const MyBryxo = [
    {
        text: 'Tenant',
        href: '/settings/email',
        svg: <TENANTSVGSIDEBAR />,
    },
    {
        text: 'Organisation',
        href: '#',
        svg: <ORGANIZATIONSVGSIDEBAR />,
    },
];

export const MyAppsAndServices = [
    {
        text: 'SmartBooks',
        href: '#',
    },
    {
        text: 'BryxoCRM',
        href: '#',
    },
    {
        text: 'BryxoSign',
        href: '#',
    },

    {
        text: 'BryxoAssist',
        href: '#',
    },

    {
        text: 'BryxoPractice',
        href: '#',
    },
    {
        text: 'BryxoConnect',
        href: '#',
    },
];

export const Subscriptions = [
    {
        text: 'My invoices',
        href: '#',
    },
    {
        text: 'Payment Options',
        href: '#',
    },
    {
        text: 'Billing Details',
        href: '#',
    },

    {
        text: 'Transactions history',
        href: '#',
    },

    {
        text: 'Subscription Balance',
        href: '#',
    },
];

export const TagAPartner = [
    {
        text: 'Add user',
        href: '#',
    },
    {
        text: 'Lists',
        href: '#',
    },
    {
        text: 'Invoice',
        href: '#',
    },
];

// export const FreeService = [
//     {
//         text: 'Charts',
//         href: '#',
//     },
//     {
//         text: 'Widgets',
//         href: '#',
//     },
//     {
//         text: 'Font Icons',
//         href: '#',
//     },
//     {
//         text: 'Drag and Drop',
//         href: '#',
//     },
// ];

// People Dropdown
export const People = [
    {
        text: 'Personnel',
        href: '#',
    },
    {
        text: 'Payroll',
        href: '#',
    },
    {
        text: 'IT / Assets',
        href: '#',
    },
    {
        text: 'Reports',
        href: '#',
    },
    {
        text: 'Integrations',
        href: '#',
    },
    {
        text: 'HR',
        href: '#',
    },
    {
        text: 'Rota',
        href: '#',
    },
    {
        text: 'Recruitment',
        href: '#',
    },
    {
        text: 'Settings',
        href: '#',
    },
];
