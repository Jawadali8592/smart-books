import MainContainer from '@/components/layouts/main-container';
import Providers2 from '@/books-utilities/utils/Providers2';
import get_current_company from '@/books-utilities/utils/actions/current_company';
import { insights_starting_path } from '@/components/module_paths';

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
export default async function DefaultLayout({ children, params }: OrgLayoutProps) {
  
    const orgData: OrgData = await get_current_company(3);
    // console.log('/////////////////////////////////////////////////////////////////////////////////////////////');
    return (
        <>
            <MainContainer>
                {/* <Providers2 start_path={insights_starting_path} orgData={orgData}> */}
                    {children}
                    
                    {/* </Providers2> */}
            </MainContainer>
        </>
    );
}
