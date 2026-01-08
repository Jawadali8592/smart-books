import MainContainer from '@/components/layouts/main-container';
import Providers2 from '@/books-utilities/utils/Providers2';
import get_current_company from '@/books-utilities/utils/actions/current_company';
import { books_starting_path } from '@/components/module_paths';
import type { Metadata } from 'next';
import RoleBasedAccessProvider from '@/books-utilities/utils/RoleBasedAccessProvider';
import current_org_with_role from '@/books-utilities/utils/actions/current_org_with_role';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
    title: 'Smartbooks',
    //   icons: {
    //     icon: '/icons/books_favicon.ico',
    //   },
};

interface OrgLayoutProps {
    children: React.ReactNode;
    params: {
        org_id: string;
    };
}

interface OrgData {
    name: string;
    otherProp: string; // Add other properties as needed
}
interface OrgDataWithRole {
    name: string;
    otherProp: string; // Add other properties as needed
}
export default async function DefaultLayout({ children, params }: OrgLayoutProps) {
    const orgData: OrgData = await get_current_company(1);

    if (!orgData) {
        const defaultpage = (process.env.Host).toString()
        console.log(defaultpage)
        redirect(`${defaultpage}/`);
    }
    var orgDataWithRole: OrgDataWithRole = await current_org_with_role();

    return (
        <RoleBasedAccessProvider orgDataWithRole={orgDataWithRole}>
            <Providers2 start_path={books_starting_path} orgData={orgData}>
                <MainContainer>{children}</MainContainer>
            </Providers2>
        </RoleBasedAccessProvider>
    );
}
