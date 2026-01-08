'use client';;
import PerfectScrollbar from 'react-perfect-scrollbar';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { toggleSidebar } from '@/store/themeConfigSlice';
import AnimateHeight from 'react-animate-height';
import { IRootState } from '@/store';
import { useState, useEffect } from 'react';
import IconCaretsDown from '@/components/icon/icon-carets-down';
import IconMenuDashboard from '@/components/icon/menu/icon-menu-dashboard';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconMinus from '@/components/icon/icon-minus';

import { getTranslation } from '@/i18n';
import {
SalesDropDown, MyBryxo, MyAppsAndServices, // PurchasesDropDown,
InsighgtsSuBOPtins, FillingsSuboptions, DriveSuboptions, contactsSuboptions, Visionsuboptions, crmsuboptions, Peoplesuboptions, Accesssuboptions, Signsuboptions, Assistsuboptions, Assuresuboptions, Practicesuboptions, Syncsuboptions, SUBOPTNOTIFY, Paysuboptions, Protectsuboptions, Connectsuboptions, launchsuboptions, TenantSettings, Bryxosubiptions, Paymentsuboption, Nexus
} from '../../books-utilities/JSON';

import { usePathname } from 'next/navigation';
import IconMyBryxo from '../icon/sidebar/icon-my-bryxo';
import MyApps from '../icon/sidebar/icon-my-apps';
import MySubscription from '../icon/sidebar/icon-subscription';
import MyTagAPartner from '../icon/sidebar/icon-tag-a-partner';
import FreeService from '../icon/sidebar/icon-free-service';
import ReferAndEarn from '../icon/sidebar/icon-refer-earn';
import FeedbackBugs from '../icon/sidebar/icon-feed';
import IconMenuPeople from '../icon/menu/icon-menu-people';
import IconMenuBooks from '../icon/menu/icon-menu-books';
import IconMenuNexus from '../icon/menu/icon-menu-nexus';
import IconMenuWorkspace from '../icon/menu/icon-menu-workspace';
import IconMenuFilling from '../icon/menu/icon-menu-filling';
import IconMenuDrive from '../icon/menu/icon-menu-drive';
import IconMenuContact from '../icon/menu/icon-menu-contact';
import IconMenuVision from '../icon/menu/icon-menu-vision';
import IconMenuCRM from '../icon/menu/icon-menu-crm';
import IconMenuAccess from '../icon/menu/icon-menu-access';
import IconMenuSign from '../icon/menu/icon-menu-sign';
import IconMenuAssist from '../icon/menu/icon-menu-asist';
import IconMenuAssure from '../icon/menu/icon-menu-assure';
import IconMenuPractice from '../icon/menu/icon-menu-practice';
import IconMenuSync from '../icon/menu/icon-menu-sync';
import IconMenuNotify from '../icon/menu/icon-menu-notify';
import IconMenuPay from '../icon/menu/icon-menu-pay';
import IconMenuProtect from '../icon/menu/icon-menu-protect';
import IconMenuConnect from '../icon/menu/icon-menu-connect';
import IconMenuLaunch from '../icon/menu/icon-menu-launch';
import USERBUILDINGICON from '../icon/subsidebar/USERBUILDINGICON';
import MEMBERSSVGSIDEBAR from '../icon/sidebar/MEMBERSSVGSIDEBAR';
import { books_starting_path, filings_starting_path } from '../module_paths';
import { Sidebar_dynamic_link } from './Sidebar_dynamic_link';

