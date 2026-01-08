'use client';;
import Header from '@/components/layouts/header';
import { usePathname } from 'next/navigation';
import Overlay from '@/components/layouts/overlay';
import ScrollToTop from '@/components/layouts/scroll-to-top';
import Setting from '@/components/layouts/setting';
import MainContainer from '@/components/layouts/main-container';
import ContentAnimation from '@/components/layouts/content-animation';
import Portals from '@/components/portals';
import GlobalPopUp from '@/components/GlobalPopUp';
import Books_sidebar from '@/components/layouts/Books_sidebar';
import {
    add_bulk_expenses_path,
    add_expenses_mileage_path,
    add_expenses_path,
    add_new_record_payments_path,
    console_create_orgs_page_path,
    console_manage_orgs_page_path,
    create_books_orgs_page_path,
    create_invoice_path,
    new_reccurring_invoices_path,
    adfinstepurl,
    add_new_creditnote_path,
    add_manual_journal_page_path,
    manage_orgs_page_path,
} from '@/books-utilities/links/ALL_links';
import Layoutchat from '@/components/global-chat-utils/Layoutchat';

const ConsoleRootlayout = ({ children, SessionUser }) => {
    const pathname = usePathname();
    const hiddenSidebarPaths = [console_create_orgs_page_path, console_manage_orgs_page_path, manage_orgs_page_path,'/books/org/manage', '/'];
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
        <div className="relative">
            {/* <Layoutchat SessionUser={SessionUser} /> */}
            <Overlay />
            <ScrollToTop />

            {/* BEGIN APP SETTING LAUNCHER */}
            <Setting />
            {/* END APP SETTING LAUNCHER */}

            <MainContainer>
                {/* BEGIN SIDEBAR */}
                {/* {!isSidebarHidden && <Sidebar />} */}
                {!isSidebarHidden && <Books_sidebar />}
                {/* END SIDEBAR */}

                {/* Conditionally apply full width when sidebar is hidden */}
                <div className={` flex min-h-screen flex-col ${isSidebarHidden ? 'w-full' : 'main-content'}`}>
                    {/* BEGIN TOP NAVBAR */}
                    <Header />
                    {/* END TOP NAVBAR */}
                    <GlobalPopUp>abc</GlobalPopUp>
                    {/* BEGIN CONTENT AREA */}
                    <ContentAnimation>{children}</ContentAnimation>
                    {/* END CONTENT AREA */}

                    {/* BEGIN FOOTER */}
                    {/* <Footer /> */}
                    {/* END FOOTER */}
                    <Portals />
                </div>
            </MainContainer>
        </div>
    );
};

export default ConsoleRootlayout;
