'use client';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import OutsideClickHandler from 'react-outside-click-handler';
import Link from 'next/link';
import { IRootState } from '@/store';
import { toggleTheme, toggleSidebar, toggleRTL } from '@/store/themeConfigSlice';
import Dropdown from '@/components/dropdown';
import IconMenu from '@/components/icon/icon-menu';
import IconCalendar from '@/components/icon/icon-calendar';
import IconEdit from '@/components/icon/icon-edit';
import IconChatNotification from '@/components/icon/icon-chat-notification';
import IconSearch from '@/components/icon/icon-search';
import IconXCircle from '@/components/icon/icon-x-circle';
import IconInfoCircle from '@/components/icon/icon-info-circle';
import IconBellBing from '@/components/icon/icon-bell-bing';
import IconLogout from '@/components/icon/icon-logout';
import IconMenuDashboard from '@/components/icon/menu/icon-menu-dashboard';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconMenuApps from '@/components/icon/menu/icon-menu-apps';
import IconMenuComponents from '@/components/icon/menu/icon-menu-components';
import IconMenuElements from '@/components/icon/menu/icon-menu-elements';
import IconMenuDatatables from '@/components/icon/menu/icon-menu-datatables';
import IconMenuForms from '@/components/icon/menu/icon-menu-forms';
import IconMenuPages from '@/components/icon/menu/icon-menu-pages';
import IconMenuMore from '@/components/icon/menu/icon-menu-more';
import { usePathname, useRouter } from 'next/navigation';
import { getTranslation } from '@/i18n';
import {
    AISvg,
    ArrowDropDownSvg,
    ArrowDropDownSvgwhite,
    ArrowProfileSvg,
    ArrowProfileSvgblack,
    ArrowProfileSvgwhite,
    BuildingSvg,
    BuildingSvgblue,
    CircleSvg,
    CircleSvgwhite,
    CollegeBuildingSvg,
    CollegeBuildingSvgblue,
    DailSvg,
    DailSvgwhite,
    EuroSvg,
    EuroSvgblue,
    GoToSvgblue,
    GridIconSvg,
    MailSvg,
    PersonSvg,
    PersonSvgblue,
    PersonTickSvg,
    PersonTickSvgblue,
    PhoneSvg,
    PlusIconSvg,
    PlusIconSvgWhite,
    ProfileSettingSvg,
    ProfileSettingSvgwhite,
    RecentSvg,
    RecentSvgwhite,
    SettingSvg,
    SettingSvgwhite,
    ShopSvg,
    ShopSvgwhite,
    UpgradeSvg,
    UploadSvg,
    UploadSvgwhite,
} from '../GlobalSvg';

import { ManageCurrentCompany } from '@/console-utilities/hooks/manage_org_for_nav';
import Dropdown2 from '../dropdown2';
import Activity from '@/headerlayoututils/Activity';
import Plus from '@/headerlayoututils/Plus';
import Store from '@/headerlayoututils/Store';
import Appsmenu from '@/headerlayoututils/Appsmenu';
import Dialpad from '@/headerlayoututils/Dialpad';
import Help from '@/headerlayoututils/Help';
import Plussmartboooks from '@/headerlayoututils/Plussmartboooks';
import Searchbarbooks from '@/headerlayoututils/Searchbarbooks';
import NotificationDropDown from './header/NotificationDropDown';
import User_profile_dropdown from './header/user_profile/User_profile_dropdown';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import IconUser from '../icon/icon-user';
import IconMail from '../icon/icon-mail';
import IconLockDots from '../icon/icon-lock-dots';
import Logout_component from '../auth/logout/Logout_component';
import settings_sidebar_hook from '@/books-utilities/context/settings_sidebar_hooks';
import {
    add_bulk_expenses_path,
    add_expenses_mileage_path,
    add_expenses_path,
    add_manual_journal_page_path,
    add_new_creditnote_path,
    add_new_record_payments_path,
    adfinstepurl,
    banking_page_path,
    books_home_page_path,
    chart_of_accounts_page_path,
    console_create_orgs_page_path,
    console_manage_orgs_page_path,
    contacts_path,
    create_books_orgs_page_path,
    create_invoice_path,
    creditnotes_path,
    customers_page_path,
    expenses_path,
    filings_settings_page_path,
    hmrc_filings_page_path,
    items_page_path,
    manage_orgs_page_path,
    manual_journals_page_path,
    new_reccurring_invoices_path,
    reccurring_invoices_path,
    receivables_path,
    record_payments_path,
    reports_page_path,
    settings_page_path,
    suppliers_page_path,
} from '@/books-utilities/links/ALL_links';
import Image from 'next/image';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import main_url_hook from '@/books-utilities/context/main_url_states';
import IconMenuNexus from '../icon/menu/icon-menu-nexus';
import IconShoppingCart from '../icon/icon-shopping-cart';
import IconShoppingBag from '../icon/icon-shopping-bag';
import ProductandServiceSvg from '../icon/icon-product-and-Sevice';
import TaxesSvg from '../icon/icon-taxes';
import SmartHubSvg from '../icon/icon-smart-hub';
import ContactsSvg from '../icon/icon-contacts';
import DriveSvg from '../icon/icon-drive';
import check_user_companies from '@/books-utilities/utils/actions/check_user';
import ClickAwayListener from 'react-click-away-listener';
import HeaderSearchDropdown from './header/HeaderSearchDropdown';

