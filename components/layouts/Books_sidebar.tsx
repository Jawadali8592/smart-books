'use client';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { toggleSidebar } from '@/store/themeConfigSlice';
import AnimateHeight from 'react-animate-height';
import { IRootState } from '@/store';
import { useState, useRef, useEffect } from 'react';
import IconCaretsDown from '@/components/icon/icon-carets-down';
import IconMenuDashboard from '@/components/icon/menu/icon-menu-dashboard';
import IconCaretDown from '@/components/icon/icon-caret-down';

import { getTranslation } from '@/i18n';
import {
    SalesDropDown,
    InsighgtsSuBOPtins,
    FillingsSuboptions,
    Nexus,
    ProductsDropDown,
    ExpenseDropDown,
    TaxesOptions,
    ContactsOptions,
    DriveOptions,
    SmartHubDropDown,
} from '../../books-utilities/JSON';

import { usePathname } from 'next/navigation';
import IconMenuNexus from '../icon/menu/icon-menu-nexus';
import IconMenuFilling from '../icon/menu/icon-menu-filling';

import { books_starting_path } from '../module_paths';
import { Sidebar_dynamic_link } from './Sidebar_dynamic_link';
import IconShoppingCart from '../icon/icon-shopping-cart';
import IconShoppingBag from '../icon/icon-shopping-bag';
import Dropdown2 from '../dropdown2';
import IconMenuHome from '../icon/menu/icon-menu-home';
import { ManageCurrentCompany } from '@/console-utilities/hooks/manage_org_for_nav';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import User_profile_dropdown from './header/user_profile/User_profile_dropdown';
import current_company_hook from '@/books-utilities/context/current_company_states';
import InviteSvg from '../icon/sidebar/icon-my-invite';
import HelpSvgSideBAr from '../icon/sidebar/HelpSvgSideBAr';
import ProductandServiceSvg from '../icon/icon-product-and-Sevice';
import TaxesSvg from '../icon/icon-taxes';
import SmartHubSvg from '../icon/icon-smart-hub';
import ContactsSvg from '../icon/icon-contacts';
import DriveSvg from '../icon/icon-drive';
import BooksSettingSideBar from './bookssidebars/BooksSettingSideBar';
import settings_sidebar_hook from '@/books-utilities/context/settings_sidebar_hooks';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { books_home_page_path } from '@/books-utilities/links/ALL_links';
import useContactModule from '@/store/module-hooks/ContactAccess';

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

