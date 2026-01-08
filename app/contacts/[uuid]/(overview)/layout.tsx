import Link from 'next/link';
import MainContainer from '@/components/layouts/main-container';
import ContactCustmerSideBar from '@/contacts-utils/ContactCustmerSideBar';
import ContactsHead from '@/contacts-utils/ContactsHead';
import DropDownContacts from '@/contacts-utils/overview/DropDownContacts';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_contact_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import BreadCrumbs from '@/contacts-utils/Clients/BreadCrumbs';
import { contacts_path } from '@/books-utilities/links/ALL_links';

interface ContactLayoutProps {
    children: React.ReactNode;
    params: {
        contact_id: string;
    };
}

export default async function DefaultLayout({ children, params }: ContactLayoutProps) {
    let contactId = params['uuid'];

    let contact = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_contact_api_path}/${contactId ? contactId : ''}`);
        contact = data?.payload?.contact;
    } catch (error) {
        console.log(error.message);
    }

    if (!contact) {
        return <Resource_not_found />;
    }

    return (
        <MainContainer>
            <div>
                <ul className="flex space-x-2 p-6 rtl:space-x-reverse ">
                    <li>
                        <BreadCrumbs parentRoute={'Contacts'} parentRoutePath={contacts_path} />
                    </li>
                </ul>

                <div className="flex h-full  gap-5 px-6">
                    <ContactCustmerSideBar />
                    <div className="w-full bg-white p-3.5 dark:bg-black md:px-6">
                        <ContactsHead contactInfo={contact} />
                        <div className="mt-5 grid grid-cols-1 gap-4 md:mt-8 md:gap-6 lg:grid-cols-8">
                            <div className="lg:col-span-6"> {children}</div>
                            <div className="lg:col-span-2">{/* <DropDownContacts /> */}</div>
                        </div>
                    </div>
                </div>
            </div>
        </MainContainer>
    );
}
