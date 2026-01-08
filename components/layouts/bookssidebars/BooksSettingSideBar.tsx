'use client';
import PerfectScrollbar from 'react-perfect-scrollbar';
import IconCaretsDown from '@/components/icon/icon-carets-down';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '@/store/themeConfigSlice';
import { getTranslation } from '@/i18n';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Svg1 from './settingsidebarsvgs/Svg1';
import Svg2 from './settingsidebarsvgs/Svg2';
import Svg3 from './settingsidebarsvgs/Svg3';
import Svg4 from './settingsidebarsvgs/Svg4';
import Svg5 from './settingsidebarsvgs/Svg5';
import Svg6 from './settingsidebarsvgs/Svg6';
import Svg7 from './settingsidebarsvgs/Svg7';
import Svg8 from './settingsidebarsvgs/Svg8';
import Svg9 from './settingsidebarsvgs/Svg9';
import Svg10 from './settingsidebarsvgs/Svg10';
import Svg11 from './settingsidebarsvgs/Svg11';
import Svg12 from './settingsidebarsvgs/Svg12';
import Svg13 from './settingsidebarsvgs/Svg13';
import Svg14 from './settingsidebarsvgs/Svg14';
import Svg15 from './settingsidebarsvgs/Svg15';
import Svg16 from './settingsidebarsvgs/Svg16';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { opening_balance_detail_page_path, org_settings_page_path } from '@/books-utilities/links/ALL_links';
import AnimateHeight from 'react-animate-height';
import { access_manager, OnlinePayments, OrganisationSettingsLinks, settings_notification } from '@/books-utilities/JSON/settingsSidebarOptions';
import { Sidebar_dynamic_link } from '../Sidebar_dynamic_link';
import { books_starting_path } from '@/components/module_paths';
import IconBell from '@/components/icon/icon-bell';
import IconBarChart from '@/components/icon/icon-bar-chart';
import IconUsers from '@/components/icon/icon-users';
import IconLink from '@/components/icon/icon-link';