interface OrganizationDataType {
    id: string;
    name: string;
    tenant_id: string;
    org_email: string | null;
    business_type: string;
    primary_contact: string;
    title: string;
    first_name: string;
    last_name: string;
    soft_delete: boolean;
    org_domain: string | null;
    org_email_domain: string | null;
    mobile_number: string | null;
    sms_sender_id: string | null;
    smtp_server: string | null;
    smtp_username: string | null;
    smtp_password: string | null;
    smtp_port: number | null;
    smtp_encryption: string | null;
    modules: string | null;
    branding: string | null;
    time_zone: string;
    languages: string;
    org_size: string | null;
    is_active: boolean;
    manager: string;
    tax_label: string | null;
    tax_registration_number: string | null;
    tax_registration_date: string | null;
    tax_scheme: string | null;
    tax_status: boolean;
    tax_residency: string | null;
    jurisdiction: string | null;
    localization: string | null;
    county: string | null;
    apartment: string | null;
    town: string | null;
    country: string;
    industry: string;
    type: string;
    address_1: string;
    address_2: string;
    city: string;
    reg_no: string;
    phone: string;
    post_code: string;
    vat_status: boolean;
    trade_status: string | null;
    data_center: string | null;
    default: boolean;
    createdAt: string;
    updatedAt: string;
}