const Books_sidebar = () => {
    const { current_company } = current_company_hook();
    // const [isSettings, setIsSettings] = useState<boolean>(false);
    const { toggle_settings_sidebar, set_toggle_settings_sidebar } = settings_sidebar_hook();
    const { main_url } = main_url_hook();
    const dispatch = useDispatch();
    const { t } = getTranslation();
    const pathname = usePathname();
    var isInitialRoute = pathname === '/' || pathname === '/referrals' || pathname === '/settings/email' || pathname === '/tag-partner';
    var isCreateOrg = pathname.includes('/org/create');
    const [currentMenu, setCurrentMenu] = useState<string>('');
    const [errorSubMenu, setErrorSubMenu] = useState(false);
    const [allToggles, setAllToggle] = useState([]);
    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const semidark = useSelector((state: IRootState) => state.themeConfig.semidark);
    var isCreateContact = useContactModule('create_customer');
    var isViewContact = useContactModule('view_customer');
    const toggleMenu = (value: string) => {
        setCurrentMenu((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    useEffect(() => {
        const selector = document.querySelector('.sidebar ul a[href="' + window.location.pathname + '"]');
        if (selector) {
            selector.classList.add('active');
            const ul: any = selector.closest('ul.sub-menu');
            if (ul) {
                let ele: any = ul.closest('li.menu').querySelectorAll('.nav-link') || [];
                if (ele.length) {
                    ele = ele[0];
                    setTimeout(() => {
                        ele.click();
                    });
                }
            }
        }
    }, []);

    useEffect(() => {
        setActiveRoute();
        if (window.innerWidth < 1024 && themeConfig.sidebar) {
            dispatch(toggleSidebar());
        }
    }, [pathname]);

    const setActiveRoute = () => {
        let allLinks = document.querySelectorAll('.sidebar ul a.active');
        for (let i = 0; i < allLinks.length; i++) {
            const element = allLinks[i];
            element?.classList.remove('active');
        }
        const selector = document.querySelector('.sidebar ul a[href="' + window.location.pathname + '"]');
        selector?.classList.add('active');
    };

    const options = [{}];

    async function getTogglesServerSide() {
        // try {
        //     // var unleashToggles = await getServerToggle();
        //     // setAllToggle();
        // } catch (error) {
        //     console.log('Something went wrong while fetching toggles', error.message);
        // }
    }

    useEffect(() => {
        getTogglesServerSide();
    }, [pathname]);

    const isSideBar = allToggles?.find((items) => items?.name === 'APP_SIDEBAR_ENABLED');

    const [organizationData, setOrganizationData] = useState<OrganizationDataType | null>(null);
    const [user_data, setUser_data] = useState<any | null>(null);

    async function GetOrgData() {
        try {
            const CurrentOrganizationData = await ManageCurrentCompany();
            let SessionUser = await loggeduser();
            setOrganizationData(CurrentOrganizationData);
            setUser_data(SessionUser?.user);
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        GetOrgData();
    }, [pathname]);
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

    const BacktoConsole = () => {
        // This will give you the full URL, e.g. "https://mydomain.com/dashboard?page=2"
        const currentUrl = window.location.href;
        console.log(currentUrl);
        // Store it in localStorage
        localStorage.setItem('myCurrentUrl', currentUrl);
        window.location.assign('https://console.bryxo.com/');
    };

    const sidebarRef = useRef(null);
    const [sidebarWidth, setSidebarWidth] = useState(0);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const observer = new ResizeObserver((entries) => {
            if (!entries || entries.length === 0) return;
            const { width } = entries[0].contentRect;
            setSidebarWidth(width);
        });

        if (sidebarRef.current) {
            observer.observe(sidebarRef.current);
        }

        return () => {
            if (sidebarRef.current) {
                observer.unobserve(sidebarRef.current);
            }
        };
    }, []);

    return (
        <div className={semidark ? 'dark' : ''}>
            <nav
                className={`sidebar fixed bottom-0 top-0 z-50 h-full min-h-screen w-[260px] shadow-[5px_0_25px_0_rgba(94,92,154,0.1)] transition-all duration-300 ${semidark ? 'text-white-dark' : ''}`}
            >
                <div ref={sidebarRef} className="h-full bg-white dark:bg-black">
                    <div className="flex items-center justify-between overflow-hidden px-4 py-3">
                        <div className="flex w-full items-center gap-2 ">
                            <button type="button" className="main-logo  flex shrink-0 items-center gap-2">
                                <button type="button" onClick={BacktoConsole} className="group h-6 w-6 object-contain pl-2">
                                    <IconCaretDown className="hidden h-5 w-5 rotate-90 object-contain group-hover:block" />
                                    <img className=" inline w-5 object-contain group-hover:hidden" src="/books/images/BooksNew.webp" alt="logo" />
                                </button>
                                <span className="">
                                    <DynamicLinkCover link={main_url + books_home_page_path} className={''}>
                                        <img className="hidden w-full max-w-[145px] md:inline ltr:-ml-1 rtl:-mr-1" src="/books/images/Bookstext.webp" alt="logo" />

                                        {/* {smartbooksmainlogo} */}
                                    </DynamicLinkCover>
                                </span>
                                <img className="inline w-7 md:hidden ltr:-ml-1 rtl:-mr-1" src="/books/assets/images/logomini.svg" alt="logo" />
                            </button>
                        </div>

                        <button
                            type="button"
                            className="collapse-icon mt-1 flex h-8 w-8 items-center rounded-full transition duration-300 hover:bg-gray-500/10 dark:text-white-light dark:hover:bg-dark-light/10 rtl:rotate-180"
                            onClick={() => dispatch(toggleSidebar())}
                        >
                            <IconCaretsDown className="m-auto rotate-90" />
                        </button>
                    </div>

                    {isCreateOrg ? (
                        <></>
                    ) : (
                        <>
                            {/* profile componenet */}
                            <ul className="">
                                <li>
                                    <div className="my-4">
                                        <Dropdown2
                                            btnClassName={'w-full relative z-50'}
                                            placement={'right-start'}
                                            button={
                                                <li className="menu nav-item space-y-0.5 border-b p-4 py-0">
                                                    <button type="button" className={`${currentMenu === 'profile' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('profile')}>
                                                        <div className="flex items-center">
                                                            {current_company?.logo ? (
                                                                <>
                                                                    <img className="h-7 w-8  rounded-md  object-contain" src={current_company?.logo || ''} alt="userProfile" />
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <img
                                                                        className="h-6 w-6 rounded-md object-contain"
                                                                        src={`https://cloud.appwrite.io/v1/avatars/initials?name=${current_company?.name}&background=2D2D63`}
                                                                        alt="userProfile"
                                                                    />
                                                                </>
                                                            )}

                                                            <span className="w-[200px] overflow-hidden text-ellipsis text-left text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                {t(`${current_company?.name || 'Profile'}`)}
                                                            </span>
                                                        </div>

                                                        <div className={currentMenu !== 'profile' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>
                                                </li>
                                            }
                                        >
                                            <User_profile_dropdown
                                                org={organizationData}
                                                user={user_data}
                                                isOpen={isOpen}
                                                setIsOpen={setIsOpen}
                                                toggleAccordion={toggleAccordion}
                                                isOpen2={isOpen2}
                                                setIsOpen2={setIsOpen2}
                                                toggleAccordion2={toggleAccordion2}
                                            />
                                        </Dropdown2>
                                    </div>
                                </li>
                            </ul>
                            {/* profile componenet */}
                            {toggle_settings_sidebar ? (
                                <BooksSettingSideBar setIsSettings={set_toggle_settings_sidebar} />
                            ) : (
                                <PerfectScrollbar className="relative mt-5 h-[calc(80vh-80px)] pb-6">
                                    <ul className="relative space-y-0.5 p-4 py-0 font-semibold">
                                        <>
                                            <div>
                                                {/* My bryxo */}
                                                <li className="menu nav-item">
                                                    <h2 className="nav-link group -mx-4 mb-1 flex items-center bg-white-light/30 px-6 py-3 font-extrabold uppercase dark:bg-dark dark:bg-opacity-[0.08]">
                                                        <DynamicLinkCover link={main_url + books_home_page_path} className={'flex '}>
                                                            <IconMenuHome className="shrink-0" />

                                                            <span className="font-nunito text-sm/normal text-[#0E1726] group-hover:text-primary dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                {t('HOME')}
                                                            </span>
                                                        </DynamicLinkCover>
                                                    </h2>
                                                </li>
                                                {/* workspaces */}
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'workspaces' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('workspaces')}>
                                                        <div className="flex items-center">
                                                            <IconMenuNexus className="shrink-0 group-hover:!text-primary" />
                                                            <span className="font-nunito text-sm/normal font-medium text-[#0E1726] dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                {t('Workspaces')}
                                                            </span>
                                                        </div>
                                                        <div className={currentMenu !== 'workspaces' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'workspaces' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {/* Main items (Tasks, Notebook) */}
                                                            {Nexus?.filter((item) => item.type === 'main').map((value, index) => (
                                                                <li key={`main-${index}`} className="mb-1">
                                                                    <Link href={value.href} className="flex items-center rounded px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                                                                        {value.svg && <span className="mr-3">{value.svg}</span>}
                                                                        <span>{value.text}</span>
                                                                    </Link>
                                                                </li>
                                                            ))}

                                                            {/* Spaces section header */}
                                                            <li className="px-4 py-1">
                                                                <span className="text-[14px] font-semibold tracking-wider  text-[#888EA8]">Spaces</span>
                                                            </li>

                                                            {/* Space items */}
                                                            {Nexus?.filter((item) => item.type === 'space').map((value, index) => (
                                                                <li key={`space-${index}`} className="mb-1">
                                                                    <Link href={value.href} className="flex items-center rounded px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ">
                                                                        {value.svg && <span className="mr-3">{value.svg}</span>}
                                                                        <span>{value.text}</span>
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>

                                                {/* work space */}
                                                {/* <li className="menu nav-item ">
                                                    <button type="button" className={`${currentMenu === 'workspace' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('workspace')}>
                                                        <div className="flex items-center">
                                                            <IconMenuWorkspace className="shrink-0 group-hover:!text-primary" />
                                                            <span className="font-nunito text-[#0E1726] font-medium text-sm/normal dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Workspace')}</span>
                                                        </div>

                                                    </button>
                                                </li> */}

                                                {/* <div className={currentMenu !== 'workspace' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div> */}
                                                {/* income dropdown */}
                                                {/* <li className="menu nav-item">
                                        <button type="button" className={`${currentMenu === 'sales' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('sales')}>
                                            <div className="flex items-center">
                                                <IconShoppingCart className="shrink-0 group-hover:!text-primary" />
                                                <span className="font-nunito text-[#0E1726] font-medium text-sm/normal dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Income')}</span>
                                            </div>
                                        </button>
                                    </li> */}

                                                <li className="menu nav-item ">
                                                    <button type="button" className={`${currentMenu === 'sales' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('sales')}>
                                                        <div className="flex items-center">
                                                            <IconShoppingCart className="shrink-0 group-hover:!text-primary" />
                                                            <span className="font-nunito text-sm/normal font-medium text-[#0E1726] dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                {t('Income')}
                                                            </span>
                                                        </div>

                                                        <div className={currentMenu !== 'sales' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'sales' ? 'auto' : 0}>
                                                        <ul className=" sub-menu text-gray-500">
                                                            {SalesDropDown?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Sidebar_dynamic_link
                                                                            key={index + 'dropdown'}
                                                                            href={value.href}
                                                                            text={value.text}
                                                                            svg={value?.svg}
                                                                            start_path={books_starting_path}
                                                                        />
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>

                                                {/* income dropdown */}

                                                {/* expense dropdown */}
                                                {/* <li className="menu nav-item">
                                        <button type="button" className={`${currentMenu === 'purchases' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('purchases')}>
                                            <div className="flex items-center">
                                                <IconShoppingBag className="shrink-0 group-hover:!text-primary" />
                                                <span className="font-nunito text-[#0E1726] font-medium text-sm/normal dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Expenses')}</span>
                                            </div>
                                        </button>
                                    </li> */}
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'purchases' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('purchases')}>
                                                        <div className="flex items-center">
                                                            <IconShoppingBag className="shrink-0 group-hover:!text-primary" />
                                                            <span className="font-nunito text-sm/normal font-medium text-[#0E1726] dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                {t('Expenses')}
                                                            </span>
                                                        </div>

                                                        <div className={currentMenu !== 'purchases' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'purchases' ? 'auto' : 0}>
                                                        <ul className=" sub-menu text-gray-500">
                                                            {ExpenseDropDown?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Sidebar_dynamic_link
                                                                            key={index + 'dropdown'}
                                                                            href={value.href}
                                                                            text={value.text}
                                                                            svg={value?.svg}
                                                                            start_path={books_starting_path}
                                                                        />
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                {/* expense dropdown */}

                                                {/* products */}
                                                {/* <li className="menu nav-item">
                                        <button type="button" className={`${currentMenu === 'products' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('products')}>
                                            <div className="flex items-center">
                                                <ProductandServiceSvg className="shrink-0 group-hover:!text-primary" />
                                                <span className="font-nunito text-[#0E1726] font-medium text-sm/normal dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Products & Services')}</span>
                                            </div>
                                        </button>
                                    </li> */}
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'products' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('products')}>
                                                        <div className="flex items-center">
                                                            <ProductandServiceSvg className="shrink-0 group-hover:!text-primary" />
                                                            <span className="font-nunito text-sm/normal font-medium text-[#0E1726] dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                {t('Products & Services')}
                                                            </span>
                                                        </div>

                                                        <div className={currentMenu !== 'products' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'products' ? 'auto' : 0}>
                                                        <ul className=" sub-menu text-gray-500">
                                                            {ProductsDropDown?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Sidebar_dynamic_link
                                                                            key={index + 'dropdown'}
                                                                            href={value.href}
                                                                            text={value.text}
                                                                            svg={value?.svg}
                                                                            start_path={books_starting_path}
                                                                        />
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                {/* products */}

                                                <li className="menu nav-item ">
                                                    <button type="button" className={`${currentMenu === 'insights' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('insights')}>
                                                        <div className="flex items-center">
                                                            <IconMenuDashboard className="shrink-0 group-hover:!text-primary" />
                                                            <span className="font-nunito text-sm/normal font-medium text-[#0E1726] dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                {t('Insights')}
                                                            </span>
                                                        </div>

                                                        <div className={currentMenu !== 'insights' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'insights' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {InsighgtsSuBOPtins?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Sidebar_dynamic_link
                                                                            key={index + 'dropdown'}
                                                                            href={value.href}
                                                                            text={value.text}
                                                                            svg={value?.svg}
                                                                            start_path={books_starting_path}
                                                                        />
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>

                                                {/* taxes */}
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'taxes' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('taxes')}>
                                                        <div className="flex items-center">
                                                            <TaxesSvg className="shrink-0 group-hover:!text-primary" />
                                                            <span className="font-nunito text-sm/normal font-medium text-[#0E1726] dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                {t('Taxes')}
                                                            </span>
                                                        </div>
                                                        <div className={currentMenu !== 'taxes' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'taxes' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {TaxesOptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Sidebar_dynamic_link
                                                                            key={index + 'dropdown'}
                                                                            href={value.href}
                                                                            text={value.text}
                                                                            svg={value?.svg}
                                                                            start_path={books_starting_path}
                                                                        />
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>

                                                {/* smarthub dropdown */}
                                                <li className="menu nav-item">
                                                    {/* <li className="menu nav-item">
                                        <Link href={'#'} type="button" className={`${currentMenu === 'smarthub' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('smarthub')}>
                                            <div className="flex items-center">
                                                <SmartHubSvg className="shrink-0 group-hover:!text-primary" />
                                                <span className="font-nunito text-[#0E1726] font-medium text-sm/normal dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Smart Hub')}</span>
                                            </div>
                                        </Link>
                                    </li> */}
                                                    <button type="button" className={`${currentMenu === 'accountant' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('accountant')}>
                                                        <div className="flex items-center">
                                                            <SmartHubSvg className="shrink-0 group-hover:!text-primary" />
                                                            <span className="font-nunito text-sm/normal font-medium text-[#0E1726] dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                {t('Smart Hub')}
                                                            </span>
                                                        </div>

                                                        <div className={currentMenu !== 'accountant' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'accountant' ? 'auto' : 0}>
                                                        <ul className=" sub-menu text-gray-500">
                                                            {/* {AccountantDropDown?.map((value, index) => (
                                                        <div key={index}>
                                                            <li>
                                                                <Sidebar_dynamic_link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} start_path={books_starting_path} />
                                                            </li>
                                                        </div>
                                                    ))} */}
                                                            {SmartHubDropDown?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Sidebar_dynamic_link
                                                                            key={index + 'dropdown'}
                                                                            href={value.href}
                                                                            text={value.text}
                                                                            svg={value?.svg}
                                                                            start_path={books_starting_path}
                                                                        />
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                {/* smarthub dropdown */}

                                                {/* insights */}
                                                {/* <li className="menu nav-item">
                                        <Link href={'#'} type="button" className={`${currentMenu === 'insights' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('insights')}>
                                            <div className="flex items-center">
                                                <InsightsSvg className="shrink-0 group-hover:!text-primary" />
                                                <span className="font-nunito text-[#0E1726] font-medium text-sm/normal dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Insights')}</span>
                                            </div>
                                        </Link>
                                    </li> */}

                                                {!isCreateContact && !isViewContact ? null : (
                                                    <li className="menu nav-item">
                                                        <button type="button" className={`${currentMenu === 'contacts' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('contacts')}>
                                                            <div className="flex items-center">
                                                                <ContactsSvg className="shrink-0 group-hover:!text-primary" />
                                                                <span className="font-nunito text-sm/normal font-medium text-[#0E1726] dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">
                                                                    {t('Contacts')}
                                                                </span>
                                                            </div>

                                                            <div className={currentMenu !== 'contacts' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                                <IconCaretDown />
                                                            </div>
                                                        </button>

                                                        <AnimateHeight duration={300} height={currentMenu === 'contacts' ? 'auto' : 0}>
                                                            <ul className="sub-menu text-gray-500">
                                                                {ContactsOptions?.map((value, index) => (
                                                                    <div key={index}>
                                                                        <li>
                                                                            <Sidebar_dynamic_link
                                                                                key={index + 'dropdown'}
                                                                                href={value.href}
                                                                                text={value.text}
                                                                                svg={value?.svg}
                                                                                start_path={books_starting_path}
                                                                            />
                                                                        </li>
                                                                    </div>
                                                                ))}
                                                            </ul>
                                                        </AnimateHeight>
                                                    </li>
                                                )}

                                                {/* drive */}
                                                {/* <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'drive' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('drive')}>
                                                        <div className="flex items-center">
                                                            <DriveSvg className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Drive')}</span>
                                                        </div>
                                                        <div className={currentMenu !== 'drive' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'drive' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {DriveOptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li> */}
                                                {/* drive */}

                                                {!!(isSideBar && isSideBar.enabled) && (
                                                    <>
                                                        <li className="menu nav-item ">
                                                            <button
                                                                type="button"
                                                                className={`${currentMenu === 'fillings' ? 'active' : ''} nav-link group w-full`}
                                                                onClick={() => toggleMenu('fillings')}
                                                            >
                                                                <div className="flex items-center">
                                                                    <IconMenuFilling className="shrink-0 group-hover:!text-primary" />
                                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Fillings')}</span>
                                                                </div>

                                                                <div className={currentMenu !== 'fillings' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                                    <IconCaretDown />
                                                                </div>
                                                            </button>

                                                            <AnimateHeight duration={300} height={currentMenu === 'fillings' ? 'auto' : 0}>
                                                                <ul className="sub-menu text-gray-500">
                                                                    {FillingsSuboptions?.map((value, index) => (
                                                                        <div key={index}>
                                                                            {/* <li className="rounded-md p-3 before:bg-gray-300 hover:bg-gray-100 hover:text-primary hover:before:!bg-primary dark:before:bg-gray-500 dark:hover:bg-gray-900 dark:hover:text-primary">
                                                                        <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} />
                                                                    </li> */}
                                                                            <li>
                                                                                <Link href={value.href}>{value.text}</Link>
                                                                            </li>
                                                                        </div>
                                                                    ))}
                                                                </ul>
                                                            </AnimateHeight>
                                                        </li>
                                                    </>
                                                )}
                                            </div>
                                        </>

                                        {/* Feedback or bugs */}
                                        {/* <li className="menu nav-item -mx-4 pt-10">
                                            <div className="flex items-center justify-between">
                                                <span className="group flex w-full cursor-pointer items-center justify-center gap-2 border-r border-t border-gray-300 px-3 py-2 hover:bg-primary hover:bg-opacity-10">
                                                    <InviteSvg className="shrink-0 group-hover:!text-primary" /> <span className="group-hover:!text-primary">Invite</span>{' '}
                                                </span>
                                                <span className="group flex w-full cursor-pointer items-center justify-center gap-2 border-t border-gray-300 px-3 py-2 hover:bg-primary hover:bg-opacity-10">
                                                    <HelpSvgSideBAr className="shrink-0  group-hover:!text-primary" />
                                                    <span className=" group-hover:!text-primary">Help</span>
                                                </span>
                                            </div>
                                        </li> */}
                                    </ul>
                                </PerfectScrollbar>
                            )}

                            <div className="menu nav-item absolute bottom-0  mt-5 w-full bg-white dark:bg-black">
                                <div className="flex items-center justify-between">
                                    {sidebarWidth <= 200 ? (
                                        // Show only icons when width is 80px or less
                                        <>
                                            <div className="mx-4 flex flex-col items-center justify-center gap-2 border-t">
                                                <span className="group flex w-full cursor-pointer items-center justify-center gap-2  px-3 py-2 hover:bg-primary hover:bg-opacity-10">
                                                    <InviteSvg className="shrink-0 group-hover:!text-primary" />
                                                </span>
                                                <span className="group flex w-full cursor-pointer items-center justify-center gap-2   px-3 py-2 hover:bg-primary hover:bg-opacity-10">
                                                    <HelpSvgSideBAr className="shrink-0 group-hover:!text-primary" />
                                                </span>
                                            </div>
                                        </>
                                    ) : (
                                        // Show full div when width is greater than 80px
                                        <>
                                            <span className="group flex w-full cursor-pointer items-center justify-center gap-2 border-r border-t border-gray-300 px-3 py-2 hover:bg-primary hover:bg-opacity-10">
                                                <InviteSvg className="shrink-0 group-hover:!text-primary" />
                                                <span className="group-hover:!text-primary">Invite</span>
                                            </span>
                                            <span className="group flex w-full cursor-pointer items-center justify-center gap-2 border-t border-gray-300 px-3 py-2 hover:bg-primary hover:bg-opacity-10">
                                                <HelpSvgSideBAr className="shrink-0 group-hover:!text-primary" />
                                                <span className="group-hover:!text-primary">Help</span>
                                            </span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </nav>
        </div>
    );
};

export default Books_sidebar;
