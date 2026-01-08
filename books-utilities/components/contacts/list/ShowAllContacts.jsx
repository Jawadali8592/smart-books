import { get_contacts_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import List_contacts from './List_contacts';
import AnalyticCards from '../ContactsComponents/AnalyticCards';
import Allcontacts_page_header from '../ContactsComponents/Allcontacts_page_header';
import FiltersOfContacts from './Filters/FiltersOfContacts';

const ShowAllContacts = async ({ queryParams }) => {
    let CustomerData = undefined;
    let totalCount = undefined;
    try {
        const response = await get_api_template(`${process.env.BACKEND_URL}${get_contacts_api_path}`, { ...queryParams });
        CustomerData = response?.payload?.contacts;
        totalCount = response?.payload?.totalCount;
    } catch (error) {
        console.log(error);
    }

    // console.log(CustomerData)
    // console.log(totalCount)
    return (
        <>
            <div className="mx-auto w-[96%]">
                <Allcontacts_page_header />
                <AnalyticCards Customer={CustomerData} />
               
               
                <div className=" mt-6 rounded-[6px] p-6 dark:bg-transparent bg-white shadow-cardbox"> 
                <div className=''>
                    <FiltersOfContacts />
                </div>
                    <div className='mt-5'>
                        <List_contacts list_contacts={CustomerData} mobile_view={false} totalCount={totalCount} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default ShowAllContacts;