const Header = () => {
    const pathname = usePathname();

    // var is_console_layout = pathname.includes('/console-org/') || pathname.includes(create_books_orgs_page_path);
    var is_console_layout = pathname.includes(console_create_orgs_page_path) || pathname.includes(console_manage_orgs_page_path);

    // let isCreateOrg =
    //     pathname.includes(console_create_orgs_page_path) ||
    //     pathname.includes(console_manage_orgs_page_path) ||
    //     pathname.includes(create_books_orgs_page_path) ||
    //     pathname.includes(manage_orgs_page_path);

    const { set_toggle_settings_sidebar } = settings_sidebar_hook();

    function checkAppSettings(pathname: string): string {
        switch (pathname) {
            case '/':
                return '/settings/email';

            default:
                return '/';
        }
    }

    const dispatch = useDispatch();
    const router = useRouter();
    const { t, i18n } = getTranslation();
    const [organizationData, setOrganizationData] = useState<OrganizationDataType | null>(null);
    const [user_data, setUser_data] = useState<any | null>(null);
    const [isCreateOrg, setIsCreateOrg] = useState<any | null>(null);
    const [IsprofileOpen, setIsprofileOpen] = useState<any | null>(false);
    const [isSearchDropDownOpen, setIsSearchDropDown] = useState(false);

    const handleSearchDropDown = useCallback((e) => {
        const { value } = e.target;

        if (value.length > 0) {
            setIsSearchDropDown(true);
        } else {
            setIsSearchDropDown(false);
        }
    }, []);

    async function GetOrgData() {
        try {
            const CurrentOrganizationData = await ManageCurrentCompany();
            const booksOrgs = await check_user_companies();
            let booksOrgsLength = booksOrgs?.booksOrgLength;
            // console.log(booksOrgsLength);
            let SessionUser = await loggeduser();
            setIsCreateOrg(() => booksOrgsLength <= 0);
            setOrganizationData(CurrentOrganizationData);
            setUser_data(SessionUser?.user);
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        GetOrgData();
    }, [pathname]);

    useEffect(() => {
        const selector = document.querySelector('ul.horizontal-menu a[href="' + window.location.pathname + '"]');
        if (selector) {
            const all: any = document.querySelectorAll('ul.horizontal-menu .nav-link.active');
            for (let i = 0; i < all.length; i++) {
                all[0]?.classList.remove('active');
            }

            let allLinks = document.querySelectorAll('ul.horizontal-menu a.active');
            for (let i = 0; i < allLinks.length; i++) {
                const element = allLinks[i];
                element?.classList.remove('active');
            }
            selector?.classList.add('active');

            const ul: any = selector.closest('ul.sub-menu');
            if (ul) {
                let ele: any = ul.closest('li.menu').querySelectorAll('.nav-link');
                if (ele) {
                    ele = ele[0];
                    setTimeout(() => {
                        ele?.classList.add('active');
                    });
                }
            }
        }
    }, [pathname]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const setLocale = (flag: string) => {
        if (flag.toLowerCase() === 'ae') {
            dispatch(toggleRTL('rtl'));
        } else {
            dispatch(toggleRTL('ltr'));
        }
        router.refresh();
    };

    function createMarkup(messages: any) {
        return { __html: messages };
    }

    const [messages, setMessages] = useState([
        {
            id: 1,
            image: '<span class="grid place-content-center w-9 h-9 rounded-full bg-success-light dark:bg-success text-success dark:text-success-light"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></span>',
            title: 'Congratulations!',
            message: 'Your OS has been updated.',
            time: '1hr',
        },
        {
            id: 2,
            image: '<span class="grid place-content-center w-9 h-9 rounded-full bg-info-light dark:bg-info text-info dark:text-info-light"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg></span>',
            title: 'Did you know?',
            message: 'You can switch between artboards.',
            time: '2hr',
        },
        {
            id: 3,
            image: '<span class="grid place-content-center w-9 h-9 rounded-full bg-danger-light dark:bg-danger text-danger dark:text-danger-light"> <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></span>',
            title: 'Something went wrong!',
            message: 'Send Reposrt',
            time: '2days',
        },
        {
            id: 4,
            image: '<span class="grid place-content-center w-9 h-9 rounded-full bg-warning-light dark:bg-warning text-warning dark:text-warning-light"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round">    <circle cx="12" cy="12" r="10"></circle>    <line x1="12" y1="8" x2="12" y2="12"></line>    <line x1="12" y1="16" x2="12.01" y2="16"></line></svg></span>',
            title: 'Warning',
            message: 'Your password strength is low.',
            time: '5days',
        },
    ]);

    const removeMessage = (value: number) => {
        setMessages(messages.filter((user) => user.id !== value));
    };

    const [notifications, setNotifications] = useState([
        {
            id: 1,
            profile: 'user-profile.jpeg',
            message: '<strong class="text-sm mr-1">John Doe</strong>invite you to <strong>Prototyping</strong>',
            time: '45 min ago',
        },
        {
            id: 2,
            profile: 'profile-34.jpeg',
            message: '<strong class="text-sm mr-1">Adam Nolan</strong>mentioned you to <strong>UX Basics</strong>',
            time: '9h Ago',
        },
        {
            id: 3,
            profile: 'profile-16.jpeg',
            message: '<strong class="text-sm mr-1">Anna Morgan</strong>Upload a file',
            time: '9h Ago',
        },
    ]);

    const removeNotification = (value: number) => {
        setNotifications(notifications.filter((user) => user.id !== value));
    };

    const [search, setSearch] = useState(false);

    const [isOpen, setIsOpen] = useState(false);

    // Toggle function to open/close accordion
    const toggleAccordion = () => {
        setIsOpen((prev) => !prev);
    };

    const [isOpen2, setIsOpen2] = useState(false);

    // Toggle function to open/close accordion
    const toggleAccordion2 = () => {
        setIsOpen2((prev) => !prev);
    };


const { main_url } = main_url_hook();
    const hiddenSidebarPaths = [console_create_orgs_page_path, console_manage_orgs_page_path, '/books/org/manage', '/'];

  const isSidebarHidden =
        hiddenSidebarPaths.includes(pathname) ||
        /\/books\/[a-zA-Z0-9-]+\/org\/create/.test(pathname) ||
        pathname.includes(create_invoice_path) ||
        pathname.includes(add_new_record_payments_path) ||
        pathname.includes(add_expenses_path) ||
        pathname.includes(add_expenses_mileage_path) ||
        pathname.includes(new_reccurring_invoices_path) ||
        pathname.includes(add_bulk_expenses_path) ||
        pathname.includes(create_books_orgs_page_path) ||
        pathname.includes(add_new_creditnote_path) ||
        pathname.includes(add_manual_journal_page_path) ||
        pathname.includes(adfinstepurl) ||
        pathname.includes("/pages/error401"); 

    return (
        <header className={`z-40 ${themeConfig.semidark && themeConfig.menu === 'horizontal' ? 'dark' : ''}`}>
            <div className="shadow-sm">
                <div className="relative flex w-full items-center bg-white px-5 py-2.5 dark:bg-black">
                    {is_console_layout ? (
                        <>
                            <Link href="/" className="main-logo flex shrink-0 items-center">
                                <Image src={'/books/icons/consoleicon.svg'} alt="Smart Books" width={150} height={80} className="mx-auto" />
                            </Link>
                        </>
                    ) : (
                        <>
                            <div className="horizontal-logo flex items-center justify-between lg:hidden ltr:mr-2 rtl:ml-2">
                                <DynamicLinkCover link={main_url + books_home_page_path} className={''}>
                                    <img className="hidden w-28 md:inline ltr:-ml-1 rtl:-mr-1" src="/books/images/smartbooksnew.webp" alt="logo" />
                                </DynamicLinkCover>
                                {/* <Link href="/" className="main-logo flex shrink-0 items-center">
                                  
                                </Link> */}
                                <button
                                    type="button"
                                    className="collapse-icon flex flex-none rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:text-[#d0d2d6] dark:hover:bg-dark/60 dark:hover:text-primary lg:hidden ltr:ml-2 rtl:mr-2"
                                    onClick={() => dispatch(toggleSidebar())}
                                >
                                    <IconMenu className="h-5 w-5" />
                                </button>
                            </div>
                        </>
                    )}

                    <div className="hidden sm:block ltr:mr-2 rtl:ml-2">
                        <ul className="flex items-center space-x-2 dark:text-[#d0d2d6] rtl:space-x-reverse"></ul>
                    </div>

                    <div
                        className={`flex items-center ${
                            pathname === '/org/create' && 'justify-end'
                        } space-x-1.5 dark:text-[#d0d2d6] sm:flex-1 lg:space-x-2 ltr:ml-auto ltr:sm:ml-0 rtl:mr-auto rtl:space-x-reverse sm:rtl:mr-0`}
                    >
                        {isCreateOrg ? (
                            <div className="w-full "></div>
                        ) : (
                            <div className="flex w-full max-w-[550px] items-center gap-2 sm:mx-auto">
                                <div className="flex w-full items-center justify-center rounded-md sm:border">
                                    <form
                                        className={`${search && '!block'} absolute inset-x-0 top-1/2 z-10 mx-4 hidden w-full -translate-y-1/2 sm:relative sm:top-0 sm:mx-0 sm:block sm:translate-y-0`}
                                        onSubmit={() => setSearch(false)}
                                    >
                                        <div className="relative w-full">
                                            <input
                                                type="text"
                                                className="peer dark:placeholder:!text-white form-input w-full border-none bg-gray-100 placeholder:tracking-widest sm:bg-transparent ltr:pl-9 ltr:pr-9 ltr:sm:pr-4 rtl:pl-9 rtl:pr-9 rtl:sm:pl-4"
                                                placeholder="Search"
                                                onKeyUp={handleSearchDropDown}
                                            />
                                            <button type="button" className="absolute inset-0 h-9 w-9 appearance-none peer-focus:text-primary ltr:right-auto rtl:left-auto">
                                                <IconSearch className="mx-auto" />
                                            </button>
                                            {/* <button
                                                type="button"
                                                className="absolute top-1/2 block -translate-y-1/2 hover:opacity-80 sm:hidden ltr:right-2 rtl:left-2"
                                                onClick={() => setSearch(false)}
                                            >
                                                <IconXCircle />
                                            </button> */}
                                            {isSearchDropDownOpen && (
                                                <OutsideClickHandler onOutsideClick={() => setIsSearchDropDown(false)}>
                                                    <HeaderSearchDropdown />
                                                </OutsideClickHandler>
                                            )}
                                        </div>
                                    </form>
                                    {/* <div className="flex items-center gap-1 sm:hidden">
                                        <button
                                            type="button"
                                            onClick={() => setSearch(!search)}
                                            className="search_btn rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 dark:bg-dark/40 dark:hover:bg-dark/60 sm:hidden"
                                        >
                                            <IconSearch className="mx-auto h-4.5 w-4.5 dark:text-[#d0d2d6]" />
                                        </button>
                                        <Link
                                            href="/"
                                            className="block shrink-0 rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60 sm:hidden"
                                        >
                                            {AISvg}
                                        </Link>
                                    </div>
                                    <div className="hidden items-center gap-2 border-l border-r px-2 py-1 sm:flex lg:px-4">
                                        <Link href="/" className="block rounded-full bg-white-light/40 p-1.5 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60">
                                            {AISvg}
                                        </Link>
                                        <p className="hidden whitespace-nowrap text-light_black_two dark:text-white xl:block">Wowl AI</p>
                                    </div> */}
                                </div>
                            </div>
                        )}

                        {/* WowlAi DailPad Circle */}

                        {!isCreateOrg && (
                            <>
                                {/* <hr className='' style={{ borderRight: '1.5px solid #000000', height: '33px', opacity: '20%' }} /> */}
                                <hr className="!border-r !h-[33px] !opacity-20 !border-black dark:!border-white" />
                                {/* <div className="hidden items-center gap-2 border-r px-4 xl:flex">
                                    <div className="flex items-center gap-2 rounded-md bg-primary bg-opacity-10 p-2">
                                        <Link href="/" className="">
                                            {UpgradeSvg}
                                        </Link>
                                        <p className="text-primary">Upgrade</p>
                                    </div>
                                </div> */}
                                {/* <div className="hidden items-center gap-2 border-r px-4 xl:flex">
                                    <Link href="/" className="block rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60">
                                        {AISvg}
                                    </Link>
                                    <p className="text-[#4361EE]">Wowl AI</p>
                                </div> */}
                                {/* <Link href="/" className="hidden rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60 lg:block">
                                    <div className="cursor-pointer dark:hidden"> {UploadSvg}</div>
                                    <div className="hidden cursor-pointer dark:block">{UploadSvgwhite}</div>
                                </Link> */}
                                {/* <Plus /> */}

                                {/* <Dialpad /> */}
                                <Activity />
                            </>
                        )}

                        {/* <Help /> */}
                        {isCreateOrg ? null : <NotificationDropDown userId={user_data?.id} />}

                        {/* {pathname != '/org/create' && (
                            <>
                                <DynamicLinkCover
                                    // onClick={() => {
                                    //     set_toggle_settings_sidebar(true);
                                    // }}
                                    link={main_url + settings_page_path}
                                    className="block rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60"
                                >
                                    <div className="cursor-pointer dark:hidden"> {SettingSvg}</div>
                                    <div className="hidden cursor-pointer dark:block">{SettingSvgwhite}</div>
                                </DynamicLinkCover>
                            </>
                        )} */}

                        {/* Setting and Shop */}
                        {/* <div className="dropdown shrink-0">
                            <Dropdown
                                offset={[0, 8]}
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="block p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                                button={i18n.language && <img className="object-cover w-5 h-5 rounded-full" src={`/books/assets/images/flags/${i18n.language.toUpperCase()}.svg`} alt="flag" />}
                            >
                                <ul className="grid w-[280px] grid-cols-2 gap-2 !px-2 font-semibold text-dark dark:text-white-dark dark:text-white-light/90">
                                    {themeConfig.languageList.map((item: any) => {
                                        return (
                                            <li key={item.code}>
                                                <button
                                                    type="button"
                                                    className={`flex w-full hover:text-primary ${i18n.language === item.code ? 'bg-primary/10 text-primary' : ''}`}
                                                    onClick={() => {
                                                        i18n.changeLanguage(item.code);
                                                        setLocale(item.code);
                                                    }}
                                                >
                                                    <img src={`/books/assets/images/flags/${item.code.toUpperCase()}.svg`} alt="flag" className="object-cover w-5 h-5 rounded-full" />
                                                    <span className="ltr:ml-3 rtl:mr-3">{item.name}</span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </Dropdown>
                        </div> */}
                        {/* Message */}
                        {/* <div className="dropdown shrink-0">
                            <Dropdown
                                offset={[0, 8]}
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="block p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                                button={<IconMailDot />}
                            >
                                <ul className="w-[300px] !py-0 text-xs text-dark dark:text-white-dark sm:w-[375px]">
                                    <li className="mb-5" onClick={(e) => e.stopPropagation()}>
                                        <div className="relative !h-[68px] w-full overflow-hidden rounded-t-md p-5 text-white hover:!bg-transparent">
                                            <div className="bg- absolute inset-0 h-full w-full bg-[url(/books/assets/images/menu-heade.jpg)] bg-cover bg-center bg-no-repeat"></div>
                                            <div className="bg- absolute inset-0 h-full w-full bg-[url(/books/assets/images/menu-heade.jpg)] bg-cover bg-center bg-no-repeat"></div>
                                            <h4 className="relative z-10 text-lg font-semibold">Messages</h4>
                                        </div>
                                    </li>
                                    {messages.length > 0 ? (
                                        <>
                                            <li onClick={(e) => e.stopPropagation()}>
                                                {messages.map((message) => {
                                                    return (
                                                        <div key={message.id} className="flex items-center px-5 py-3">
                                                            <div dangerouslySetInnerHTML={createMarkup(message.image)}></div>
                                                            <span className="px-3 dark:text-gray-500">
                                                                <div className="text-sm font-semibold dark:text-white-light/90">{message.title}</div>
                                                                <div>{message.message}</div>
                                                            </span>
                                                            <span className="px-1 font-semibold whitespace-pre rounded bg-white-dark/20 text-dark/60 dark:text-white-dark ltr:ml-auto ltr:mr-2 rtl:ml-2 rtl:mr-auto">
                                                                {message.time}
                                                            </span>
                                                            <button type="button" className="text-neutral-300 hover:text-danger" onClick={() => removeMessage(message.id)}>
                                                                <IconXCircle />
                                                            </button>
                                                        </div>
                                                    );
                                                })}
                                            </li>
                                            <li className="mt-5 text-center border-t border-white-light dark:border-white/10">
                                                <button type="button" className="group !h-[48px] justify-center !py-4 font-semibold text-primary dark:text-gray-400">
                                                    <span className="group-hover:underline ltr:mr-1 rtl:ml-1">VIEW ALL ACTIVITIES</span>
                                                    <IconArrowLeft className="transition duration-300 group-hover:translate-x-1 ltr:ml-1 rtl:mr-1" />
                                                </button>
                                            </li>
                                        </>
                                    ) : (
                                        <li className="mb-5" onClick={(e) => e.stopPropagation()}>
                                            <button type="button" className="!grid min-h-[200px] place-content-center text-lg hover:!bg-transparent">
                                                <div className="mx-auto mb-4 text-white rounded-full ring-4 ring-primary/30">
                                                    <IconInfoCircle fill={true} className="w-10 h-10" />
                                                </div>
                                                No data available.
                                            </button>
                                        </li>
                                    )}
                                </ul>
                            </Dropdown>
                        </div> */}
                        {/* Message */}

                        {/* <div className="dropdown shrink-0">
                            <Dropdown
                                offset={[0, 8]}
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="relative block p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                                button={
                                    <span>
                                        <IconBellBing />
                                        <span className="absolute top-0 flex h-3 w-3 ltr:right-0 rtl:left-0">
                                            <span className="absolute -top-[3px] inline-flex h-full w-full animate-ping rounded-full bg-success/50 opacity-75 ltr:-left-[3px] rtl:-right-[3px]"></span>
                                            <span className="relative inline-flex h-[6px] w-[6px] rounded-full bg-success"></span>
                                        </span>
                                    </span>
                                }
                            >
                                <ul className="w-[300px] divide-y !py-0 text-dark dark:divide-white/10 dark:text-white-dark sm:w-[350px]">
                                    <li onClick={(e) => e.stopPropagation()}>
                                        <div className="flex items-center justify-between px-4 py-2 font-semibold">
                                            <h4 className="text-lg">Notification</h4>
                                            {notifications.length ? <span className="badge bg-primary/80">{notifications.length}New</span> : ''}
                                        </div>
                                    </li>
                                    {notifications.length > 0 ? (
                                        <>
                                            {notifications.map((notification) => {
                                                return (
                                                    <li key={notification.id} className="dark:text-white-light/90" onClick={(e) => e.stopPropagation()}>
                                                        <div className="group flex items-center px-4 py-2">
                                                            <div className="grid place-content-center rounded">
                                                                <div className="relative h-12 w-12">
                                                                    <img className="h-12 w-12 rounded-full object-cover" alt="profile" src={`/books/assets/images/${notification.profile}`} />
                                                                    <span className="absolute bottom-0 right-[6px] block h-2 w-2 rounded-full bg-success"></span>
                                                                </div>
                                                            </div>
                                                            <div className="flex flex-auto ltr:pl-3 rtl:pr-3">
                                                                <div className="ltr:pr-3 rtl:pl-3">
                                                                    <h6
                                                                        dangerouslySetInnerHTML={{
                                                                            __html: notification.message,
                                                                        }}
                                                                    ></h6>
                                                                    <span className="block text-xs font-normal dark:text-gray-500">{notification.time}</span>
                                                                </div>
                                                                <button
                                                                    type="button"
                                                                    className="text-neutral-300 opacity-0 hover:text-danger group-hover:opacity-100 ltr:ml-auto rtl:mr-auto"
                                                                    onClick={() => removeNotification(notification.id)}
                                                                >
                                                                    <IconXCircle />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </li>
                                                );
                                            })}
                                            <li>
                                                <div className="p-4">
                                                    <button className="btn btn-primary btn-small block w-full">Read All Notifications</button>
                                                </div>
                                            </li>
                                        </>
                                    ) : (
                                        <li onClick={(e) => e.stopPropagation()}>
                                            <button type="button" className="!grid min-h-[200px] place-content-center text-lg hover:!bg-transparent">
                                                <div className="mx-auto mb-4 rounded-full ring-4 ring-primary/30">
                                                    <IconInfoCircle fill={true} className="h-10 w-10 text-primary" />
                                                </div>
                                                No data available.
                                            </button>
                                        </li>
                                    )}
                                </ul>
                            </Dropdown>
                        </div> */}

                        {/* {!(pathname === '/org/create' || pathname === '/org/manage') && (
                            <div className="dropdown flex shrink-0">
                                <Dropdown2
                                    offset={[0, 8]}
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName="relative group block"
                                    button={
                                        <div className="flex items-center gap-2 rounded-full bg-white-light/40 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60">
                                            <img className="h-9 w-9 rounded-full object-cover saturate-50 group-hover:saturate-100" src="/books/assets/images/user-profile.jpeg" alt="userProfile" />
                                            <p className="hidden lg:inline">{organizationData?.name || 'Loading....'}</p>
                                            <div className="hidden lg:inline">
                                                <div className="cursor-pointer pr-2 dark:hidden"> {ArrowDropDownSvg}</div>
                                                <div className="hidden cursor-pointer pr-2 dark:block ">{ArrowDropDownSvgwhite}</div>
                                            </div>
                                        </div>
                                    }
                                >
                                    <User_profile_dropdown org={organizationData} user={user_data} isOpen={isOpen} setIsOpen={setIsOpen} toggleAccordion={toggleAccordion} isOpen2={isOpen2} setIsOpen2={setIsOpen2} toggleAccordion2={toggleAccordion2} />
                                </Dropdown2>
                            </div>
                        )} */}

                        <Appsmenu />

                        <div className="dropdown relative shrink-0">
                            <button
                                onClick={() => {
                                    setIsprofileOpen(!IsprofileOpen);
                                }}
                            >
                                {user_data?.img ? (
                                    <>
                                        {' '}
                                        <img className="h-8 w-8 rounded-full object-cover saturate-50 group-hover:saturate-100" src={user_data?.img} alt="userProfile" />
                                    </>
                                ) : (
                                    <>
                                        <img
                                            className="h-8 w-8 rounded-full object-cover saturate-50 group-hover:saturate-100"
                                            src={`https://cloud.appwrite.io/v1/avatars/initials?name=${user_data?.firstname}&background=2D2D63`}
                                            alt="userProfile"
                                        />
                                    </>
                                )}
                            </button>

                            {IsprofileOpen && (
                                <>
                                    <ClickAwayListener onClickAway={(event) => setIsprofileOpen(false)}>
                                        <div className="absolute right-0 top-[100%] z-10 rounded-md border bg-white shadow-sm dark:bg-black">
                                            <ul className="w-[230px] !py-0 font-semibold text-dark dark:text-white-dark dark:text-white-light/90">
                                                <li>
                                                    <div className="flex items-center px-4 py-4">
                                                        {user_data?.img ? (
                                                            <>
                                                                {' '}
                                                                <img className="h-9 w-9 rounded-full object-cover saturate-50 group-hover:saturate-100" src={user_data?.img} alt="userProfile" />
                                                            </>
                                                        ) : (
                                                            <>
                                                                <img
                                                                    className="h-9 w-9 rounded-full object-cover saturate-50 group-hover:saturate-100"
                                                                    src={`https://cloud.appwrite.io/v1/avatars/initials?name=${user_data?.firstname}&background=2D2D63`}
                                                                    alt="userProfile"
                                                                />
                                                               
                                                            </>
                                                        )}
                                                        <div className="truncate ltr:pl-4 rtl:pr-4">
                                                            <h4 className="text-base capitalize">
                                                                {user_data?.firstname || ''}
                                                                <span className="rounded bg-success-light px-1 text-xs text-success ltr:ml-2 rtl:ml-2">Pro</span>
                                                            </h4>
                                                            <button
                                                                type="button"
                                                                className="w-[150px] overflow-hidden text-ellipsis text-left text-black/60 hover:text-primary dark:text-dark-light/60 dark:hover:text-white"
                                                            >
                                                                {user_data?.email || ''}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <Link href="#" className="flex gap-1 p-2 dark:hover:text-white">
                                                        <IconUser className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                                        <span>Profile</span>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#" className="flex gap-1 p-2 dark:hover:text-white">
                                                        <IconMail className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />

                                                        <span>Inbox</span>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#" className="flex gap-1 p-2 dark:hover:text-white">
                                                        <IconLockDots className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                                        <span>Lock Screen</span>
                                                    </Link>
                                                </li>
                                                <li className="border-t border-white-light p-2 dark:border-white-light/10">
                                                    <Logout_component />
                                                </li>
                                            </ul>
                                        </div>
                                    </ClickAwayListener>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* horizontal menu */}
               
               
               
               {!isSidebarHidden && (



              
               
                <ul className="horizontal-menu hidden border-t  border-[#ebedf2] bg-white px-6 py-1.5 font-semibold text-black dark:border-[#191e3a] dark:bg-black dark:text-white-dark lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse">
                    <li className="menu nav-item group relative">
                        <button type="button" className="nav-link">
                            <div className="flex items-center">
                                <IconMenuNexus className="shrink-0 group-hover:!text-primary" />
                                <span className="px-1 group-hover:text-primary">{t('Workspaces')}</span>
                            </div>
                            <div className="right_arrow">
                                <IconCaretDown className="shrink-0 group-hover:!text-primary" />
                            </div>
                        </button>
                        <ul className="sub-menu">
                            <li>
                                <Link href="/todolist">{t('Tasks')}</Link>
                            </li>
                            <li>
                                <Link href="/notes">{t('Notebook')}</Link>
                            </li>

                              <li>
                                <Link href="/">{t('Everything')}</Link>
                            </li>
                            <li>
                                <Link href="/">{t('Team Space')}</Link>
                            </li>

                              <li>
                                <Link href="/todolist">{t('View all Spaces')}</Link>
                            </li>
                            <li>
                                <Link href="/notes">{t('Create Space')}</Link>
                            </li>
                        </ul>
                    </li>
                    <li className="menu nav-item group relative">
                        <button type="button" className="nav-link">
                            <div className="flex items-center">
                                <IconShoppingCart className="shrink-0 group-hover:!text-primary" />
                                <span className="px-1 group-hover:text-primary">{t('Income')}</span>
                            </div>
                            <div className="right_arrow">
                                <IconCaretDown className="shrink-0 group-hover:!text-primary" />
                            </div>
                        </button>
                        <ul className="sub-menu">
                            <li>
                                <DynamicLinkCover className={""} link={main_url + receivables_path}>{t('Invoices')}</DynamicLinkCover>
                            </li>
                            <li>

                                                                <DynamicLinkCover className={""} link={main_url + record_payments_path}>{t('Collect Payments')}</DynamicLinkCover>
                            </li>
                            <li>

                                 <DynamicLinkCover className={""} link={main_url + creditnotes_path}>{t('Credit notes')}</DynamicLinkCover>
                            </li>
                            <li>

                                 <DynamicLinkCover className={""} link={main_url + reccurring_invoices_path}>{t('Recurring Invoices')}</DynamicLinkCover>
                            </li>

                            {/* <li className="relative">
                                <button type="button">
                                    {t('invoice')}
                                    <div className="-rotate-90 ltr:ml-auto rtl:mr-auto rtl:rotate-90">
                                        <IconCaretDown className="shrink-0 group-hover:!text-primary"/>
                                    </div>
                                </button>
                                <ul className="absolute top-0 z-[10] hidden min-w-[180px] rounded bg-white p-0 py-2 text-dark shadow dark:bg-[#1b2e4b] dark:text-white-dark ltr:left-[95%] rtl:right-[95%]">
                                    <li>
                                        <Link href="/apps/invoice/list">{t('list')}</Link>
                                    </li>
                                    <li>
                                        <Link href="/apps/invoice/preview">{t('preview')}</Link>
                                    </li>
                                    <li>
                                        <Link href="/apps/invoice/add">{t('add')}</Link>
                                    </li>
                                    <li>
                                        <Link href="/apps/invoice/edit">{t('edit')}</Link>
                                    </li>
                                </ul>
                            </li> */}
                            {/* <li>
                                <Link href="/apps/calendar">{t('calendar')}</Link>
                            </li> */}
                        </ul>
                    </li>
                    <li className="menu nav-item group relative">
                        <button type="button" className="nav-link">
                            <div className="flex items-center">
                                <IconShoppingBag className="shrink-0 group-hover:!text-primary" />
                                <span className="px-1 group-hover:text-primary">{t('Expenses')}</span>
                            </div>
                            <div className="right_arrow">
                                <IconCaretDown className="shrink-0 group-hover:!text-primary" />
                            </div>
                        </button>
                        <ul className="sub-menu">
                             <li>

                                 <DynamicLinkCover className={""} link={main_url + expenses_path}>{t('Expenses')}</DynamicLinkCover>
                            </li>
                            <li>
                                 <DynamicLinkCover className={""} link={main_url + add_expenses_mileage_path}>{t('Record Mileage')}</DynamicLinkCover>

                            </li>
                            <li>
                                 <DynamicLinkCover className={""} link={main_url + add_bulk_expenses_path}>{t('Bulk Add Expenses')}</DynamicLinkCover>

                            </li>
                           
                        </ul>
                    </li>
                    <li className="menu nav-item group relative">
                        <button type="button" className="nav-link">
                            <div className="flex items-center">
                                <ProductandServiceSvg className="shrink-0 group-hover:!text-primary" />
                                <span className="px-1 group-hover:text-primary">{t('Products & Services')}</span>
                            </div>
                            <div className="right_arrow">
                                <IconCaretDown className="shrink-0 group-hover:!text-primary" />
                            </div>
                        </button>
                        <ul className="sub-menu">
                            
                                    <li>
                                 <DynamicLinkCover className={""} link={main_url + items_page_path}>{t('Items')}</DynamicLinkCover>

                            </li>
                        </ul>
                    </li>
                    <li className="menu nav-item group relative">
                        <button type="button" className="nav-link">
                            <div className="flex items-center">
                                <IconMenuDashboard className="shrink-0 group-hover:!text-primary" />
                                <span className="px-1 group-hover:!text-primary">{t('Insights')}</span>
                            </div>
                            <div className="right_arrow">
                                <IconCaretDown className="shrink-0 group-hover:!text-primary" />
                            </div>
                        </button>
                        <ul className="sub-menu">
                            <li>

                                 <DynamicLinkCover className={""} link={main_url + reports_page_path}>{t('Reports')}</DynamicLinkCover>

                            </li>
                        </ul>
                    </li>
                    <li className="menu nav-item group relative">
                        <button type="button" className="nav-link">
                            <div className="flex items-center">
                                <TaxesSvg className="shrink-0 group-hover:!text-primary" />
                                <span className="px-1 group-hover:!text-primary">{t('Taxes')}</span>
                            </div>
                            <div className="right_arrow">
                                <IconCaretDown className="shrink-0 group-hover:!text-primary" />
                            </div>
                        </button>
                        <ul className="sub-menu">
                            <li>
                                 <DynamicLinkCover className={""} link={main_url + hmrc_filings_page_path}>{t('HMRC')}</DynamicLinkCover>

                                  
                            </li>
                       
                            <li>

                                 <DynamicLinkCover className={""} link={main_url + filings_settings_page_path}>{t('MTD Settings')}</DynamicLinkCover>

                            </li>
                        </ul>
                    </li>
                    <li className="menu nav-item group relative">
                        <button type="button" className="nav-link">
                            <div className="flex items-center">
                                <SmartHubSvg className="shrink-0 group-hover:!text-primary" />
                                <span className="px-1 group-hover:!text-primary">{t('Smart Hub')}</span>
                            </div>
                            <div className="right_arrow">
                                <IconCaretDown className="shrink-0 group-hover:!text-primary" />
                            </div>
                        </button>
                        <ul className="sub-menu">
                            <li>

                                 <DynamicLinkCover className={""} link={main_url + banking_page_path}>{t('Banking')}</DynamicLinkCover>

                            </li>
                            <li>
                             
                                 <DynamicLinkCover className={""} link={main_url + manual_journals_page_path}>{t('Manual Journal')}</DynamicLinkCover>

                            </li>
                            <li>
                               

                                 <DynamicLinkCover className={""} link={main_url + chart_of_accounts_page_path}>{t('Chart of accounts')}</DynamicLinkCover>

                            </li>
                           
                        </ul>
                    </li>

                    <li className="menu nav-item group relative">
                        <button type="button" className="nav-link">
                            <div className="flex items-center">
                                <ContactsSvg className="shrink-0 group-hover:!text-primary" />
                                <span className="px-1 group-hover:!text-primary">{t('Contacts')}</span>
                            </div>
                            <div className="right_arrow">
                                <IconCaretDown className="shrink-0 group-hover:!text-primary" />
                            </div>
                        </button>
                        <ul className="sub-menu">
                            <li>

                                 <DynamicLinkCover className={""} link={main_url + contacts_path}>{t('All Contacts')}</DynamicLinkCover>

                            </li>
                            <li>

                                 <DynamicLinkCover className={""} link={main_url + customers_page_path}>{t('Customers')}</DynamicLinkCover>

                            </li>
                            <li>

                                 <DynamicLinkCover className={""} link={main_url + suppliers_page_path}>{t('Suppliers')}</DynamicLinkCover>

                            </li>
                           
                        </ul>
                    </li>
{/* 
                    <li className="menu nav-item group relative">
                        <button type="button" className="nav-link">
                            <div className="flex items-center">
                                <DriveSvg className="shrink-0 group-hover:!text-primary" />
                                <span className="px-1 group-hover:!text-primary">{t('Drive')}</span>
                            </div>
                            <div className="right_arrow">
                                <IconCaretDown className="shrink-0 group-hover:!text-primary" />
                            </div>
                        </button>
                        <ul className="sub-menu">
                            <li>
                                <Link href="">{t('Recent Files')}</Link>
                            </li>
                            <li>
                                <Link href="">{t('All Files')}</Link>
                            </li>
                            <li>
                                <Link href="">{t('Inbox')}</Link>
                            </li>
                            <li>
                                <Link href="">{t('Photos')}</Link>
                            </li>
                            <li>
                                <Link href="">{t('Labels')}</Link>
                            </li>
                            <li>
                                <Link href="">{t('Shared')}</Link>
                            </li>
                            <li>
                                <Link href="">{t('Trash')}</Link>
                            </li>
                        </ul>
                    </li> */}
                    
                </ul>


 )}

            </div>
        </header>
    );
};

export default Header;
