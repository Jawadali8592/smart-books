import getpath from '@/books-utilities/utils/actions/get_path';
import MainContainer from '@/components/layouts/main-container';
import ContactCustmerSideBar from '@/contacts-utils/ContactCustmerSideBar';
import ContactsHead from '@/contacts-utils/ContactsHead';
import DropDownContacts from '@/contacts-utils/overview/DropDownContacts';
import Comapnynumberhok from '@/settings-utils/Comapnynumberhok';
import Settingsidebar from '@/settings-utils/Settingsidebar';
// import PeopleSidebar from '@/people-utils/Components/PeopleSidebar';
// import UserSidebar from '@/people-utils/Components/UserSidebar';
import Link from 'next/link';

export default async function DefaultLayout({ children }: { children: React.ReactNode }) {
    // const path = await getpath();
    // const staticroutes = [
    //     '/people',
    //     '/people/all',
    //     '/people/background',
    //     '/people/compliance',
    //     '/people/coworking',
    //     '/people/documents',
    //     '/people/equipment',
    //     '/people/immigration',
    //     '/people/org',
    //     '/people/tracker',
    //     '/people/overview',
    //     '/people/add',
    // ];

    // const user = staticroutes.includes(path) ? false : true;
    // const name = path.split('/');

    return (
        <MainContainer>
            <div className="flex  h-full  w-full gap-5  p-6">
                {/* <ul className="flex space-x-2 p-6 rtl:space-x-reverse ">
                    <li>
                        <Link href="/contacts" className="text-primary hover:underline">
                            Settings
                        </Link>
                    </li>

                    <li className="text-light_grey before:content-[':'] ltr:before:mr-2 rtl:before:ml-2">
                        <span>Organizations</span>
                    </li>
                </ul> */}
                <Settingsidebar />

                <div className="w-full">
                    <div className=" pb-4">
                        <div className="h-[90px] w-full bg-white p-5 pt-5 dark:bg-black">
                            <div className="flex flex-wrap items-center justify-between md:flex-wrap">
                                {' '}
                                <Comapnynumberhok />
                                <div className="hidden w-fit items-center gap-6 bg-[#888EA812] p-2 md:flex ">
                                    <div className="flex gap-3 rounded-[5px] bg-white p-2 dark:bg-dark">
                                        {
                                            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                                                <g clipPath="url(#clip0_3802_409)">
                                                    <path
                                                        fill-rule="evenodd"
                                                        clipRule="evenodd"
                                                        d="M7.80352 2.37722C7.80352 1.97532 7.47734 1.6506 7.07544 1.6506H2.70693C2.30467 1.6506 1.97885 1.97532 1.97885 2.37722V6.74674C1.97885 7.1479 2.30467 7.47517 2.70693 7.47517H7.07544C7.47734 7.47517 7.80352 7.1479 7.80352 6.74674V2.37722ZM7.80353 8.93058H1.97885C1.17468 8.93058 0.522683 8.27859 0.522683 7.47517V1.65059C0.522683 0.845711 1.17468 0.193359 1.97885 0.193359H7.80353C8.60806 0.193359 9.2597 0.845711 9.2597 1.65059V7.47517C9.2597 8.27859 8.60806 8.93058 7.80353 8.93058ZM7.80352 14.0267C7.80352 13.6248 7.47734 13.2986 7.07544 13.2986H2.70693C2.30467 13.2986 1.97885 13.6248 1.97885 14.0267V18.3959C1.97885 18.7978 2.30467 19.1232 2.70693 19.1232H7.07544C7.47734 19.1232 7.80352 18.7978 7.80352 18.3959V14.0267ZM7.8033 20.5799H1.97863C1.17446 20.5799 0.522461 19.9279 0.522461 19.1233V13.2988C0.522461 12.495 1.17446 11.8426 1.97863 11.8426H7.8033C8.60784 11.8426 9.25947 12.495 9.25947 13.2988V19.1233C9.25947 19.9279 8.60784 20.5799 7.8033 20.5799ZM19.4523 2.37722C19.4523 1.97532 19.1261 1.6506 18.7242 1.6506H14.3557C13.9538 1.6506 13.6277 1.97532 13.6277 2.37722V6.74674C13.6277 7.1479 13.9538 7.47517 14.3557 7.47517H18.7242C19.1261 7.47517 19.4523 7.1479 19.4523 6.74674V2.37722ZM19.4529 8.93067H13.6282C12.824 8.93067 12.172 8.27868 12.172 7.47525V1.65068C12.172 0.8458 12.824 0.193448 13.6282 0.193448H19.4529C20.2574 0.193448 20.909 0.8458 20.909 1.65068V7.47525C20.909 8.27868 20.2574 8.93067 19.4529 8.93067ZM19.4523 14.0267C19.4523 13.6248 19.1261 13.2986 18.7242 13.2986H14.3557C13.9538 13.2986 13.6277 13.6248 13.6277 14.0267V18.3959C13.6277 18.7978 13.9538 19.1232 14.3557 19.1232H18.7242C19.1261 19.1232 19.4523 18.7978 19.4523 18.3959V14.0267ZM19.4529 20.5799H13.6282C12.824 20.5799 12.172 19.9279 12.172 19.1233V13.2988C12.172 12.495 12.824 11.8426 13.6282 11.8426H19.4529C20.2574 11.8426 20.909 12.495 20.909 13.2988V19.1233C20.909 19.9279 20.2574 20.5799 19.4529 20.5799Z"
                                                        fill="currentColor"
                                                    />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_3802_409">
                                                        <rect width="20" height="20" fill="white" transform="translate(0.522461 0.193359)" />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                        }
                                        <h2 className="text-[14px] text-[#323C47] dark:text-dark-light">KYC Status</h2>
                                    </div>

                                    <h2 className="text-[#EC563C] underline">Expired</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full bg-white p-3.5 dark:bg-black md:px-6">{children}</div>
                </div>
            </div>
        </MainContainer>
    );
}
