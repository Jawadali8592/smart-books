import IconBook from '@/components/icon/icon-book';
import { email_notification_page_path, filings_settings_page_path, opening_balance_detail_page_path, org_settings_page_path } from '../links/ALL_links';

export const OrganisationSettingsLinks = {
    heading: 'Organisation',
    headingSvg: (
        <>
            <IconBook />
        </>
    ),
    links: [
        { title: 'Profile', href: org_settings_page_path },

        { title: 'Opening Balances', href: opening_balance_detail_page_path },
    ],
};
export const TaxesSettingsLinks = {
    heading: 'Taxes',
    headingSvg: (
        <>
            <IconBook />
        </>
    ),
    links: [{ title: 'Taxes', href: filings_settings_page_path }],
};
export const NotificationAndReminderSettingsLinks = {
    heading: 'Reminders & Notifications',
    headingSvg: (
        <>
            <IconBook />
        </>
    ),
    links: [{ title: 'Email Notifications', href: email_notification_page_path }],
};

export const settings_notification = [
    {
        text: 'Email Notification',
        href: email_notification_page_path,
        svg: null,
    },
];

export const access_manager = [
    {
        text: 'Members',
        href: '/access-managment/members',
        svg: null,
    },
    {
        text: 'Roles',
        href: '/access-managment/roles',
        svg: null,
    },
    // {
    //     text: 'Permissions',
    //     href: email_notification_page_path,
    //     svg: null,
    // },
    // {
    //     text: 'Groups',
    //     href: email_notification_page_path,
    //     svg: null,
    // },
    // {
    //     text: 'Audit Logs',
    //     href: email_notification_page_path,
    //     svg: null,
    // },
    // {
    //     text: 'API Scopes',
    //     href: email_notification_page_path,
    //     svg: null,
    // },
];


export const OnlinePayments = [
    {
        text: 'Payment Gateways',
        href: '/integrations',
        svg: null,
    },
    
];