export default function BooksSettingSideBar({ setIsSettings }) {
    const { main_url } = main_url_hook();
    const dispatch = useDispatch();
    const { t } = getTranslation();
    const [currentMenu, setCurrentMenu] = useState<string>('');

    const toggleMenu = (value: string) => {
        setCurrentMenu((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };
    return (
        <div className="h-full bg-white dark:bg-black">
            <div className="m-2 flex items-center justify-between overflow-hidden rounded-md bg-white-light/30 px-2 py-2">
                {/* <li className="menu nav-item w-full list-none"> */}
                <button
                    onClick={() => {
                        setIsSettings(false);
                    }}
                    className="nav-link group  flex items-center  px-2 py-2 text-[14px] dark:bg-dark dark:bg-opacity-[0.08]"
                >
                    <IconCaretDown className="rotate-90" />
                    <span className="dark:group-hover: text-white-dark group-hover:text-primary dark:text-[#506690] ltr:pl-5 rtl:pr-5">{t('Back to Organisation')}</span>
                </button>
                {/* </li> */}
                <button
                    type="button"
                    className="collapse-icon flex h-8 w-8 items-center rounded-full transition duration-300 hover:bg-gray-500/10 dark:text-white-light dark:hover:bg-dark-light/10 rtl:rotate-180"
                    onClick={() => dispatch(toggleSidebar())}
                >
                    <IconCaretsDown className="m-auto rotate-90" />
                </button>
            </div>
            <div className="">
                <PerfectScrollbar className="relative mt-5 h-[calc(70vh)]">
                    <ul className="relative space-y-0.5 p-4 py-0 font-semibold">
                        {/* <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'organisation' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('organisation')}>
                                <div className="flex items-center">
                                    <DynamicLinkCover link={main_url + org_settings_page_path} className={''}>
                                        <div className="flex items-center">
                                            <Svg1 className="shrink-0 group-hover:!text-primary" />
                                            <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Organisation Settings')}</span>
                                        </div>
                                    </DynamicLinkCover>
                                </div>
                            </button>
                        </li> */}

                        {/* <li className="menu nav-item">
                            <DynamicLinkCover link={main_url + opening_balance_detail_page_path} className={''}>
                                <button type="button" className={`${currentMenu === 'opening' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('opening')}>
                                    <div className="flex items-center">
                                        <Svg2 className="shrink-0 group-hover:!text-primary" />
                                        <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Opening Balances')}</span>
                                    </div>
                                </button>
                            </DynamicLinkCover>
                        </li> */}

                        {/* <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Taxes' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Taxes')}>
                                <div className="flex items-center">
                                    <Svg3 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Taxes')}</span>
                                </div>
                            </button>
                        </li> */}

                        {/* organization */}
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Organization' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Organization')}>
                                <div className="flex items-center">
                       
                                    <IconBarChart className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Organization')}</span>
                                </div>
                                <div className={currentMenu !== 'Organization' ? '-rotate-90 rtl:rotate-90' : ''}>
                                    <IconCaretDown />
                                </div>
                            </button>

                            <AnimateHeight duration={300} height={currentMenu === 'Organization' ? 'auto' : 0}>
                                <ul className="sub-menu text-gray-500">
                                    {OrganisationSettingsLinks?.links?.map((value, index) => (
                                        <div key={index}>
                                            <li>
                                                <Sidebar_dynamic_link key={index + 'dropdown'} href={value.href} text={value?.text || value?.title} svg={value?.svg} start_path={books_starting_path} />
                                            </li>
                                        </div>
                                    ))}
                                </ul>
                            </AnimateHeight>
                        </li>

                        {/* notification */}
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Notifications' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Notifications')}>
                                <div className="flex items-center">
                                    <IconBell className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Notifications')}</span>
                                </div>
                                <div className={currentMenu !== 'Notifications' ? '-rotate-90 rtl:rotate-90' : ''}>
                                    <IconCaretDown />
                                </div>
                            </button>

                            <AnimateHeight duration={300} height={currentMenu === 'Notifications' ? 'auto' : 0}>
                                <ul className="sub-menu text-gray-500">
                                    {settings_notification?.map((value, index) => (
                                        <div key={index}>
                                            <li>
                                                <Sidebar_dynamic_link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} start_path={books_starting_path} />
                                            </li>
                                        </div>
                                    ))}
                                </ul>
                            </AnimateHeight>
                        </li>

                        {/* <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Product & Services' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Product & Services')}>
                                <div className="flex items-center">
                                    <Svg4 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Product & Services')}</span>
                                </div>
                            </button>
                        </li>

                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Customisation' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Customisation')}>
                                <div className="flex items-center">
                                    <Svg5 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Customisation')}</span>
                                </div>
                            </button>
                        </li> */}

                        {/* <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Online Payments' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Online Payments')}>
                                <div className="flex items-center">
                                    <Svg6 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Online Payments')}</span>
                                </div>
                            </button>
                        </li> */}

                        {/* Access settings */}

                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Access Manager' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Access Manager')}>
                                <div className="flex items-center">
                                    <IconUsers className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Access Manager')}</span>
                                </div>
                                <div className={currentMenu !== 'Access Manager' ? '-rotate-90 rtl:rotate-90' : ''}>
                                    <IconCaretDown />
                                </div>
                            </button>

                            <AnimateHeight duration={300} height={currentMenu === 'Access Manager' ? 'auto' : 0}>
                                <ul className="sub-menu text-gray-500">
                                    {access_manager?.map((value, index) => (
                                        <div key={index}>
                                            <li>
                                                <Sidebar_dynamic_link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} start_path={books_starting_path} />
                                            </li>
                                        </div>
                                    ))}
                                </ul>
                            </AnimateHeight>
                        </li>


                        {/* Online Payments */}

                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Online payment' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Online payment')}>
                                <div className="flex items-center">
                                    <IconLink className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Online payment')}</span>
                                </div>
                                <div className={currentMenu !== 'Online payment' ? '-rotate-90 rtl:rotate-90' : ''}>
                                    <IconCaretDown />
                                </div>
                            </button>

                            <AnimateHeight duration={300} height={currentMenu === 'Online payment' ? 'auto' : 0}>
                                <ul className="sub-menu text-gray-500">
                                    {OnlinePayments?.map((value, index) => (
                                        <div key={index}>
                                            <li>
                                                <Sidebar_dynamic_link key={index + 'dropdown'} href={value.href} text={value.text} svg={value?.svg} start_path={books_starting_path} />
                                            </li>
                                        </div>
                                    ))}
                                </ul>
                            </AnimateHeight>
                        </li>

                        {/* <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Security & Permissions' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Security & Permissions')}>
                                <div className="flex items-center">
                                    <Svg7 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Security & Permissions')}</span>
                                </div>
                            </button>
                        </li> */}

                        {/* <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Audit Logs' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Audit Logs')}>
                                <div className="flex items-center">
                                    <Svg8 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Audit Logs')}</span>
                                </div>
                            </button>
                        </li> */}

                        {/* <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Users & Roles' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Users & Roles')}>
                                <div className="flex items-center">
                                    <Svg9 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Users & Roles')}</span>
                                </div>
                            </button>
                        </li> */}

                        {/* <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Imports / Exports' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Imports / Exports')}>
                                <div className="flex items-center">
                                    <Svg11 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Imports / Exports')}</span>
                                </div>
                            </button>
                        </li> */}
                        {/* 
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'SmartBook API' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('SmartBook API')}>
                                <div className="flex items-center">
                                    <Svg12 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('SmartBook API')}</span>
                                </div>
                            </button>
                        </li>

                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Email Integration' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Email Integration')}>
                                <div className="flex items-center">
                                    <Svg13 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Email Integration')}</span>
                                </div>
                            </button>
                        </li> */}

                        {/* <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Preferences' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Preferences')}>
                                <div className="flex items-center">
                                    <Svg14 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Preferences')}</span>
                                </div>
                            </button>
                        </li>

                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Income' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Income')}>
                                <div className="flex items-center">
                                    <Svg15 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Income')}</span>
                                </div>
                            </button>
                        </li>

                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Expenses' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Expenses')}>
                                <div className="flex items-center">
                                    <Svg16 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Expenses')}</span>
                                </div>
                            </button>
                        </li> */}

                        {/* <-------------____________-------------> */}

                        {/* <div className="border-y py-4 ">
                        <li className="menu nav-item">
                            <p className="p-3 pt-0 font-bold text-white-dark">Mehmood Rajoka</p>
                        </li>
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'My Settings' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('My Settings')}>
                                <div className="flex items-center">
                                    <Svg17 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('My Settings')}</span>
                                </div>
                            </button>
                        </li>
                        
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Workspaces' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Workspaces')}>
                                <div className="flex items-center">
                                    <IconMenuWorkspace className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Workspaces')}</span>
                                </div>
                            </button>
                        </li>
                        
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Notifications' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Notifications')}>
                                <div className="flex items-center">
                                    <Svg18 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Notifications')}</span>
                                </div>
                            </button>
                        </li>
                        
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Apps' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Apps')}>
                                <div className="flex items-center">
                                    <Svg19 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Apps')}</span>
                                </div>
                            </button>
                        </li>
                        
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Cloud Storage' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Cloud Storage')}>
                                <div className="flex items-center">
                                    <Svg20 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Cloud Storage')}</span>
                                </div>
                            </button>
                        </li>
                        
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Calendar' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Calendar')}>
                                <div className="flex items-center">
                                    <Svg21 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Calendar')}</span>
                                </div>
                            </button>
                        </li>
                        
                        <li className="menu nav-item">
                            <button type="button" className={`${currentMenu === 'Referrals' ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('Referrals')}>
                                <div className="flex items-center">
                                    <Svg22 className="shrink-0 group-hover:!text-primary" />
                                    <span className="text-black dark:text-[#506690] dark:group-hover:text-white-dark ltr:pl-3 rtl:pr-3">{t('Referrals')}</span>
                                </div>
                            </button>
                        </li>
                        
                    </div> */}
                    </ul>
                </PerfectScrollbar>
            </div>
        </div>
    );
}