const Sidebar = () => {
    const dispatch = useDispatch();
    const { t } = getTranslation();
    const pathname = usePathname();
    var isInitialRoute = pathname === '/' || pathname === '/referrals' || pathname === '/settings/email' || pathname === '/tag-partner';
    const [currentMenu, setCurrentMenu] = useState<string>('');
    const [errorSubMenu, setErrorSubMenu] = useState(false);
    const [allToggles, setAllToggle] = useState([]);
    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const semidark = useSelector((state: IRootState) => state.themeConfig.semidark);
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
        //     var unleashToggles = await getServerToggle();
        //     setAllToggle(unleashToggles);
        // } catch (error) {
        //     console.log('Something went wrong while fetching toggles', error.message);
        // }
    }

    useEffect(() => {
        getTogglesServerSide();
    }, [pathname]);

    const isSideBar = allToggles?.find((items) => items?.name === 'APP_SIDEBAR_ENABLED');

    return (
        <div className={semidark ? 'dark' : ''}>
            <nav
                className={`sidebar fixed bottom-0 top-0 z-50 h-full min-h-screen w-[260px] shadow-[5px_0_25px_0_rgba(94,92,154,0.1)] transition-all duration-300 ${semidark ? 'text-white-dark' : ''}`}
            >
                <div className="h-full bg-white dark:bg-black">
                    {/* <div className="flex items-center justify-between px-4 py-3">
     <Link href="/" className="flex items-centermain-logo shrink-0">
         <Image src={'/books/images/smartbooks.svg'} className="w-full h-auto" width={100} height={100} alt="smartbooks logo" />
     </Link>
        <button
         type="button"
         className="flex items-center w-8 h-8 transition duration-300 rounded-full collapse-icon hover:bg-gray-500/10 dark:text-white-light dark:hover:bg-dark-light/10 rtl:rotate-180"
         onClick={() => dispatch(toggleSidebar())}
     >
         <IconCaretsDown className="m-auto rotate-90" />
     </button>
 </div> */}
                    <div className="flex items-center justify-between px-4 py-3">
                        <div className="flex items-center gap-2">
                            <button type="button" className="main-logo group flex shrink-0 items-center">
                                <img
                                    className="ml-[5px] w-7 flex-none align-middle text-2xl font-semibold group-hover:hidden dark:text-white-light lg:inline ltr:ml-1.5 rtl:mr-1.5"
                                    src="/books/assets/images/logomini.svg"
                                    alt="logo"
                                />
                                <IconCaretDown className="hidden h-7 w-7 rotate-90 object-contain group-hover:block" />
                                {/* <img className="hidden w-28 md:inline ltr:-ml-1 rtl:-mr-1" src="/books/assets/images/logo.svg" alt="logo" />
             <img className="inline w-7 md:hidden ltr:-ml-1 rtl:-mr-1" src="/books/assets/images/logomini.svg" alt="logo" /> */}
                                <Link href="/" className="mt-1 align-middle !font-joseph text-2xl font-black text-[#21649C] dark:text-white-light lg:inline ltr:ml-1.5 rtl:mr-1.5">
                                    BryxoOne
                                </Link>
                            </button>
                        </div>

                        <button
                            type="button"
                            className="collapse-icon flex h-8 w-8 items-center rounded-full transition duration-300 hover:bg-gray-500/10 dark:text-white-light dark:hover:bg-dark-light/10 rtl:rotate-180"
                            onClick={() => dispatch(toggleSidebar())}
                        >
                            <IconCaretsDown className="m-auto rotate-90" />
                        </button>
                    </div>
                    <PerfectScrollbar className="relative mt-5 h-[calc(100vh-80px)]">
                        <ul className="relative space-y-0.5 p-4 py-0 font-semibold">
                            {isInitialRoute ? (
                                <div>
                                    {/* My bryxo */}
                                    <li className="menu nav-item">
                                        <button type="button" className={`${currentMenu === 'Manage' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Manage')}>
                                            <div className="flex items-center">
                                                <IconMyBryxo className="shrink-0 group-hover:!text-primary" />
                                                <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Manage')}</span>
                                            </div>

                                            <div className={currentMenu !== 'Manage' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                <IconCaretDown />
                                            </div>
                                        </button>

                                        <AnimateHeight duration={300} height={currentMenu === 'Manage' ? 'auto' : 0}>
                                            <ul className="sub-menu text-gray-500">
                                                {MyBryxo?.map((value, index) => (
                                                    <div key={index}>
                                                        <li>
                                                            <Link href={value.href}>{value.text}</Link>

                                                            {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                        </li>
                                                    </div>
                                                ))}
                                            </ul>
                                        </AnimateHeight>
                                    </li>

                                    {/* My Apps and Services */}
                                    <li className="menu nav-item">
                                        <button
                                            type="button"
                                            className={`${currentMenu === 'My Apps and Services' ? 'active' : ''} nav-link group w-full`}
                                            onClick={() => toggleMenu('My Apps and Services')}
                                        >
                                            <div className="flex items-center">
                                                <MyApps className="shrink-0 group-hover:!text-primary" />
                                                <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('My Apps and Services')}</span>
                                            </div>

                                            <div className={currentMenu !== 'My Apps and Services' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                <IconCaretDown />
                                            </div>
                                        </button>

                                        <AnimateHeight duration={300} height={currentMenu === 'My Apps and Services' ? 'auto' : 0}>
                                            <ul className="sub-menu text-gray-500">
                                                {MyAppsAndServices?.map((value, index) => (
                                                    <div key={index}>
                                                        <li>
                                                            <Link href={value.href}>{value.text}</Link>

                                                            {/* <My_Link className="cursor-pointer" key={index + 'dropdown'} href={value.href} text={value.text} /> */}
                                                        </li>
                                                    </div>
                                                ))}
                                            </ul>
                                        </AnimateHeight>
                                    </li>

                                    {/* my Bryxo */}
                                    <li className="menu nav-item">
                                        <button type="button" className={`${currentMenu === 'My Bryxo' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('My Bryxo')}>
                                            <div className="flex items-center">
                                                <FreeService className="shrink-0 group-hover:!text-primary" />
                                                <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('My Bryxo')}</span>
                                            </div>

                                            <div className={currentMenu !== 'My Bryxo' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                <IconCaretDown />
                                            </div>
                                        </button>

                                        <AnimateHeight duration={300} height={currentMenu === 'My Bryxo' ? 'auto' : 0}>
                                            <ul className="sub-menu text-gray-500">
                                                {Bryxosubiptions?.map((value, index) => (
                                                    <div key={index}>
                                                        <li>
                                                            <Link href={value.href}>{value.text}</Link>

                                                            {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                        </li>
                                                    </div>
                                                ))}
                                            </ul>
                                        </AnimateHeight>
                                    </li>

                                    {/* Members */}
                                    <li className="menu nav-item">
                                        <button type="button" className={`${currentMenu === 'Members' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Members')}>
                                            <div className="flex items-center">
                                                <MEMBERSSVGSIDEBAR className="shrink-0 group-hover:!text-primary" />
                                                <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Members')}</span>
                                            </div>

                                            <div className={currentMenu !== 'Members' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                <IconCaretDown />
                                            </div>
                                        </button>

                                        <AnimateHeight duration={300} height={currentMenu === 'Members' ? 'auto' : 0}>
                                            <ul className="sub-menu text-gray-500">
                                                {SalesDropDown?.map((value, index) => (
                                                    <div key={index}>
                                                        <li>
                                                            <Link href={value.href}>{value.text}</Link>

                                                            {/* <My_Link className="cursor-pointer" key={index + 'dropdown'} href={value.href} text={value.text} /> */}
                                                        </li>
                                                    </div>
                                                ))}
                                            </ul>
                                        </AnimateHeight>
                                    </li>

                                    {/* Subscriptions */}
                                    <li className="menu nav-item">
                                        <button type="button" className={`${currentMenu === 'Payments' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Payments')}>
                                            <div className="flex items-center">
                                                <MySubscription className="shrink-0 group-hover:!text-primary" />
                                                <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Payments')}</span>
                                            </div>

                                            <div className={currentMenu !== 'Payments' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                <IconCaretDown />
                                            </div>
                                        </button>

                                        <AnimateHeight duration={300} height={currentMenu === 'Payments' ? 'auto' : 0}>
                                            <ul className="sub-menu text-gray-500">
                                                {Paymentsuboption?.map((value, index) => (
                                                    <div key={index}>
                                                        <li>
                                                            <Link href={value.href}>{value.text}</Link>

                                                            {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                        </li>
                                                    </div>
                                                ))}
                                            </ul>
                                        </AnimateHeight>
                                    </li>

                                    {/* Tag a Partner */}
                                    <li className="menu nav-item">
                                        <Link href={'/tag-partner'} className={`${currentMenu === 'Tag a Partner' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Tag a Partner')}>
                                            <div className="flex items-center">
                                                <MyTagAPartner className="shrink-0 group-hover:!text-primary" />
                                                <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Tag a Partner')}</span>
                                            </div>

                                            <div className={currentMenu !== 'Tag a Partner' ? '-rotate-90 rtl:rotate-90' : ''}>{/* <IconCaretDown /> */}</div>
                                        </Link>

                                        {/* <AnimateHeight duration={300} height={currentMenu === 'Tag a Partner' ? 'auto' : 0}>
                                            <ul className="sub-menu text-gray-500">
                                                {TagAPartner?.map((value, index) => (
                                                    <div key={index}>
                                                        <li>
                                                            <My_Link className="cursor-pointer" key={index + 'dropdown'} href={value.href} text={value.text} />
                                                        </li>
                                                    </div>
                                                ))}
                                            </ul>
                                        </AnimateHeight> */}
                                    </li>

                                    {/* Free Services */}

                                    {/* Refer and earn */}

                                    <li className="menu nav-item">
                                        <Link href={'/referrals'} className={`${currentMenu === 'Refer and earn' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Refer and earn')}>
                                            <div className="flex items-center">
                                                <ReferAndEarn className="shrink-0 group-hover:!text-primary" />
                                                <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Refer and earn')}</span>
                                            </div>

                                            <div className={currentMenu !== 'Refer and earn' ? '-rotate-90 rtl:rotate-90' : ''}>{/* <IconCaretDown /> */}</div>
                                        </Link>
                                    </li>

                                    {/* <AnimateHeight duration={300} height={currentMenu === 'Refer and earn' ? 'auto' : 0}>
                                            <ul className="sub-menu text-gray-500">
                                                {SalesDropDown?.map((value, index) => (
                                                    <div key={index}>
                                                        <li>
                                                            <My_Link className="cursor-pointer" key={index + 'dropdown'} href={value.href} text={value.text} />
                                                        </li>
                                                    </div>
                                                ))}
                                            </ul>
                                        </AnimateHeight> */}

                                    {/* People */}
                                    {/* <li className="menu nav-item">
                                        <button type="button" className={`${currentMenu === 'People' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('People')}>
                                            <div className="flex items-center">
                                                <MyPeople className="shrink-0 group-hover:!text-primary" />
                                                <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('People')}</span>
                                            </div>

                                            <div className={currentMenu !== 'People' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                <IconCaretDown />
                                            </div>
                                        </button>

                                        <AnimateHeight duration={300} height={currentMenu === 'People' ? 'auto' : 0}>
                                            <ul className="sub-menu text-gray-500">
                                                {SalesDropDown?.map((value, index) => (
                                                    <div key={index}>
                                                        <li>
                                                            <My_Link className="cursor-pointer" key={index + 'dropdown'} href={value.href} text={value.text} />
                                                        </li>
                                                    </div>
                                                ))}
                                            </ul>
                                        </AnimateHeight>
                                    </li> */}

                                    {/* Feedback or bugs */}
                                    <li className="menu nav-item">
                                        <button type="button" className={`${currentMenu === 'Feedback or bugs' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Feedback or bugs')}>
                                            <div className="flex items-center">
                                                <FeedbackBugs className="shrink-0 group-hover:!text-primary" />
                                                <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Feedback or bugs')}</span>
                                            </div>

                                            <div className={currentMenu !== 'Feedback or bugs' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                <IconCaretDown />
                                            </div>
                                        </button>

                                        <AnimateHeight duration={300} height={currentMenu === 'Feedback or bugs' ? 'auto' : 0}>
                                            <ul className="sub-menu text-gray-500">
                                                {SalesDropDown?.map((value, index) => (
                                                    <div key={index}>
                                                        <li>
                                                            <Link href={value.href}>{value.text}</Link>
                                                            {/* <My_Link className="cursor-pointer" key={index + 'dropdown'} href={value.href} text={value.text} /> */}
                                                        </li>
                                                    </div>
                                                ))}
                                            </ul>
                                        </AnimateHeight>
                                    </li>
                                </div>
                            ) : (
                                <>
                                    {pathname.startsWith('/settings/email') && (
                                        <li className="menu nav-item ">
                                            <button type="button" className={`${currentMenu === 'Tenant' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Tenant')}>
                                                <div className="flex items-center">
                                                    <USERBUILDINGICON className="shrink-0 group-hover:!text-primary" />
                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Tenant')}</span>
                                                </div>

                                                <div className={currentMenu !== 'Tenant' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div>
                                            </button>

                                            <AnimateHeight duration={300} height={currentMenu === 'Tenant' ? 'auto' : 0}>
                                                <ul className="sub-menu text-gray-500">
                                                    {TenantSettings?.map((value, index) => (
                                                        <div key={index}>
                                                            <li>
                                                                <Link href={value.href}>{value.text}</Link>
                                                                {/* <My_Link className="cursor-pointer" key={index + 'dropdown'} href={value.href} text={value.text} /> */}
                                                            </li>
                                                        </div>
                                                    ))}
                                                </ul>
                                            </AnimateHeight>
                                        </li>
                                    )}

                                    <div>
                                        <li className="menu nav-item ">
                                            <button type="button" className={`${currentMenu === 'nexus' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('nexus')}>
                                                <div className="flex items-center">
                                                    <IconMenuNexus className="shrink-0 group-hover:!text-primary" />
                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Nexus')}</span>
                                                </div>

                                                <div className={currentMenu !== 'nexus' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div>
                                            </button>

                                            <AnimateHeight duration={300} height={currentMenu === 'nexus' ? 'auto' : 0}>
                                                <ul className="sub-menu text-gray-500">
                                                    {Nexus?.map((value, index) => (
                                                        <div key={index}>
                                                            <li className="rounded-md p-3 before:bg-gray-300 hover:bg-gray-100 hover:text-primary hover:before:!bg-primary dark:before:bg-gray-500 dark:hover:bg-gray-900 dark:hover:text-primary">
                                                                <Link href={value.href}>{value.text}</Link>
                                                                {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                            </li>
                                                        </div>
                                                    ))}
                                                </ul>
                                            </AnimateHeight>
                                        </li>

                                        <li className="menu nav-item ">
                                            <button type="button" className={`${currentMenu === 'workspace' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('workspace')}>
                                                <div className="flex items-center">
                                                    <IconMenuWorkspace className="shrink-0 group-hover:!text-primary" />
                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Workspace')}</span>
                                                </div>

                                                <div className={currentMenu !== 'workspace' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div>
                                            </button>

                                            <AnimateHeight duration={300} height={currentMenu === 'workspace' ? 'auto' : 0}>
                                                <ul className="sub-menu text-gray-500">
                                                    {SalesDropDown?.map((value, index) => (
                                                        <div key={index}>
                                                            {/* <li>
                                                                <Sidebar_dynamic_link
                                                                    start_path={books_starting_path}
                                                                    className="cursor-pointer"
                                                                    key={index + 'dropdown'}
                                                                    href={value.href}
                                                                    text={value.text}
                                                                />
                                                            </li> */}
                                                            <li>
                                                                <Link href={value.href}>{value.text}</Link>
                                                            </li>
                                                        </div>
                                                    ))}
                                                </ul>
                                            </AnimateHeight>
                                        </li>

                                        <h2 className="-mx-4 mb-1 flex items-center bg-white-light/30 px-7 py-3 font-extrabold uppercase dark:bg-dark dark:bg-opacity-[0.08]">
                                            {' '}
                                            <IconMinus className="hidden h-5 w-4 flex-none" /> <span>{t('apps')}</span>{' '}
                                        </h2>

                                        <li className="menu nav-item">
                                            <button type="button" className={`${currentMenu === 'books' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('books')}>
                                                <div className="flex items-center">
                                                    <IconMenuBooks className="shrink-0 group-hover:!text-primary" />
                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('SmartBooks')}</span>
                                                </div>

                                                <div className={currentMenu !== 'books' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div>
                                            </button>

                                            <AnimateHeight duration={300} height={currentMenu === 'books' ? 'auto' : 0}>
                                                <ul className=" sub-menu text-gray-500">
                                                    {SalesDropDown?.map((value, index) => (
                                                        <div key={index}>
                                                            <li>
                                                                <Sidebar_dynamic_link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} start_path={books_starting_path} />
                                                            </li>
                                                        </div>
                                                    ))}
                                                </ul>
                                            </AnimateHeight>
                                        </li>

                                        <li className="menu nav-item ">
                                            <button type="button" className={`${currentMenu === 'insights' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('insights')}>
                                                <div className="flex items-center">
                                                    <IconMenuDashboard className="shrink-0 group-hover:!text-primary" />
                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Insights')}</span>
                                                </div>

                                                <div className={currentMenu !== 'insights' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div>
                                            </button>

                                            <AnimateHeight duration={300} height={currentMenu === 'insights' ? 'auto' : 0}>
                                                <ul className="sub-menu text-gray-500">
                                                    {InsighgtsSuBOPtins?.map((value, index) => (
                                                        <div key={index}>
                                                            {/* <li className="rounded-md p-3 before:bg-gray-300 hover:bg-gray-100 hover:text-primary hover:before:!bg-primary dark:before:bg-gray-500 dark:hover:bg-gray-900 dark:hover:text-primary">
                                                                <Sidebar_dynamic_link
                                                                    start_path={insights_starting_path}
                                                                    key={index + 'dropdown'}
                                                                    href={value.href}
                                                                    text={value.text}
                                                                    svg={value?.svg}
                                                                />
                                                            </li> */}
                                                            <li>
                                                                <Link href={value.href}>{value.text}</Link>
                                                            </li>
                                                        </div>
                                                    ))}
                                                </ul>
                                            </AnimateHeight>
                                        </li>
                                        <li className="menu nav-item ">
                                            <button type="button" className={`${currentMenu === 'Filings' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Filings')}>
                                                <div className="flex items-center">
                                                    <IconMenuDashboard className="shrink-0 group-hover:!text-primary" />
                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Filings')}</span>
                                                </div>

                                                <div className={currentMenu !== 'Filings' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div>
                                            </button>

                                            <AnimateHeight duration={300} height={currentMenu === 'Filings' ? 'auto' : 0}>
                                                <ul className="sub-menu text-gray-500">
                                                    {FillingsSuboptions?.map((value, index) => (
                                                        <div key={index}>
                                                            <li className="rounded-md before:bg-gray-300 hover:bg-gray-100 hover:text-primary hover:before:!bg-primary dark:before:bg-gray-500 dark:hover:bg-gray-900 dark:hover:text-primary">
                                                                <Sidebar_dynamic_link
                                                                    start_path={filings_starting_path}
                                                                    key={index + 'dropdown'}
                                                                    href={value.href}
                                                                    text={value.text}
                                                                    svg={value?.svg}
                                                                />
                                                            </li>
                                                            {/* <li>
                                                                <Link href={value.href}>{value.text}</Link>
                                                            </li> */}
                                                        </div>
                                                    ))}
                                                </ul>
                                            </AnimateHeight>
                                        </li>

                                        {!!(isSideBar && isSideBar.enabled) && (
                                            <>
                                                <li className="menu nav-item ">
                                                    <button type="button" className={`${currentMenu === 'fillings' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('fillings')}>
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

                                        <li className="menu nav-item ">
                                            <button type="button" className={`${currentMenu === 'drive' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('drive')}>
                                                <div className="flex items-center">
                                                    <IconMenuDrive className="shrink-0 group-hover:!text-primary" />
                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Drive')}</span>
                                                </div>

                                                <div className={currentMenu !== 'drive' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div>
                                            </button>

                                            <AnimateHeight duration={300} height={currentMenu === 'drive' ? 'auto' : 0}>
                                                <ul className="sub-menu text-gray-500">
                                                    {DriveSuboptions?.map((value, index) => (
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

                                        <li className="menu nav-item ">
                                            <button type="button" className={`${currentMenu === 'contacts' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('contacts')}>
                                                <div className="flex items-center">
                                                    <IconMenuContact className="shrink-0 group-hover:!text-primary" />
                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Contacts')}</span>
                                                </div>

                                                <div className={currentMenu !== 'contacts' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div>
                                            </button>

                                            <AnimateHeight duration={300} height={currentMenu === 'contacts' ? 'auto' : 0}>
                                                <ul className="sub-menu text-gray-500">
                                                    {contactsSuboptions?.map((value, index) => (
                                                        <div key={index}>
                                                            {/* <li >
                                                                // <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} />
                                                            </li> */}
                                                            <li>
                                                                <Link href={value.href}>{value.text}</Link>
                                                            </li>
                                                        </div>
                                                    ))}
                                                </ul>
                                            </AnimateHeight>
                                        </li>

                                        {!!(isSideBar && isSideBar.enabled) && (
                                            <>
                                                <li className="menu nav-item ">
                                                    <button type="button" className={`${currentMenu === 'vision' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('vision')}>
                                                        <div className="flex items-center">
                                                            <IconMenuVision className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Vision')}</span>
                                                        </div>

                                                        <div className={currentMenu !== 'vision' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'vision' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Visionsuboptions?.map((value, index) => (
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



{/* crm */}
<li className="menu nav-item ">
                                                    <button type="button" className={`${currentMenu === 'crm' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('crm')}>
                                                        <div className="flex items-center">
                                                            <IconMenuCRM className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('CRM')}</span>
                                                        </div>

                                                        <div className={currentMenu !== 'crm' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'crm' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {crmsuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    {/* <li className="rounded-md p-3  before:bg-gray-300 hover:bg-gray-100 hover:text-primary hover:before:!bg-primary dark:before:bg-gray-500 dark:hover:bg-gray-900 dark:hover:text-primary">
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


                                        {/* People */}
                                        <li className="menu nav-item">
                                            <Link href={'/people/overview'} className={`${currentMenu === 'people' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('people')}>
                                                <div className="flex items-center">
                                                    <IconMenuPeople className="shrink-0 group-hover:!text-primary" />
                                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('People')}</span>
                                                </div>

                                                <div className={currentMenu !== 'people' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                    <IconCaretDown />
                                                </div>
                                            </Link>

                                            <AnimateHeight duration={300} height={currentMenu === 'people' ? 'auto' : 0}>
                                                <ul className="sub-menu text-gray-500">
                                                    {Peoplesuboptions?.map((value, index) => (
                                                        <div key={index}>
                                                            <li>
                                                                <Link href={value.href}>{value.text}</Link>
                                                                {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                            </li>
                                                        </div>
                                                    ))}
                                                </ul>
                                            </AnimateHeight>
                                        </li>

                                        {!!(isSideBar && isSideBar.enabled) && (
                                            <>
                                                {/* People */}

                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'access' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('access')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuAccess className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Access')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'access' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'access' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Accesssuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>

                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'sign' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('sign')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuSign className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Sign')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'sign' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'sign' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Signsuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'assist' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('assist')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuAssist className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Assist')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'assist' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'assist' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Assistsuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'assure' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('assure')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuAssure className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Assure')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'assure' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'assure' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Assuresuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'practice' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('practice')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuPractice className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Practice')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'practice' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'practice' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Practicesuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'sync' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('sync')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuSync className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Sync')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'sync' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'sync' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Syncsuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'notify' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('notify')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuNotify className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Notify')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'notify' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'notify' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {SUBOPTNOTIFY?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'pay' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('pay')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuPay className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Pay')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'pay' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'pay' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Paysuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'protect' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('protect')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuProtect className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Protect')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'protect' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'protect' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Protectsuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'connect' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('connect')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuConnect className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Connect')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'connect' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'connect' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {Connectsuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
                                                                    </li>
                                                                </div>
                                                            ))}
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li className="menu nav-item">
                                                    <button type="button" className={`${currentMenu === 'launch' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('launch')}>
                                                        <Link href={'/'} className="flex items-center">
                                                            <IconMenuLaunch className="shrink-0 group-hover:!text-primary" />
                                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Launch')}</span>
                                                        </Link>

                                                        <div className={currentMenu !== 'launch' ? '-rotate-90 rtl:rotate-90' : ''}>
                                                            <IconCaretDown />
                                                        </div>
                                                    </button>

                                                    <AnimateHeight duration={300} height={currentMenu === 'launch' ? 'auto' : 0}>
                                                        <ul className="sub-menu text-gray-500">
                                                            {launchsuboptions?.map((value, index) => (
                                                                <div key={index}>
                                                                    <li>
                                                                        <Link href={value.href}>{value.text}</Link>
                                                                        {/* <My_Link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} /> */}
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
                            )}
                        </ul>
                    </PerfectScrollbar>
                </div>
            </nav>
        </div>
    );
};

export default Sidebar;