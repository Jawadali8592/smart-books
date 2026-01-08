import getpath from '@/books-utilities/utils/actions/get_path';
import MainContainer from '@/components/layouts/main-container';
import Contacteditsidebar from '@/contacts-utils/Clients/Contacteditsidebar';
import BreadCrumbs from '@/contacts-utils/Clients/BreadCrumbs';
import { contacts_path } from '@/books-utilities/links/ALL_links';

export default async function DefaultLayout({ children }: { children: React.ReactNode }) {
    return (
        <MainContainer>
            <div>
                <BreadCrumbs parentRoute={'Contacts'} parentRoutePath={contacts_path} />

                <div className="flex h-full  gap-5 px-6">
                    <Contacteditsidebar />
                    <div className="w-full  bg-white p-3.5 dark:bg-black md:px-6">{children}</div>
                </div>
            </div>
        </MainContainer>
    );
}
